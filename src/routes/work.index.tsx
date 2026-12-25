import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { projects } from "@/data/work";
import { absolute, itemList, pageHead } from "@/lib/seo";
import { WorkPage } from "@/pages/WorkPage";

export const Route = createFileRoute("/work/")({
  head: () =>
    pageHead({
      path: "/work",
      title: "Our Work: Five Websites and the Reasons Behind Them",
      description:
        "See five websites DigitalyMarket has built, what each one’s visitors ask first, and which projects are live, in preview, or demos.",
      preview: "work",
      crumb: "Work",
      pageType: "CollectionPage",
      mainEntity: { "@id": `${absolute("/work")}#list` },
      nodes: [
        itemList(
          absolute("/work"),
          "Websites built by DigitalyMarket",
          projects.map((item) => ({ name: item.name, path: `/work/${item.slug}` })),
        ),
      ],
    }),
  component: () => (
    <SiteShell>
      <WorkPage />
    </SiteShell>
  ),
});
