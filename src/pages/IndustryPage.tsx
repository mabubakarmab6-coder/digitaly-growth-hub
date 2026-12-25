import {
  Crumbs,
  DataTable,
  DraftCta,
  Faq,
  Hand,
  InquiryButton,
  Paper,
  Photo,
  Section,
  SiteLink,
  Steps,
  Ticks,
} from "@/components/site/parts";
import type { IndustryPageData } from "@/data/industries";
import { industryExamples } from "@/data/industry-examples";

export function IndustryPage({ industry }: { industry: IndustryPageData }) {
  return (
    <>
      <Section top>
        <Crumbs trail={[{ label: "Industries", href: "/industries" }]} current={industry.name} />
        <div className={industry.reverse ? "two rev" : "two"}>
          <div>
            <h1 className="ph1">{industry.title}</h1>
            <p className="lead">{industry.intro}</p>
            <div className="hero-cta">
              <InquiryButton>{industry.cta}</InquiryButton>
            </div>
          </div>
          <Photo
            name={industry.photo}
            alt={industry.photoAlt}
            ratio="5 / 4"
            position={industry.photoPosition}
            priority
          />
        </div>
      </Section>
      <Section tone="mist">
        <div className="intro">
          <h2 className="h2">{industry.questionsTitle}</h2>
          <p className="lead">{industry.questionsText}</p>
        </div>
        <Paper left={industry.checklist} right="Yes or no?">
          <DataTable
            stack
            head={["The question", "Answer it here", "What helps"]}
            rows={industry.questions.map((row) => [
              <Hand key="question">{row.question}</Hand>,
              row.where,
              row.helps,
            ])}
          />
        </Paper>
      </Section>
      <Section>
        <div className="two start">
          <div>
            <h2 className="h2">What tends to get in the way</h2>
            <div className="after-h2">
              <Ticks items={industry.signs} />
            </div>
          </div>
          <div>
            <h2 className="h2">{industry.startTitle}</h2>
            <p className="lead">{industry.startText}</p>
            <div className="after-h2">
              {industry.start.map((item) => (
                <SiteLink key={item.href} href={item.href} className="start-link">
                  <h3>{item.title}</h3>
                  <span className="p">{item.text}</span>
                </SiteLink>
              ))}
            </div>
          </div>
        </div>
      </Section>
      {industry.steps ? (
        <Section tone="pale">
          <div className="intro">
            <h2 className="h2">{industry.steps.title}</h2>
            <p className="lead">{industry.steps.text}</p>
          </div>
          <Steps items={industry.steps.items} />
        </Section>
      ) : null}
      {industryExamples[industry.slug]}
      <Faq items={industry.faqs} />
      <DraftCta
        title="Here’s a draft to start from"
        line="Fill in the blanks, or ignore them and write what’s on your mind."
        subject={industry.draftSubject}
        lines={industry.draft}
      />
    </>
  );
}
