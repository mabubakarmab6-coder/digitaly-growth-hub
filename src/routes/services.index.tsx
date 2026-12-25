import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { faqs } from "@/data/faqs";
import { services } from "@/data/services";
import { absolute, itemList, pageHead } from "@/lib/seo";
import { ServicesPage } from "@/pages/ServicesPage";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      path: "/services",
      title: "Digital Marketing Services: Six Ways We Help",
      description:
        "Websites, marketplaces, paid marketing, SEO, GEO, and tracking. Find the service that matches your problem, and see what we’d check first.",
      preview: "services",
      crumb: "Services",
      pageType: "CollectionPage",
      mainEntity: { "@id": `${absolute("/services")}#list` },
      nodes: [
        itemList(
          absolute("/services"),
          "DigitalyMarket services",
          services.map((service) => ({
            name: service.fullName,
            path: `/services/${service.slug}`,
          })),
        ),
      ],
      faqs: faqs.services,
    }),
  component: () => (
    <SiteShell>
      <ServicesPage />
    </SiteShell>
  ),
});
