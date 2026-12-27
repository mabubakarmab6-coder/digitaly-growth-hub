import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { faqs } from "@/data/faqs";
import { services } from "@/data/services";
import { absolute, itemList, pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/HomePage";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "Digitaly Market: Digital Marketing Consultancy",
      description:
        "DigitalyMarket (Digitaly Market) is a Jaipur-based consultancy for websites, marketplaces, ads, SEO, GEO, and tracking. Tell us what isn’t working.",
      preview: "home",
      faqs: faqs.home,
      nodes: [
        itemList(
          absolute("/"),
          "DigitalyMarket services",
          services.map((service) => ({
            name: service.fullName,
            path: `/services/${service.slug}`,
          })),
        ),
      ],
      extraMeta: [
        {
          name: "business-profile-verification",
          content: "j8r8rCOzkYS0RwXBQM7z9XNdFEHNj8j89TaXvY2uFpg",
        },
      ],
    }),
  component: () => (
    <SiteShell>
      <HomePage />
    </SiteShell>
  ),
});
