import {
  Crumbs,
  DraftCta,
  Faq,
  InquiryButton,
  LinkCards,
  Photo,
  Section,
  Steps,
  Ticks,
} from "@/components/site/parts";
import { serviceExamples } from "@/data/service-examples";
import type { ServicePageData } from "@/data/services";

export function ServicePage({ service }: { service: ServicePageData }) {
  return (
    <>
      <Section tone="ink" top>
        <Crumbs trail={[{ label: "Services", href: "/services" }]} current={service.name} />
        <div className={service.reverse ? "two rev" : "two"}>
          <div>
            <h1 className="ph1">{service.title}</h1>
            <p className="lead">{service.intro}</p>
            <div className="hero-cta">
              <InquiryButton yellow service={service.inquiryService}>
                {service.cta}
              </InquiryButton>
            </div>
          </div>
          <Photo name={service.photo} alt={service.photoAlt} ratio="4 / 3" priority />
        </div>
      </Section>
      <Section>
        <div className="two start">
          <div>
            <h2 className="h2">You might recognize this</h2>
            <div className="after-h2">
              <Ticks items={service.signs} />
            </div>
          </div>
          <div>
            <h2 className="h2">{service.scopeTitle}</h2>
            <p className="lead">{service.definition}</p>
            <div className="after-h2">
              {service.scope.map((item) => (
                <div key={item.title} className="scope">
                  <h3>{item.title}</h3>
                  <p className="p">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <div className="intro">
          <h2 className="h2">{service.exampleTitle}</h2>
          <p className="lead">{service.exampleText}</p>
        </div>
        {serviceExamples[service.slug]}
      </Section>
      <Section>
        <h2 className="h2 spaced">How the job runs</h2>
        <Steps items={service.steps} />
      </Section>
      <section className="tone-pale">
        <div className="w sec side">
          <h2 className="h2">What we can’t promise</h2>
          <p className="lead" style={{ margin: 0 }}>
            {service.limits}
          </p>
        </div>
      </section>
      <Faq items={service.faqs} />
      <Section>
        <h2 className="h2 spaced">Often goes with</h2>
        <LinkCards items={service.related} images />
      </Section>
      <DraftCta
        title="Here’s a draft to start from"
        line="Change anything you like, or write your own. A few lines are enough."
        subject={service.draftSubject}
        lines={service.draft}
        service={service.inquiryService}
      />
    </>
  );
}
