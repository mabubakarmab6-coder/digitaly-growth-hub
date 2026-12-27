import { CONTACT_EMAIL, LINKEDIN_URL, MAP_URL, SITE_URL } from "@/components/site/constants";
import type { Crumb } from "@/components/site/parts";
import {
  FOUNDER_FULL_NAME,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
  FOUNDER_PAGE_URL,
  FOUNDER_PERSON_ID,
  FOUNDER_SITE_URL,
  ORGANIZATION_ID,
} from "@/data/founder";
import { imagePath, siteImages, type ImageName } from "@/data/images";
import { plainText, type FaqItem } from "./rich-text";

type Node = Record<string, unknown>;

export const absolute = (path: string) => `${SITE_URL}${path}`;
const WEBSITE_ID = absolute("/#website");

export function imageObject(name: ImageName, caption: string): Node {
  return {
    "@type": "ImageObject",
    url: absolute(imagePath(name)),
    contentUrl: absolute(imagePath(name)),
    width: siteImages[name].width,
    height: siteImages[name].height,
    caption,
  };
}

/** The business, in full. Used once per page so every reference to its ID resolves. */
const organization: Node = {
  "@type": "ProfessionalService",
  "@id": ORGANIZATION_ID,
  name: "DigitalyMarket",
  alternateName: "Digitaly Market",
  url: absolute("/"),
  description:
    "DigitalyMarket is a digital marketing consultancy based in Jaipur, India. It works with businesses anywhere on websites, online stores and marketplaces, paid marketing, SEO, GEO, and tracking.",
  email: CONTACT_EMAIL,
  logo: imageObject("logo", "DigitalyMarket logo"),
  image: absolute("/images/og/home.jpg"),
  founder: { "@id": FOUNDER_PERSON_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 26.9532127, longitude: 75.864946 },
  hasMap: MAP_URL,
  areaServed: "Worldwide",
  sameAs: [LINKEDIN_URL],
  knowsAbout: [
    "Website design and development",
    "E-commerce and marketplace growth",
    "Paid marketing",
    "Search engine optimization",
    "Generative engine optimization",
    "Web analytics and conversion rate optimization",
  ],
};

const founder: Node = {
  "@type": "Person",
  "@id": FOUNDER_PERSON_ID,
  name: FOUNDER_NAME,
  alternateName: FOUNDER_FULL_NAME,
  url: FOUNDER_PAGE_URL,
  jobTitle: "Founder & Growth Strategist",
  image: imageObject("founder", "M. Abubakar, founder of DigitalyMarket, seated at a desk"),
  worksFor: { "@id": ORGANIZATION_ID },
  sameAs: [FOUNDER_SITE_URL, FOUNDER_LINKEDIN_URL],
};

const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absolute("/"),
  name: "DigitalyMarket",
  alternateName: ["Digitaly Market", "digitalymarket.com"],
  inLanguage: "en-US",
  publisher: { "@id": ORGANIZATION_ID },
};

export function faqNode(url: string, items: FaqItem[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
    })),
  };
}

interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** File name in public/images/og, without the extension. */
  preview: string;
  /** The page's name in the breadcrumb, and the pages above it. */
  crumb?: string;
  trail?: Crumb[];
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
  modified?: string;
  /** Only for a page that also shows the number. */
  telephone?: string;
  mainEntity?: Node;
  /** What the page is about, such as a Service or an article. */
  nodes?: Node[];
  faqs?: FaqItem[];
  /** Language of the text, when it is not American English. */
  language?: string;
  og?: "website" | "article" | "profile";
  extraMeta?: { property?: string; name?: string; content: string }[];
}

/** Title, description, link preview, canonical address and structured data for one page. */
export function pageHead(page: PageSeo) {
  const url = absolute(page.path);
  const preview = absolute(`/images/og/${page.preview}.jpg`);
  const fullTitle = `${page.title} | DigitalyMarket`;
  const trail = page.crumb
    ? [{ label: "Home", href: "/" }, ...(page.trail ?? []), { label: page.crumb, href: page.path }]
    : [];
  const graph: Node[] = [
    page.telephone ? { ...organization, telephone: page.telephone } : organization,
    founder,
    website,
    {
      "@type": page.pageType ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: page.language ?? "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: preview, width: 1200, height: 630 },
      ...(page.modified ? { dateModified: page.modified } : {}),
      ...(page.mainEntity ? { mainEntity: page.mainEntity } : {}),
      ...(trail.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    },
    ...(trail.length
      ? [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: trail.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.label,
              item: absolute(crumb.href),
            })),
          },
        ]
      : []),
    ...(page.nodes ?? []),
    ...(page.faqs?.length ? [faqNode(url, page.faqs)] : []),
  ];
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: page.description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: page.og ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: preview },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${page.title}, from DigitalyMarket` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: preview },
      ...(page.extraMeta ?? []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      },
    ],
  };
}

export const notFoundHead = {
  meta: [
    { title: "Page not found | DigitalyMarket" },
    { name: "robots", content: "noindex, follow" },
  ],
};

export function itemList(url: string, name: string, items: { name: string; path: string }[]): Node {
  return {
    "@type": "ItemList",
    "@id": `${url}#list`,
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absolute(item.path),
    })),
  };
}
