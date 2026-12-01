import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { blogPosts } from "@/data/blog";
import { DymShell } from "@/components/dym-next/DymShell";

const title = "Insights | DigitalyMarket";
const description = "Explore nine practical DigitalyMarket guides to digital marketing, SEO, paid marketing, e-commerce growth, and generative engine optimization.";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://digitalymarket.com/insights" },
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
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex min-w-0 flex-col border-t border-border pt-6">
                <p className="mb-4 text-sm font-medium text-muted-foreground">{post.category ?? "Digital Marketing"}</p>
                <h2 className="text-2xl! font-semibold leading-snug!">
                  <Link to="/insights/$slug" params={{ slug: post.slug }} className="transition-colors hover:text-primary">{post.title}</Link>
                </h2>
                <p className="mt-4 flex-1 text-muted-foreground">{post.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">{Math.max(1, Math.ceil(post.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length / 200))} min read</span>
                  <Link to="/insights/$slug" params={{ slug: post.slug }} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                    Read Article <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </DymShell>
  );
}