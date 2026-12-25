import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useServerFn } from "@tanstack/react-start";
import {
  inquiryInputSchema,
  SERVICE_OPTIONS,
  EMPTY_DRAFT,
  type InquiryDraft,
} from "@/lib/inquiry/config";
import { clearDraft, loadDraft, saveDraft } from "@/lib/inquiry/state";
import { submitInquiry } from "@/lib/inquiry/submit.functions";
import { track } from "@/lib/tracking";
import { InquiryForm } from "./InquiryForm";

export type InquiryField =
  "fullName" | "workEmail" | "companyName" | "selectedService" | "businessAndChallenge";
type Errors = Partial<Record<InquiryField, string>>;

interface OpenOptions {
  service?: string | undefined;
  /** Text to place at the start of the message, ahead of anything the visitor has written. */
  message?: string | undefined;
  company?: string | undefined;
}

interface InquiryContextValue {
  openInquiry: (options?: OpenOptions) => void;
  prefillMessage: (message: string) => void;
  draft: InquiryDraft;
  errors: Errors;
  /** False until the page's scripts are running, so nothing can be sent too early. */
  ready: boolean;
  submitting: boolean;
  submitError: string;
  done: boolean;
  update: <K extends keyof InquiryDraft>(key: K, value: InquiryDraft[K]) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  reset: () => void;
  registerEmbed: (form: RefObject<HTMLFormElement | null>) => () => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

function normalizeService(value?: string) {
  if (!value) return "";
  if ((SERVICE_OPTIONS as readonly string[]).includes(value)) return value;
  const normalized = value.toLowerCase();
  if (normalized.includes("geo") || normalized.includes("generative")) return "GEO";
  if (normalized.includes("paid") || normalized.includes("performance")) return "Paid Marketing";
  if (normalized === "seo" || normalized.includes("search engine optimization")) return "SEO";
  if (normalized.includes("website") || normalized.includes("web creation")) return "Website";
  if (
    normalized.includes("e-commerce") ||
    normalized.includes("ecommerce") ||
    normalized.includes("marketplace")
  ) {
    return "E-commerce / Marketplace";
  }
  return "";
}

export function useInquiryForm() {
  const value = useContext(InquiryContext);
  if (!value) throw new Error("useInquiryForm must be used within InquiryProvider");
  return value;
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<InquiryDraft>(EMPTY_DRAFT);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);
  const formStarted = useRef(false);
  const submissionInFlight = useRef(false);
  const pendingSubmission = useRef<{ fingerprint: string; id: string } | null>(null);
  const lastTrigger = useRef<HTMLAnchorElement | null>(null);
  const embeddedForm = useRef<RefObject<HTMLFormElement | null> | null>(null);
  const prefilled = useRef("");
  const submit = useServerFn(submitInquiry);

  // Replaces the text that an earlier button put in, and keeps what the visitor wrote after it.
  const prefillMessage = useCallback((message: string) => {
    const previous = prefilled.current;
    setDraft((current) => {
      const text = current.businessAndChallenge;
      const own = previous && text.startsWith(previous) ? text.slice(previous.length) : text;
      if (message && own.startsWith(message)) return current;
      return { ...current, businessAndChallenge: `${message}${own}` };
    });
    prefilled.current = message;
  }, []);

  const openInquiry = useCallback(
    ({ service: sourceService, message, company }: OpenOptions = {}) => {
      let sourcePage = `${window.location.pathname}${window.location.search}`.slice(0, 500);
      // Sanitize sourcePage: ensure /start is never stored
      if (!sourcePage || sourcePage === "/start" || sourcePage.startsWith("/start?")) {
        sourcePage = "/";
      }
      const service = normalizeService(sourceService || sourcePage);
      setDone(false);
      setSubmitError("");
      setDraft((current) => ({
        ...current,
        sourcePage,
        sourceService: service,
        selectedService:
          message !== undefined && service ? service : current.selectedService || service,
        companyName: current.companyName || company || "",
      }));
      if (message !== undefined) prefillMessage(message);
      const form = embeddedForm.current?.current;
      if (form) {
        form.scrollIntoView({ block: "start" });
        form.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
        return;
      }
      setOpen(true);
    },
    [prefillMessage],
  );

  const registerEmbed = useCallback((form: RefObject<HTMLFormElement | null>) => {
    embeddedForm.current = form;
    setOpen(false);
    return () => {
      embeddedForm.current = null;
    };
  }, []);

  // The saved draft is read after the first render, so the server's HTML and the browser's agree.
  useEffect(() => {
    setDraft((current) => (current === EMPTY_DRAFT ? { ...loadDraft() } : current));
    setDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("inquire") === "true" || window.location.hash === "#inquire") {
      openInquiry();
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  }, [openInquiry]);

  useEffect(() => {
    const interceptInquiryLinks = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[data-inquiry]");
      if (
        !link ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      lastTrigger.current = link;
      openInquiry({
        service: link.dataset["inquiryService"],
        message: link.dataset["inquiryMessage"],
        company: link.dataset["inquiryCompany"],
      });
    };
    document.addEventListener("click", interceptInquiryLinks, true);
    return () => document.removeEventListener("click", interceptInquiryLinks, true);
  }, [openInquiry]);

  useEffect(() => {
    if (draftLoaded && !done) saveDraft(draft);
  }, [draft, draftLoaded, done]);

  const update = <K extends keyof InquiryDraft>(key: K, value: InquiryDraft[K]) => {
    if (!formStarted.current) {
      formStarted.current = true;
      track("inquiry_start", { form_name: "inquiry", service_name: draft.selectedService });
    }
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInFlight.current) return;
    const parsed = inquiryInputSchema.safeParse(draft);
    if (!parsed.success) {
      const nextErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in nextErrors)) {
          nextErrors[key as keyof Errors] = issue.message;
        }
      }
      setErrors(nextErrors);
      const first = event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0] ?? "");
      if (first instanceof HTMLElement) first.focus();
      track("inquiry_error", { form_name: "inquiry", error_type: "validation" });
      return;
    }

    submissionInFlight.current = true;
    const fingerprint = JSON.stringify(parsed.data);
    if (pendingSubmission.current?.fingerprint !== fingerprint) {
      pendingSubmission.current = { fingerprint, id: crypto.randomUUID() };
    }
    setSubmitting(true);
    setSubmitError("");
    const sanitizedSourcePage =
      !parsed.data.sourcePage ||
      parsed.data.sourcePage === "/start" ||
      parsed.data.sourcePage.startsWith("/start?")
        ? "/"
        : parsed.data.sourcePage;

    try {
      const result = await submit({
        data: {
          ...parsed.data,
          sourcePage: sanitizedSourcePage,
          userAgent: navigator.userAgent.slice(0, 1000),
          submissionId: pendingSubmission.current?.id,
        },
      });
      if (!result.ok) throw new Error("Submission was not accepted");
      // Only a server-confirmed submission is a lead. The submission ID is random, not personal.
      track("generate_lead", {
        form_name: "inquiry",
        lead_type: "business_inquiry",
        service_name: parsed.data.selectedService,
        event_id: pendingSubmission.current?.id,
      });
      pendingSubmission.current = null;
      clearDraft();
      setDraft({
        fullName: "",
        workEmail: "",
        companyName: "",
        selectedService: "",
        businessAndChallenge: "",
        sourceService: "",
        sourcePage: "",
        website: "",
      });
      formStarted.current = false;
      prefilled.current = "";
      setDone(true);
    } catch {
      // Do not log user answers or credentials in the browser.
      console.error(
        "Enquiry submission failed: the server did not confirm delivery. Answers have been retained.",
      );
      track("inquiry_error", { form_name: "inquiry", error_type: "submission" });
      setSubmitError("Something went wrong while sending your inquiry. Please try again.");
    } finally {
      submissionInFlight.current = false;
      setSubmitting(false);
    }
  };

  const closeSuccess = () => {
    setOpen(false);
    setDone(false);
    setDraft({
      fullName: "",
      workEmail: "",
      companyName: "",
      selectedService: "",
      businessAndChallenge: "",
      sourceService: "",
      sourcePage: "",
      website: "",
    });
    setErrors({});
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => lastTrigger.current?.focus(), 0);
    }
  };

  const value: InquiryContextValue = {
    openInquiry,
    prefillMessage,
    draft,
    errors,
    ready: draftLoaded,
    submitting,
    submitError,
    done,
    update,
    handleSubmit,
    reset: closeSuccess,
    registerEmbed,
  };

  return (
    <InquiryContext.Provider value={value}>
      {children}
      <Dialog.Root open={open} onOpenChange={handleOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="inq-back" />
          <Dialog.Content className="inq-d" aria-describedby={undefined}>
            <div className="inq-card">
              <div className="phead">
                <span>Start a conversation</span>
                <Dialog.Close className="inq-x" aria-label="Close the form">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
                    <path d="M3 3L19 19M19 3L3 19" stroke="currentColor" strokeWidth="2.6" />
                  </svg>
                </Dialog.Close>
              </div>
              <Dialog.Title className="sr">Inquiry form</Dialog.Title>
              <InquiryForm />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </InquiryContext.Provider>
  );
}
