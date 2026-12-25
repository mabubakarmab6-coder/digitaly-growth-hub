import { ArrowButton, Crumbs, ExternalButton, Section, image } from "@/components/site/parts";
import { projectBySlug, type Project } from "@/data/work";

export function ProjectPage({ project }: { project: Project }) {
  const next = projectBySlug[project.next];
  return (
    <>
      <Section top>
        <Crumbs trail={[{ label: "Work", href: "/work" }]} current={project.name} />
        <div className="two start">
          <div>
            <h1 className="ph1">{project.title}</h1>
            <p className="lead">{project.intro}</p>
            {project.live ? (
              <ExternalButton href={project.live.href} style={{ marginTop: 24 }}>
                {project.live.label}
              </ExternalButton>
            ) : null}
          </div>
          <dl className="facts">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section tone="mist">
        <div className="shot vis">
          <img
            {...image(project.image, false, "(max-width: 860px) 100vw, 1280px")}
            className="photo screenshot"
            alt={project.imageAlt}
            style={{ aspectRatio: project.imageRatio }}
          />
          {project.pins.map((pin, index) => (
            <span
              key={index}
              className="pin"
              aria-hidden="true"
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            >
              {index + 1}
            </span>
          ))}
        </div>
        <ol className="why mt">
          {project.choices.map((choice, index) => (
            <li key={choice.title}>
              <span className="pin st" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h2 className="h3">{choice.title}</h2>
                <p className="p">{choice.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="two start">
          <div>
            <h2 className="h2">What we set out to do</h2>
            {project.goals.map((goal) => (
              <p key={goal} className="lead">
                {goal}
              </p>
            ))}
          </div>
          <div>
            <h2 className="h2">What we can’t tell you yet</h2>
            <p className="lead">{project.unknown}</p>
          </div>
        </div>
      </Section>
      {next ? (
        <section className="tone-ink">
          <div className="w sec end">
            <div>
              <p className="kicker">Next project</p>
              <h2 className="h2">{next.name}</h2>
            </div>
            <ArrowButton href={`/work/${next.slug}`} yellow>
              See the {next.name} project
            </ArrowButton>
          </div>
        </section>
      ) : null}
    </>
  );
}
