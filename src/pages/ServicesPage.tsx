import {
  CtaStrip,
  DataTable,
  Faq,
  Hand,
  Photo,
  Section,
  SiteLink,
  Steps,
  image,
} from "@/components/site/parts";
import { faqs } from "@/data/faqs";

export function ServicesPage() {
  return (
    <>
      <Section tone="mist" top>
        <div className="two">
          <div>
            <h1 className="ph1">Six services. You may only need one.</h1>
            <p className="lead">
              Find the line that sounds like your week. Each page shows what we’d check, what you’d
              get, and what we can’t promise.
            </p>
          </div>
          <Photo
            name="faq"
            alt="A person writing notes on paper with a fountain pen"
            ratio="16 / 10"
          />
        </div>
      </Section>
      <Section>
        <h2 className="h2" style={{ marginBottom: "clamp(26px,3.2vw,44px)" }}>
          Start from the problem
        </h2>
        <div>
          <SiteLink className="rowl" href="/services/web-creation">
            <img
              {...image("svc-web")}
              className="vis"
              alt="Hands typing on a laptop at a white desk"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                Visitors arrive, look around, and leave without getting in touch.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                Websites
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                New sites, landing pages, stores, and redesigns
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
          <SiteLink className="rowl" href="/services/ecommerce-marketplace-growth">
            <img
              {...image("svc-shop")}
              className="vis"
              alt="Red and green polished gemstones sorted into white bowls"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                Your products are good, but the listings don’t show it yet.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                E-commerce and marketplaces
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                Listings, photos, search terms, and account reviews
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
          <SiteLink className="rowl" href="/services/paid-marketing">
            <img
              {...image("svc-billboards")}
              className="vis"
              alt="Crowds and bright billboards in Times Square, New York"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                You’re paying for clicks, and it’s hard to tell which ones became customers.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                Paid marketing
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                Google Ads and Meta Ads, from setup to reporting
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
          <SiteLink className="rowl" href="/services/seo">
            <img
              {...image("svc-open")}
              className="vis"
              alt="An open sign hanging on a shop door"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                People search for what you sell and find someone else first.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                Search (SEO)
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                Page structure, content, technical fixes, and local search
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
          <SiteLink className="rowl" href="/services/GEO">
            <img
              {...image("svc-geo")}
              className="vis"
              alt="Hands holding a phone and typing a question"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                AI answers get your business wrong, or leave it out.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                AI search (GEO)
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                Clear facts, sourced content, and regular checks
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
          <SiteLink className="rowl" href="/services/analytics-cro">
            <img
              {...image("svc-track")}
              className="vis"
              alt="Papers, a pen, and a calculator on a white table"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: "4/3",
                objectFit: "cover",
                borderRadius: 4,
              }}
            />
            <span>
              <span className="h3" style={{ display: "block" }}>
                Each report tells a different story, so every decision feels like a guess.
              </span>
            </span>
            <span>
              <strong style={{ fontSize: 20, fontWeight: 650, color: "var(--ink)" }}>
                Tracking and conversion
              </strong>
              <span className="p hide" style={{ display: "block" }}>
                Analytics setup, funnel reviews, and testing
              </span>
            </span>
            <span className="go">See how it works</span>
          </SiteLink>
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="h2" style={{ marginBottom: "clamp(26px,3.2vw,44px)" }}>
          What happens after you write to us
        </h2>
        <Steps
          items={[
            {
              title: "We read it",
              text: "We may ask a question or two about the business and what you’ve tried.",
            },
            {
              title: "We look",
              text: "We go through the site, store, or account you want help with.",
            },
            {
              title: "You get a plan",
              text: "It covers the steps, the price, and an estimated timeline, all in writing.",
            },
            {
              title: "You decide",
              text: "Nothing starts until you say yes. If one fix is enough, we’ll say so.",
            },
          ]}
        />
      </Section>
      <Section>
        <div className="side">
          <div>
            <h2 className="h2">Which one comes first?</h2>
            <p className="lead">
              When more than one thing is wrong, the order usually matters more than the budget.
            </p>
          </div>
          <DataTable
            head={["If this is true", "Start here", "Because"]}
            rows={[
              [
                "You can’t trust your numbers",
                "[Tracking](/services/analytics-cro)",
                <Hand>Every other decision depends on them.</Hand>,
              ],
              [
                "People visit but don’t act",
                "[Website](/services/web-creation)",
                <Hand>More visitors won’t fix the page.</Hand>,
              ],
              [
                "The page works, but it’s quiet",
                "[Paid marketing](/services/paid-marketing)",
                <Hand>Ads can bring visitors soonest.</Hand>,
              ],
              [
                "You want steady visitors over time",
                "[SEO](/services/seo) and [GEO](/services/GEO)",
                <Hand>It’s slower, but you don’t pay per click.</Hand>,
              ],
            ]}
            stack
          />
        </div>
      </Section>
      <Faq title="Before you choose" items={faqs.services} />
      <CtaStrip
        title="Still not sure which one it is?"
        line="Describe the problem the way you’d tell a friend. We’ll suggest where to start."
      />
    </>
  );
}
