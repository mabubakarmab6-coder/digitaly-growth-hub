import { CtaStrip, Photo, Section, SiteLink } from "@/components/site/parts";

export function InsightsPage() {
  return (
    <>
      <Section tone="mist" top>
        <h1 className="ph1">Read before you spend</h1>
        <p className="lead">
          Plain guides to the things you’ll be asked to pay for. Written by M. Abubakar, so you can
          ask better questions, even if you never hire us.
        </p>
        <SiteLink
          href="/insights/what-is-digital-marketing"
          className="two mt"
          style={{ color: "var(--deep)", textDecoration: "none" }}
        >
          <Photo
            name="ins-market"
            alt="Two people comparing gourds at a farmers market"
            ratio="16 / 9"
          />
          <div>
            <p className="tag" style={{ margin: "0 0 8px" }}>
              Start here
            </p>
            <h2 className="h2">What Is Digital Marketing? Meaning and How It Works</h2>
            <p className="lead">
              What it includes, how it turns strangers into customers, and how to pick the channels
              worth your time.
            </p>
            <p className="tag">Updated December 9, 2026</p>
          </div>
        </SiteLink>
      </Section>
      <Section>
        <div className="side" style={{ marginBottom: "clamp(40px,4.5vw,64px)" }}>
          <div>
            <h2 className="h2" style={{ fontSize: "clamp(32px,3.4vw,46px)" }}>
              New to this?
            </h2>
            <p className="p" style={{ margin: "10px 0 20px" }}>
              The basics, without the jargon.
            </p>
            <Photo name="ins-how" alt="An open spiral notebook with ruled pages" ratio="16 / 9" />
          </div>
          <div style={{ borderBottom: "2px solid var(--ink)" }}>
            <SiteLink
              href="/insights/how-does-digital-marketing-work"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">
                How Does Digital Marketing Work? A Step-by-Step Guide for Businesses
              </h3>
              <span className="p">What happens between a first click and a first sale.</span>
            </SiteLink>
          </div>
        </div>
        <div className="side" style={{ marginBottom: "clamp(40px,4.5vw,64px)" }}>
          <div>
            <h2 className="h2" style={{ fontSize: "clamp(32px,3.4vw,46px)" }}>
              Selling online
            </h2>
            <p className="p" style={{ margin: "10px 0 20px" }}>
              For stores and marketplaces.
            </p>
            <Photo
              name="who-online"
              alt="A person packing a cardboard box for shipping"
              ratio="16 / 9"
            />
          </div>
          <div style={{ borderBottom: "2px solid var(--ink)" }}>
            <SiteLink
              href="/insights/what-is-ecommerce-marketing"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">What Is E-Commerce Marketing? Strategies to Drive Online Sales</h3>
              <span className="p">How shoppers find a store, and what brings them back.</span>
            </SiteLink>
            <SiteLink
              href="/insights/what-is-ecommerce-growth"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">What Is E-Commerce Growth? Scaling Your Online Store</h3>
              <span className="p">What to fix before you try to get bigger.</span>
            </SiteLink>
            <SiteLink
              href="/insights/what-is-ecommerce-seo"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">
                What Is E-Commerce SEO? A Complete Guide to Growing Organic Sales
              </h3>
              <span className="p">Help product pages show up without paying for each click.</span>
            </SiteLink>
          </div>
        </div>
        <div className="side" style={{ marginBottom: "clamp(40px,4.5vw,64px)" }}>
          <div>
            <h2 className="h2" style={{ fontSize: "clamp(32px,3.4vw,46px)" }}>
              Getting found
            </h2>
            <p className="p" style={{ margin: "10px 0 20px" }}>
              On Google, and in AI answers.
            </p>
            <Photo
              name="svc-geo"
              alt="Hands holding a phone and typing a question"
              ratio="16 / 9"
            />
          </div>
          <div style={{ borderBottom: "2px solid var(--ink)" }}>
            <SiteLink
              href="/insights/what-is-seo"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">What Is SEO? The Ultimate Guide to Search Engine Optimization</h3>
              <span className="p">How search works, and what you can influence.</span>
            </SiteLink>
            <SiteLink
              href="/insights/what-is-generative-engine-optimization"
              style={{
                display: "block",
                padding: "18px 0 20px",
                borderTop: "2px solid var(--ink)",
                color: "var(--deep)",
                textDecoration: "none",
              }}
            >
              <h3 className="h3">
                What Is Generative Engine Optimization (GEO)? A Beginner’s Guide to AI Search
              </h3>
              <span className="p">How AI tools pick what they say about a business.</span>
            </SiteLink>
          </div>
        </div>
        <div style={{ marginBottom: "calc(-1*clamp(40px,4.5vw,64px))" }}>
          <div className="side" style={{ marginBottom: "clamp(40px,4.5vw,64px)" }}>
            <div>
              <h2 className="h2" style={{ fontSize: "clamp(32px,3.4vw,46px)" }}>
                Paying for ads
              </h2>
              <p className="p" style={{ margin: "10px 0 20px" }}>
                Know the terms before you set a budget.
              </p>
              <Photo
                name="svc-billboards"
                alt="Crowds and bright billboards in Times Square, New York"
                ratio="16 / 9"
              />
            </div>
            <div style={{ borderBottom: "2px solid var(--ink)" }}>
              <SiteLink
                href="/insights/what-is-paid-marketing"
                style={{
                  display: "block",
                  padding: "18px 0 20px",
                  borderTop: "2px solid var(--ink)",
                  color: "var(--deep)",
                  textDecoration: "none",
                }}
              >
                <h3 className="h3">
                  What Is Paid Marketing? A Beginner’s Guide to Online Advertising
                </h3>
                <span className="p">Where the money goes when you buy a click.</span>
              </SiteLink>
              <SiteLink
                href="/insights/what-is-performance-marketing"
                style={{
                  display: "block",
                  padding: "18px 0 20px",
                  borderTop: "2px solid var(--ink)",
                  color: "var(--deep)",
                  textDecoration: "none",
                }}
              >
                <h3 className="h3">
                  What Is Performance Marketing? A Guide to Measurable Digital Growth
                </h3>
                <span className="p">Paying for results you can count.</span>
              </SiteLink>
            </div>
          </div>
        </div>
      </Section>
      <CtaStrip
        title="Have a question we haven’t covered?"
        line="Send it to us. If it’s useful to others, we may write about it, without naming you."
        cta="Send us your question"
      />
    </>
  );
}
