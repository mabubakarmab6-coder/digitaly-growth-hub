import { useEffect, useRef } from "react";
import { SERVICE_OPTIONS } from "@/lib/inquiry/config";
import { CONTACT_EMAIL } from "@/components/site/constants";
import { useInquiryForm, type InquiryField } from "./InquiryProvider";

const TITLE = "Let’s Understand What You Need";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  return message ? (
    <p id={id} className="err" role="alert">
      {message}
    </p>
  ) : null;
}

/** The form's questions and messages. The Contact page shows it in place; every other page in a dialog. */
export function InquiryForm({ embedded = false }: { embedded?: boolean }) {
  const {
    draft,
    errors,
    ready,
    submitting,
    submitError,
    done,
    update,
    handleSubmit,
    reset,
    registerEmbed,
  } = useInquiryForm();
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => (embedded ? registerEmbed(form) : undefined), [embedded, registerEmbed]);
  useEffect(() => {
    if (done) thanks.current?.focus();
  }, [done]);

  const field = (key: InquiryField) => ({
    id: `inquiry-${key}`,
    name: key,
    value: draft[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `inquiry-${key}-error` : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => update(key, event.target.value),
  });
  const error = (key: InquiryField) => (
    <FieldError id={`inquiry-${key}-error`} message={errors[key]} />
  );

  if (done) {
    return (
      <div className="inq-ok">
        <h2 className="h2" tabIndex={-1} ref={thanks} id="inquiry-title">
          Thanks — We’ve Got It.
        </h2>
        <p className="lead">
          We’ve received your inquiry and will review the information you’ve shared. We’ll get back
          to you by email with the appropriate next step.
        </p>
        <button type="button" className="btn" onClick={reset}>
          <span>Back to DigitalyMarket</span>
        </button>
      </div>
    );
  }

  return (
    <form id="form" className="inq-f" ref={form} method="post" onSubmit={handleSubmit} noValidate>
      <h2 className="h2 inq-t" id="inquiry-title">
        {TITLE}
      </h2>
      <p className="p">Tell us a little about your business and what you’re looking to improve.</p>
      <div className="qs">
        <div className="q">
          <label htmlFor="inquiry-fullName">Full Name *</label>
          <input {...field("fullName")} type="text" autoComplete="name" maxLength={100} required />
          {error("fullName")}
        </div>
        <div className="q">
          <label htmlFor="inquiry-workEmail">Work Email *</label>
          <input
            {...field("workEmail")}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={255}
            required
          />
          {error("workEmail")}
        </div>
        <div className="q full">
          <label htmlFor="inquiry-companyName">Company / Business Name *</label>
          <input
            {...field("companyName")}
            type="text"
            autoComplete="organization"
            maxLength={200}
            required
          />
          {error("companyName")}
        </div>
        <div className="q full">
          <label htmlFor="inquiry-selectedService">
            What best describes what you need help with? *
          </label>
          <select {...field("selectedService")} required>
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error("selectedService")}
        </div>
        <div className="q full">
          <label htmlFor="inquiry-businessAndChallenge">
            Tell us about your business and what you’d like help with.
          </label>
          <textarea
            {...field("businessAndChallenge")}
            rows={6}
            maxLength={4000}
            placeholder="Tell us what your business does, what you’re trying to achieve, or where you’re facing a challenge. Explain it in your own words."
          />
          {error("businessAndChallenge")}
        </div>
      </div>
      {/* Left empty by people. Automated senders fill it in and are ignored by the server. */}
      <div className="sr" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={draft.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>
      <p className="fine">
        By sending this inquiry, you agree that DigitalyMarket may contact you about it. See our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
      {submitError ? (
        <p role="alert" className="err send-error">
          {submitError}
        </p>
      ) : null}
      <button type="submit" className="btn yb" disabled={submitting || !ready}>
        <span>{submitting ? "Sending" : "Send Inquiry"}</span>
      </button>
      <p className="fine alt-contact">
        Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </form>
  );
}
