import {
  Crumbs,
  CtaStrip,
  ExternalLink,
  Faq,
  InquiryButton,
  Photo,
  Screenshot,
  Section,
  SiteLink,
} from "@/components/site/parts";
import { faqs } from "@/data/faqs";

export function FounderPage() {
  return (
    <>
      <Section top>
        <Crumbs trail={[{ label: "About", href: "/about" }]} current="Founder" />
        <div className="two start">
          <div>
            <h1 className="ph1">M. Abubakar learned marketing by having to sell</h1>
            <p className="lead">
              He ran marketplace accounts, answered buyers, and closed orders before he started
              DigitalyMarket. It’s why he asks about your margins before your ads.
            </p>
            <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
              <InquiryButton>Write to Abubakar</InquiryButton>
              <ExternalLink className="lnk" href="https://mabubakar.digitalymarket.com/">
                See his own site
              </ExternalLink>
            </div>
          </div>
          <Photo
            name="founder"
            alt="M. Abubakar, founder of DigitalyMarket, seated at a desk"
            ratio="1 / 1"
            position="50% 18%"
          />
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="h2" style={{ marginBottom: "clamp(26px,3.2vw,44px)" }}>
          Where the experience comes from
        </h2>
        <div className="tl">
          <span style={{ fontSize: 20, color: "var(--grey)" }}>2020 to 2022</span>
          <div>
            <strong>TD Gems N Craft</strong>
            <p className="p" style={{ marginTop: 4, maxWidth: "40em" }}>
              Sold on Etsy. Sales there grew 40% during his time in the role.
            </p>
          </div>
        </div>
        <div className="tl">
          <span style={{ fontSize: 20, color: "var(--grey)" }}>2022 to 2023</span>
          <div>
            <strong>Suti (Wings Lifestyle)</strong>
            <p className="p" style={{ marginTop: 4, maxWidth: "40em" }}>
              Worked on Amazon, Flipkart, and Meesho. Sales on those marketplaces grew 55%.
            </p>
          </div>
        </div>
        <div className="tl">
          <span style={{ fontSize: 20, color: "var(--grey)" }}>2024 to 2026</span>
          <div>
            <strong>Slective Treasure</strong>
            <p className="p" style={{ marginTop: 4, maxWidth: "40em" }}>
              Co-founded a women’s fashion store, and handled the parts of a business nobody warns
              you about.
            </p>
          </div>
        </div>
        <div className="tl">
          <span style={{ fontSize: 20, color: "var(--grey)" }}>2025</span>
          <div>
            <strong>Ricardo Elevators</strong>
            <p className="p" style={{ marginTop: 4, maxWidth: "40em" }}>
              Closed 15 B2B deals worth ₹15 million in orders.
            </p>
          </div>
        </div>
        <div className="tl">
          <span style={{ fontSize: 20, color: "var(--grey)" }}>Now</span>
          <div>
            <strong>DigitalyMarket</strong>
            <p className="p" style={{ marginTop: 4, maxWidth: "40em" }}>
              Runs the consultancy and stays the point of contact for every job.
            </p>
          </div>
        </div>
        <p className="tag" style={{ paddingTop: 14, borderTop: "2px solid var(--ink)" }}>
          These are results from past jobs. Those companies were employers, not DigitalyMarket
          clients. Past results don’t guarantee future ones.
        </p>
      </Section>
      <section style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="w sec side">
          <h2 className="h2" style={{ color: "#fff" }}>
            What he’ll probably ask you
          </h2>
          <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
            <li
              className="hand"
              style={{
                margin: 0,
                color: "#fff",
                fontSize: "clamp(23px,2.2vw,29px)",
                padding: "14px 0",
                borderTop: "1.5px solid #5563b8",
              }}
            >
              What do you sell, and who buys it most?
            </li>
            <li
              className="hand"
              style={{
                margin: 0,
                color: "#fff",
                fontSize: "clamp(23px,2.2vw,29px)",
                padding: "14px 0",
                borderTop: "1.5px solid #5563b8",
              }}
            >
              What does a good customer earn you?
            </li>
            <li
              className="hand"
              style={{
                margin: 0,
                color: "#fff",
                fontSize: "clamp(23px,2.2vw,29px)",
                padding: "14px 0",
                borderTop: "1.5px solid #5563b8",
              }}
            >
              Where do people get stuck?
            </li>
            <li
              className="hand"
              style={{
                margin: 0,
                color: "#fff",
                fontSize: "clamp(23px,2.2vw,29px)",
                padding: "14px 0",
                borderTop: "1.5px solid #5563b8",
              }}
            >
              What have you already tried?
            </li>
          </ol>
        </div>
      </section>
      <Section>
        <div className="two">
          <div>
            <h2 className="h2">Two sites, one person</h2>
            <p className="lead">
              DigitalyMarket is where you hire us. His own site covers his background, past roles,
              and personal notes.
            </p>
            <SiteLink className="lnk" href="/work/m-abubakar">
              How we built his site
            </SiteLink>
          </div>
          <Screenshot name="ma-long" alt="M. Abubakar’s personal website" />
        </div>
      </Section>
      <Faq title="About Abubakar" items={faqs.founder} />
      <CtaStrip
        title="Say hello"
        line="A short note is fine. You don’t need a brief."
        cta="Write a short note"
      />
    </>
  );
}
