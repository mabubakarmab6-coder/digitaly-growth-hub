import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { faqs } from "@/data/faqs";
import { ORGANIZATION_ID } from "@/data/founder";
import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact Us: Tell Us What Isn’t Working",
      description:
        "Tell DigitalyMarket what isn’t working in your business. Fill in one short form or email us, and our founder will reply by email.",
      preview: "contact",
      crumb: "Contact",
      pageType: "ContactPage",
      mainEntity: { "@id": ORGANIZATION_ID },
      faqs: faqs.contact,
    }),
  component: () => (
    <SiteShell>
      <ContactPage />
    </SiteShell>
  ),
});
