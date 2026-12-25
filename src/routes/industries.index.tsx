import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { industries } from "@/data/industries";
import { absolute, itemList, pageHead } from "@/lib/seo";
import { IndustriesPage } from "@/pages/IndustriesPage";

export const Route = createFileRoute("/industries/")({
  head: () =>
    pageHead({
      path: "/industries",
      title: "Industries We Help: From Factories to Local Shops",
      description:
        "Digital marketing for manufacturers, online sellers, local businesses, and professional services. See what your customers ask before they buy.",
      preview: "industries",
      crumb: "Industries",
      pageType: "CollectionPage",
      mainEntity: { "@id": `${absolute("/industries")}#list` },
      nodes: [
        itemList(
          absolute("/industries"),
          "Businesses DigitalyMarket helps",
          industries.map((item) => ({ name: item.name, path: `/industries/${item.slug}` })),
        ),
      ],
    }),
  component: () => (
    <SiteShell>
      <IndustriesPage />
    </SiteShell>
  ),
});
