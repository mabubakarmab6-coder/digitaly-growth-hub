import { CtaStrip, DataTable, Faq, Photo, Section, SiteLink, image } from "@/components/site/parts";
import { faqs } from "@/data/faqs";

export function AboutPage() {
  return (
    <>
      <Section tone="ink" top>
        <div className="two">
          <div>
            <h1 className="ph1" style={{ color: "#fff" }}>
              We’d rather fix the right thing than sell you everything
            </h1>
            <p className="lead">
              DigitalyMarket is a digital marketing consultancy led by M. Abubakar. We help owners
              work out what’s holding a business back online, then fix it in a sensible order.
            </p>
          </div>
          <Photo
            name="ins-market"
            alt="Two people sorting fresh produce at a market stall"
            ratio="4 / 3"
          />
        </div>
      </Section>
      <Section>
        <div className="side">
          <h2 className="h2">Why it’s called a job card</h2>
          <div>
            <p className="lead" style={{ margin: 0 }}>
              Good repair shops write down what you said was wrong before they pick up a tool.
              Everyone works from the same card, and you can check the bill against it.
            </p>
            <p className="lead">
              We think marketing should work that way too. You describe the problem. We write down
              what we’ll check, what we’ll change, and what happened afterward. You keep a copy.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="h2" style={{ marginBottom: "clamp(26px,3.2vw,44px)" }}>
          How we try to work
        </h2>
        <div className="g2">
          <div style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <h3 className="h3">Problem first</h3>
            <p className="p">
              We’ll ask what’s going wrong before we mention a service. Sometimes the fix is smaller
              than you expected.
            </p>
          </div>
          <div style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <h3 className="h3">In writing</h3>
            <p className="p">
              Scope, price, and timing are written down and agreed before work starts.
            </p>
          </div>
          <div style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <h3 className="h3">Straight about results</h3>
            <p className="p">
              We’ll tell you what we know, what we’re guessing, and what we can’t control.
            </p>
          </div>
          <div style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <h3 className="h3">Your business, your accounts</h3>
            <p className="p">
              We suggest keeping sites, ad accounts, and analytics in your name, so you’re not tied
              to us.
            </p>
          </div>
        </div>
      </Section>
      <section className="about">
        <div className="vis" style={{ minHeight: 420, position: "relative" }}>
          <img
            {...image("founder")}
            alt="M. Abubakar, founder of DigitalyMarket, seated at a desk"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 22%",
            }}
          />
        </div>
        <div style={{ padding: "clamp(44px,5.5vw,84px) clamp(18px,5vw,64px)", maxWidth: 720 }}>
          <h2 className="h2">The person who’ll reply</h2>
          <p className="lead">
            M. Abubakar has sold on marketplaces, closed B2B orders, and helped start a store. He
            reads every inquiry and stays your contact through the job.
          </p>
          <p className="lead">
            When a project needs more hands, our team joins in. You’ll know who’s doing what.
          </p>
          <SiteLink className="lnk" style={{ marginTop: 12 }} href="/founder">
            Meet the founder
          </SiteLink>
        </div>
      </section>
      <Section>
        <div className="side">
          <h2 className="h2">What we use</h2>
          <DataTable
            head={["For", "Tools"]}
            rows={[
              [
                "Building sites",
                "ChatGPT, Codex, Claude, and Lovable, with a person checking the work",
              ],
              ["Ads", "Google Ads and Meta Ads"],
              ["Measuring", "Google Analytics 4, Tag Manager, and Search Console"],
              ["Marketplaces", "Amazon, Etsy, Flipkart, and Meesho seller tools"],
            ]}
          />
        </div>
      </Section>
      <Faq title="About our name" items={faqs.about} />
      <CtaStrip
        title="That’s us. What about you?"
        line="Tell us about the business and what’s been bothering you."
        cta="Tell us about your business"
      />
    </>
  );
}
