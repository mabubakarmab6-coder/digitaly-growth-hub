import { articles } from "@/data/articles";
import { FOUNDER_PAGE_MODIFIED } from "@/data/founder";
import { industries } from "@/data/industries";
import { jaipur } from "@/data/jaipur";
import { services } from "@/data/services";
import { projects } from "@/data/work";

interface PublicPage {
  path: string;
  name: string;
  summary: string;
  /** Only for pages with a known date of their own. Never a build date. */
  lastmod?: string;
}

/** Every page meant for search, in one place. The sitemap and llms.txt are made from this list. */
export const publicPages: Record<string, PublicPage[]> = {
  Business: [
    { path: "/", name: "Home", summary: "What DigitalyMarket does and how a job runs." },
    { path: "/about", name: "About", summary: "How the consultancy works, and its tools." },
    {
      path: "/founder",
      name: "M. Abubakar, founder",
      summary: "Background, past roles, and results, with the employer named each time.",
      lastmod: FOUNDER_PAGE_MODIFIED,
    },
    { path: "/contact", name: "Contact", summary: "The inquiry form and email address." },
  ],
  Services: [
    { path: "/services", name: "All services", summary: "Which service fits which problem." },
    ...services.map((item) => ({
      path: `/services/${item.slug}`,
      name: item.fullName,
      summary: item.definition,
    })),
  ],
  Industries: [
    { path: "/industries", name: "All industries", summary: "Who DigitalyMarket helps." },
    ...industries.map((item) => ({
      path: `/industries/${item.slug}`,
      name: item.name,
      summary: item.summary,
    })),
  ],
  Work: [
    { path: "/work", name: "Selected work", summary: "Five websites and the choices behind them." },
    ...projects.map((item) => ({
      path: `/work/${item.slug}`,
      name: item.name,
      summary: item.intro,
    })),
  ],
  Guides: [
    { path: "/insights", name: "Insights", summary: "All nine guides." },
    ...articles.map((item) => ({
      path: `/insights/${item.slug}`,
      name: item.title,
      summary: item.metaDescription,
      lastmod: item.modified,
    })),
  ],
  Policies: [{ path: "/privacy", name: "Privacy Policy", summary: "Data and cookies." }],
};

/**
 * Pages for search and directory visitors only. They are in the sitemap, but no page, menu,
 * footer or llms.txt on this site may link to them (owner's decision).
 */
export const searchOnlyPages: PublicPage[] = [
  { path: jaipur.path, name: jaipur.name, summary: jaipur.metaDescription },
];
