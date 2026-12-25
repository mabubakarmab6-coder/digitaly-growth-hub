import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { industryBySlug } from "@/data/industries";
import { notFoundHead, pageHead } from "@/lib/seo";
import { IndustryPage } from "@/pages/IndustryPage";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const industry = industryBySlug[params.slug];
    if (!industry) throw notFound();
    return industry;
  },
  head: ({ loaderData: industry }) =>
    industry
      ? pageHead({
          path: `/industries/${industry.slug}`,
          title: industry.metaTitle,
          description: industry.metaDescription,
          preview: industry.slug,
          crumb: industry.name,
          trail: [{ label: "Industries", href: "/industries" }],
          faqs: industry.faqs,
        })
      : notFoundHead,
  component: Page,
});

function Page() {
  const industry = Route.useLoaderData();
  return (
    <SiteShell>
      <IndustryPage key={industry.slug} industry={industry} />
    </SiteShell>
  );
}
