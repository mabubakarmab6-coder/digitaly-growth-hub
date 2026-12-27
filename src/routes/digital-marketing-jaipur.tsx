import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_PHONE, MAP_URL } from "@/components/site/constants";
import { ExternalButton, ExternalLink } from "@/components/site/parts";
import { SiteShell } from "@/components/site/SiteShell";
import { ORGANIZATION_ID } from "@/data/founder";
import { jaipur, photoCredits, type JaipurPhoto } from "@/data/jaipur";
import { absolute, imageObject, pageHead } from "@/lib/seo";
import { JaipurPage } from "@/pages/JaipurPage";
import jaipurCss from "@/styles/jaipur.css?url";

const url = absolute(jaipur.path);
const city = {
  "@type": "City",
  name: "Jaipur",
  sameAs: "https://en.wikipedia.org/wiki/Jaipur",
  containedInPlace: { "@type": "State", name: "Rajasthan" },
};

const photos: JaipurPhoto[] = [...jaipur.shops, ...jaipur.offers, ...jaipur.more];
const imageNodes = photos.flatMap(({ photo, alt }) => {
  const credit = photoCredits.find((item) => item.photo === photo);
  if (!credit) return [];
  return {
    ...imageObject(photo, alt),
    "@id": `${url}#${photo}`,
    creditText: credit.by,
    creator: { "@type": "Person", name: credit.by },
    copyrightNotice: credit.by,
    license: credit.licenseUrl,
    acquireLicensePage: credit.source,
    contentLocation: { "@type": "Place", name: "Jaipur, Rajasthan, India" },
  };
});

function FooterMeet() {
  return (
    <div className="foot jp-meet">
      <h2 className="h2">{jaipur.footerTitle}</h2>
      <p>{jaipur.footerText}</p>
      <ExternalButton href={MAP_URL} yellow>
        Find us on the map
      </ExternalButton>
    </div>
  );
}

function PhotoCredits() {
  return (
    <details className="foot-note jp-credits">
      <summary>Photo credits</summary>
      {photoCredits.map((item, index) => (
        <span key={item.photo}>
          {index ? "; " : ""}
          <ExternalLink href={item.source}>{item.title}</ExternalLink> by {item.by} (
          <ExternalLink href={item.licenseUrl}>{item.license}</ExternalLink>)
        </span>
      ))}
      . All cropped and resized.
    </details>
  );
}

export const Route = createFileRoute("/digital-marketing-jaipur")({
  head: () => {
    const head = pageHead({
      path: jaipur.path,
      title: jaipur.metaTitle,
      description: jaipur.metaDescription,
      preview: "jaipur",
      crumb: jaipur.name,
      telephone: CONTACT_PHONE,
      language: "en-IN",
      mainEntity: { "@id": ORGANIZATION_ID },
      nodes: [
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: "Digital marketing services in Jaipur",
          serviceType: "Digital marketing",
          description: jaipur.metaDescription,
          url,
          provider: { "@id": ORGANIZATION_ID },
          areaServed: city,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Services for Jaipur businesses",
            itemListElement: [...jaipur.offers, ...jaipur.more].map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item.title, areaServed: city },
            })),
          },
        },
        ...imageNodes,
      ],
      faqs: jaipur.faqs,
    });
    return { ...head, links: [...head.links, { rel: "stylesheet", href: jaipurCss }] };
  },
  component: () => (
    <SiteShell className="jp" lang="en-IN" footerTop={<FooterMeet />} footerNote={<PhotoCredits />}>
      <JaipurPage />
    </SiteShell>
  ),
});
