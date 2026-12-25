import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { articleBySlug } from "@/data/articles";
import { FOUNDER_NAME, FOUNDER_PAGE_URL, FOUNDER_PERSON_ID, ORGANIZATION_ID } from "@/data/founder";
import { absolute, notFoundHead, pageHead } from "@/lib/seo";
import { ArticlePage } from "@/pages/ArticlePage";

export const Route = createFileRoute("/insights_/$slug")({
  loader: ({ params }) => {
    const article = articleBySlug[params.slug];
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData: article }) => {
    if (!article) return notFoundHead;
    const path = `/insights/${article.slug}`;
    return pageHead({
      path,
      title: article.metaTitle,
      description: article.metaDescription,
      preview: article.slug,
      crumb: article.shortTitle,
      trail: [{ label: "Insights", href: "/insights" }],
      modified: article.modified,
      mainEntity: { "@id": `${absolute(path)}#article` },
      nodes: [
        {
          "@type": "BlogPosting",
          "@id": `${absolute(path)}#article`,
          headline: article.title,
          description: article.metaDescription,
          datePublished: article.published,
          dateModified: article.modified,
          inLanguage: "en-US",
          image: absolute(`/images/og/${article.slug}.jpg`),
          author: {
            "@type": "Person",
            "@id": FOUNDER_PERSON_ID,
            name: FOUNDER_NAME,
            url: FOUNDER_PAGE_URL,
          },
          publisher: { "@id": ORGANIZATION_ID },
          mainEntityOfPage: { "@id": `${absolute(path)}#webpage` },
        },
      ],
      ...(article.faqs ? { faqs: article.faqs } : {}),
      og: "article",
      extraMeta: [
        { property: "article:published_time", content: article.published },
        { property: "article:modified_time", content: article.modified },
        { property: "article:author", content: FOUNDER_PAGE_URL },
      ],
    });
  },
  component: Page,
});

function Page() {
  const article = Route.useLoaderData();
  return (
    <SiteShell>
      <ArticlePage key={article.slug} article={article} />
    </SiteShell>
  );
}
