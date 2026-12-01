import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { GlobalFloatingCta } from "@/components/site/GlobalFloatingCta";
import { CONTACT_EMAIL } from "@/components/site/constants";

const title = "Privacy Policy | DigitalyMarket";
const description =
  "How DigitalyMarket handles enquiry information and website analytics through Google Analytics 4 and Google Tag Manager.";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://digitalymarket.com/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://digitalymarket.com/privacy" }],
  }),
});

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "What we collect",
    body: [
      "When you submit an enquiry, we collect your name, work email, company or business name, the service you select, and any optional context you share about your business or challenge. We also record the page and service context from which you opened the enquiry form, and your browser's user agent.",
      "We do not ask for a phone number, home address or any payment information.",
    ],
  },
  {
    heading: "Why we collect it",
    body: [
      "We use your enquiry to understand your business, assess whether we can genuinely help, and reply to you by email with the next appropriate step. That is the only purpose.",
      "Enquiries are stored securely and sent to our connected Google Sheet through Google Apps Script so we can manage and respond to them. These details are not sent to website analytics.",
    ],
  },
  {
    heading: "How we contact you",
    body: [
      "We follow up by email using the work email address you provide. We do not add you to a marketing list, and we do not contact you by phone or messaging apps.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Enquiries are retained only as long as needed to evaluate and respond to them, and to keep a record of our business correspondence. You can ask us to delete your enquiry at any time.",
    ],
  },
  {
    heading: "Analytics",
    body: [
      "This website uses Google Analytics 4, delivered through Google Tag Manager, to understand website usage. Google Tag Manager manages the analytics tag; it is not a separate analytics reporting service.",
      "Analytics can collect information about pages viewed, interactions, device and browser details, and traffic sources. Google Analytics may use cookies or similar technologies, depending on your browser settings and the analytics configuration.",
      "Google Analytics 4 and Google Tag Manager are the only currently enabled website tracking tools. We do not send the name, work email, company name or free-text answers from your enquiry form to Google Analytics.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can request access to, correction of, or deletion of the information you shared with us. Email us and we'll action it.",
      "You can manage cookies through your browser settings. These settings may limit analytics collection. For information about Google's processing, see Google's Privacy Policy and its explanation of how Google uses information from sites that use its services.",
    ],
  },
];

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <section className="section-y">
          <div className="container-page">
            <div className="mx-auto max-w-2xl">
              <p className="eyebrow">Privacy</p>
              <h1 className="mt-5 text-[2.2rem] leading-[1.1] font-semibold text-foreground sm:text-5xl">
                Privacy Policy
              </h1>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                This policy explains how we handle information you share in an enquiry and how
                Google Analytics helps us understand website usage.
              </p>

              <div className="mt-12 grid gap-10">
                {sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {section.heading}
                    </h2>
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-base leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <section className="mt-10">
                <h2 className="text-xl font-semibold text-foreground">Google's Privacy Information</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li><a href="https://policies.google.com/privacy" className="font-semibold text-primary underline underline-offset-4">Google Privacy Policy</a></li>
                  <li><a href="https://policies.google.com/technologies/partner-sites" className="font-semibold text-primary underline underline-offset-4">How Google Uses Information From Sites That Use Its Services</a></li>
                </ul>
              </section>

              <p className="mt-12 border-t border-hairline pt-6 text-sm text-muted-foreground">
                Questions about this policy?{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <GlobalFloatingCta />
    </div>
  );
}
