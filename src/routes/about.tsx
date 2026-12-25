import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { ORGANIZATION_ID } from "@/data/founder";
import { pageHead } from "@/lib/seo";
import { AboutPage } from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About Us: A Problem-First Marketing Consultancy",
      description:
        "DigitalyMarket is a digital marketing consultancy led by M. Abubakar. See how we work, what we put in writing, and the tools we use.",
      preview: "about",
      crumb: "About",
      pageType: "AboutPage",
      mainEntity: { "@id": ORGANIZATION_ID },
    }),
  component: () => (
    <SiteShell>
      <AboutPage />
    </SiteShell>
  ),
});
