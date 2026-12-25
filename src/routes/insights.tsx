import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { articles } from "@/data/articles";
import { absolute, itemList, pageHead } from "@/lib/seo";
import { InsightsPage } from "@/pages/InsightsPage";

export const Route = createFileRoute("/insights")({
  head: () =>
    pageHead({
      path: "/insights",
      title: "Insights: Plain Guides to Digital Marketing",
      description:
        "Nine plain-language guides to digital marketing, SEO, GEO, e-commerce, and paid ads, written so you can ask better questions before you spend.",
      preview: "insights",
      crumb: "Insights",
      pageType: "CollectionPage",
      mainEntity: { "@id": `${absolute("/insights")}#list` },
      nodes: [
        itemList(
          absolute("/insights"),
          "DigitalyMarket guides",
          articles.map((item) => ({ name: item.title, path: `/insights/${item.slug}` })),
        ),
      ],
    }),
  component: () => (
    <SiteShell>
      <InsightsPage />
    </SiteShell>
  ),
});
