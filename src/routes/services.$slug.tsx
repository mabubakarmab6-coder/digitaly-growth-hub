import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { ORGANIZATION_ID } from "@/data/founder";
import { services } from "@/data/services";
import { absolute, notFoundHead, pageHead } from "@/lib/seo";
import { ServicePage } from "@/pages/ServicePage";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug.toLowerCase() === params.slug.toLowerCase());
    if (!service) throw notFound();
    // One address per service: /services/geo goes to /services/GEO.
    if (service.slug !== params.slug)
      throw redirect({ href: `/services/${service.slug}`, statusCode: 301 });
    return service;
  },
  head: ({ loaderData: service }) => {
    if (!service) return notFoundHead;
    const path = `/services/${service.slug}`;
    return pageHead({
      path,
      title: service.metaTitle,
      description: service.metaDescription,
      preview: service.slug,
      crumb: service.fullName,
      trail: [{ label: "Services", href: "/services" }],
      mainEntity: { "@id": `${absolute(path)}#service` },
      nodes: [
        {
          "@type": "Service",
          "@id": `${absolute(path)}#service`,
          name: service.fullName,
          serviceType: service.fullName,
          description: service.definition,
          url: absolute(path),
          provider: { "@id": ORGANIZATION_ID },
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.scopeTitle,
            itemListElement: service.scope.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item.title, description: item.text },
            })),
          },
        },
      ],
      faqs: service.faqs,
    });
  },
  component: Page,
});

function Page() {
  const service = Route.useLoaderData();
  return (
    <SiteShell>
      <ServicePage key={service.slug} service={service} />
    </SiteShell>
  );
}
