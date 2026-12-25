import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { ORGANIZATION_ID } from "@/data/founder";
import { projects } from "@/data/work";
import { absolute, imageObject, notFoundHead, pageHead } from "@/lib/seo";
import { ProjectPage } from "@/pages/ProjectPage";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug.toLowerCase() === params.slug.toLowerCase());
    if (!project) throw notFound();
    if (project.slug !== params.slug)
      throw redirect({ href: `/work/${project.slug}`, statusCode: 301 });
    return project;
  },
  head: ({ loaderData: project }) => {
    if (!project) return notFoundHead;
    const path = `/work/${project.slug}`;
    return pageHead({
      path,
      title: project.metaTitle,
      description: project.metaDescription,
      preview: `work-${project.slug.toLowerCase()}`,
      crumb: project.name,
      trail: [{ label: "Work", href: "/work" }],
      mainEntity: { "@id": `${absolute(path)}#project` },
      nodes: [
        {
          "@type": "CreativeWork",
          "@id": `${absolute(path)}#project`,
          name: `${project.name} website`,
          description: project.intro,
          url: project.live?.href ?? absolute(path),
          image: imageObject(project.image, project.imageAlt),
          creator: { "@id": ORGANIZATION_ID },
        },
      ],
    });
  },
  component: Page,
});

function Page() {
  const project = Route.useLoaderData();
  return (
    <SiteShell>
      <ProjectPage key={project.slug} project={project} />
    </SiteShell>
  );
}
