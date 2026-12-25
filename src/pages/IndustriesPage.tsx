import { CtaStrip, Photo, Section, SiteLink } from "@/components/site/parts";

export function IndustriesPage() {
  return (
    <>
      <Section tone="mist" top>
        <div className="side wide" style={{ alignItems: "end" }}>
          <h1 className="ph1">Your customers have a question. Is it answered?</h1>
          <p className="lead" style={{ margin: 0 }}>
            Every kind of business gets asked something different before the first sale. We start
            with that question, then work out which page, listing, or ad should answer it.
          </p>
        </div>
      </Section>
      <Section>
        <article className="lead2 " style={{ alignItems: "center" }}>
          <SiteLink
            href="/industries/manufacturing-b2b"
            aria-label="Manufacturers and B2B"
            style={{ display: "block" }}
            className="wimg"
          >
            <Photo
              name="who-made"
              alt="Machinery inside a working factory"
              ratio="16 / 9"
              position="50% 60%"
            />
          </SiteLink>
          <div>
            <h2 className="h2">Manufacturers and B2B</h2>
            <p className="lead" style={{ marginTop: 12 }}>
              Buyers check you out online before they reach out. Show capacity, process, and proof.
            </p>
            <p className="hand" style={{ fontSize: 21, marginTop: 14 }}>
              “Can they handle an order our size?”
            </p>
            <SiteLink className="lnk" href="/industries/manufacturing-b2b">
              See where we’d start
            </SiteLink>
          </div>
        </article>
        <article className="lead2 flip" style={{ alignItems: "center" }}>
          <SiteLink
            href="/industries/ecommerce"
            aria-label="Online sellers"
            style={{ display: "block", order: 2 }}
            className="wimg"
          >
            <Photo
              name="who-online"
              alt="A person packing a cardboard box for shipping"
              ratio="16 / 9"
              position="50% 60%"
            />
          </SiteLink>
          <div>
            <h2 className="h2">Online sellers</h2>
            <p className="lead" style={{ marginTop: 12 }}>
              One clear catalog for your store and every marketplace you sell on.
            </p>
            <p className="hand" style={{ fontSize: 21, marginTop: 14 }}>
              “Is this what I’ll actually get?”
            </p>
            <SiteLink className="lnk" href="/industries/ecommerce">
              See where we’d start
            </SiteLink>
          </div>
        </article>
        <article className="lead2 " style={{ alignItems: "center" }}>
          <SiteLink
            href="/industries/local-business"
            aria-label="Local businesses"
            style={{ display: "block" }}
            className="wimg"
          >
            <Photo
              name="svc-open"
              alt="An open sign hanging on a shop door"
              ratio="16 / 9"
              position="50% 40%"
            />
          </SiteLink>
          <div>
            <h2 className="h2">Local businesses</h2>
            <p className="lead" style={{ marginTop: 12 }}>
              Be easy to find nearby, easy to trust, and easy to contact.
            </p>
            <p className="hand" style={{ fontSize: 21, marginTop: 14 }}>
              “Are they open, and are they any good?”
            </p>
            <SiteLink className="lnk" href="/industries/local-business">
              See where we’d start
            </SiteLink>
          </div>
        </article>
        <article className="lead2 flip" style={{ alignItems: "center" }}>
          <SiteLink
            href="/industries/professional-services"
            aria-label="Professional services"
            style={{ display: "block", order: 2 }}
            className="wimg"
          >
            <Photo
              name="who-pro"
              alt="A person in a yellow sweater working on a laptop"
              ratio="16 / 9"
            />
          </SiteLink>
          <div>
            <h2 className="h2">Professional services</h2>
            <p className="lead" style={{ marginTop: 12 }}>
              Turn what you know into something a client can judge before meeting you.
            </p>
            <p className="hand" style={{ fontSize: 21, marginTop: 14 }}>
              “Do they understand my situation?”
            </p>
            <SiteLink className="lnk" href="/industries/professional-services">
              See where we’d start
            </SiteLink>
          </div>
        </article>
      </Section>
      <Section tone="mist">
        <div className="side">
          <h2 className="h2">Not on the list?</h2>
          <div>
            <p className="lead" style={{ margin: 0 }}>
              That’s fine. These are the businesses we know best, not a rule about who can write to
              us. If we don’t think we’re the right fit, we’ll tell you.
            </p>
          </div>
        </div>
      </Section>
      <CtaStrip
        title="Tell us what your customers keep asking"
        line="It’s often the best clue about what to fix first."
        cta="Send us that question"
      />
    </>
  );
}
