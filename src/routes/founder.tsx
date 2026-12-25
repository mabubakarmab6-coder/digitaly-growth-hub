import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { faqs } from "@/data/faqs";
import { FOUNDER_PAGE_MODIFIED, FOUNDER_PERSON_ID } from "@/data/founder";
import { pageHead } from "@/lib/seo";
import { FounderPage } from "@/pages/FounderPage";

export const Route = createFileRoute("/founder")({
  head: () =>
    pageHead({
      path: "/founder",
      title: "M. Abubakar, Founder of DigitalyMarket",
      description:
        "Meet M. Abubakar, founder of DigitalyMarket. He ran marketplace accounts, closed B2B orders, and co-founded a store before starting the consultancy.",
      preview: "founder",
      crumb: "Founder",
      trail: [{ label: "About", href: "/about" }],
      pageType: "ProfilePage",
      modified: FOUNDER_PAGE_MODIFIED,
      mainEntity: { "@id": FOUNDER_PERSON_ID },
      faqs: faqs.founder,
      og: "profile",
    }),
  component: () => (
    <SiteShell>
      <FounderPage />
    </SiteShell>
  ),
});
