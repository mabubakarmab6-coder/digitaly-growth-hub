import { DymFounderPage } from "@/components/dym-next/DymPages";
import { createFileRoute } from "@tanstack/react-router";
import standingJpg from "@/assets/founder-standing.jpg.asset.json";
import {
  FOUNDER_FULL_NAME,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
  FOUNDER_PAGE_MODIFIED,
  FOUNDER_PAGE_URL,
  FOUNDER_PERSON_ID,
  FOUNDER_SITE_URL,
  ORGANIZATION_ID,
  founderFaqs,
} from "@/data/founder";

const url = FOUNDER_PAGE_URL;
const title = "M. Abubakar | Founder of DigitalyMarket";
const description =
  "Meet M. Abubakar, founder of DigitalyMarket: the commercial experience behind our approach, and the link to his personal site, mabubakar.digitalymarket.com.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${url}#profilepage`,
      url,
      name: title,
      description,
      dateModified: FOUNDER_PAGE_MODIFIED,
      mainEntity: { "@id": FOUNDER_PERSON_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "Person",
      "@id": FOUNDER_PERSON_ID,
      url,
      name: FOUNDER_NAME,
      alternateName: FOUNDER_FULL_NAME,
      jobTitle: "Founder & Growth Strategist",
      image: `https://digitalymarket.com${standingJpg.url}`,
      worksFor: {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "DigitalyMarket",
        url: "https://digitalymarket.com/",
      },
      sameAs: [FOUNDER_SITE_URL, FOUNDER_LINKEDIN_URL],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://digitalymarket.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://digitalymarket.com/about",
        },
        { "@type": "ListItem", position: 3, name: "Founder", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: founderFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export const Route = createFileRoute("/founder")({
  component: FounderPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
});

function FounderPage() {
  return <DymFounderPage />;
}
