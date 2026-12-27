import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from "@/components/site/constants";
import { publicPages } from "@/lib/public-pages";

/** A plain-text guide to the site for AI tools (llmstxt.org). Optional for them to read. */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const sections = Object.entries(publicPages).map(
          ([title, pages]) =>
            `## ${title}\n\n${pages
              .map((page) => `- [${page.name}](${SITE_URL}${page.path}): ${page.summary}`)
              .join("\n")}`,
        );
        const text = [
          "# DigitalyMarket",
          "> DigitalyMarket (also written Digitaly Market) is a digital marketing consultancy based in Jaipur, India, founded and led by M. Abubakar. It works with businesses anywhere on websites, online stores and marketplaces, paid marketing, SEO, GEO, and tracking.",
          `Contact: ${CONTACT_EMAIL}. LinkedIn: ${LINKEDIN_URL}. Results shown on the site come from the founder's past jobs, not from DigitalyMarket clients. SehatCrunch is a demo store and Gems Gallery is a portfolio project.`,
          ...sections,
        ].join("\n\n");
        return new Response(`${text}\n`, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
