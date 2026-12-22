/**
 * The founder page is the bridge between DigitalyMarket and M. Abubakar's personal site.
 * Keep every founder URL and schema ID here so the page, footer and structured data agree.
 */
export const FOUNDER_NAME = "M. Abubakar";
export const FOUNDER_FULL_NAME = "Mohammad Abubakar";
export const FOUNDER_PAGE_URL = "https://digitalymarket.com/founder";
/** Stable author/founder entity ID, shared with the homepage and article schema. */
export const FOUNDER_PERSON_ID = "https://digitalymarket.com/founder#person";
export const ORGANIZATION_ID = "https://digitalymarket.com/#organization";
export const FOUNDER_SITE_URL = "https://mabubakar.digitalymarket.com/";
export const FOUNDER_SITE_LABEL = "mabubakar.digitalymarket.com";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/growwithabubakar";
/**
 * Date of the last substantive change to the founder page's own content.
 * Used for both ProfilePage.dateModified and the page's sitemap lastmod.
 */
export const FOUNDER_PAGE_MODIFIED = "2026-12-22";

/** Pages on the founder's personal site, in the order they are offered on the bridge. */
export const founderSiteLinks = [
  {
    label: "His work",
    href: `${FOUNDER_SITE_URL}work/`,
    description: "Recent projects, and the marketplace results from his earlier roles.",
  },
  {
    label: "Perspectives",
    href: `${FOUNDER_SITE_URL}perspectives/`,
    description: "Personal notes on e-commerce, marketplaces, SEO and growth.",
  },
  {
    label: "About him",
    href: `${FOUNDER_SITE_URL}about/`,
    description: "His path from marketplace operations to founding DigitalyMarket.",
  },
  {
    label: "Contact him",
    href: `${FOUNDER_SITE_URL}contact/`,
    description: "Reach him directly about a role, a talk or a question.",
  },
] as const;

/** Where DigitalyMarket's own work lives, for the other half of the bridge. */
export const agencyLinks = [
  {
    label: "Services",
    href: "/services",
    description: "Six ways we help, and how to choose a starting point.",
  },
  {
    label: "Industries",
    href: "/industries",
    description: "E-commerce, manufacturers and B2B, local businesses, professional services.",
  },
  {
    label: "Selected work",
    href: "/work",
    description: "Project examples, with the brief and the scope we delivered.",
  },
  {
    label: "Insights",
    href: "/insights",
    description: "Guides on digital marketing, SEO, GEO and e-commerce growth.",
  },
] as const;

/** The founder's experience, and the part of DigitalyMarket's work it informs most directly. */
export const founderExperience = [
  {
    title: "E-commerce & marketplaces",
    body: "Practical exposure to online selling, catalog operations and customer journeys.",
    link: {
      label: "E-commerce & Marketplace Growth",
      href: "/services/ecommerce-marketplace-growth",
    },
  },
  {
    title: "Sales & business development",
    body: "Understanding buyer requirements, commercial decisions and long-term relationships.",
    link: { label: "Manufacturers & B2B", href: "/industries/manufacturing-b2b" },
  },
  {
    title: "Operations & CRM",
    body: "Connecting customer experience and operational delivery with business outcomes.",
    link: { label: "Analytics, Tracking & CRO", href: "/services/analytics-cro" },
  },
  {
    title: "Digital strategy",
    body: "Applying commercial experience to digital growth systems, messaging and acquisition.",
    link: { label: "Performance Marketing", href: "/services/paid-marketing" },
  },
] as const;

/** Visible questions on the founder page, mirrored in its FAQPage structured data. */
export const founderFaqs = [
  {
    question: "Is his personal site part of DigitalyMarket?",
    answer:
      "His site, mabubakar.digitalymarket.com, is on a DigitalyMarket subdomain, but it is personal. DigitalyMarket is the consultancy; his site covers his own background, work and perspectives.",
  },
  {
    question: "Where do I start if I want help with my business?",
    answer:
      "Here on DigitalyMarket. Tell us what you are trying to achieve through the inquiry form, and the conversation starts with the business problem rather than a service.",
  },
  {
    question: "Where can I read what he writes?",
    answer:
      "His guides on digital marketing, SEO, GEO and e-commerce growth are on the DigitalyMarket Insights blog. Shorter personal notes are on the Perspectives page of his own site.",
  },
] as const;
