import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { DymShell } from "@/components/dym-next/DymShell";

const title = "Insights | DigitalyMarket";
const description = "Business-first perspectives on digital growth from DigitalyMarket. New articles and guides are coming soon.";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://digitalymarket.com/insights" }],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  return (
    <DymShell>
      <section className="dm-block">
        <div className="dm-container">
          <span className="dm-eyebrow">DigitalyMarket</span>
          <h1>Insights</h1>
          <p>Business-first perspectives on digital growth.</p>
          <div className="mt-12 border-t border-border pt-10 pb-16">
            <BookOpen className="mb-5 h-8 w-8 text-primary" aria-hidden="true" />
            <h2>Coming Soon</h2>
            <p>New articles and guides are on their way.</p>
          </div>
        </div>
      </section>
    </DymShell>
  );
}