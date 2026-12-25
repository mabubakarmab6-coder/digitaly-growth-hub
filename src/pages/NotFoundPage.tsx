import { ArrowButton, Section, SiteLink } from "@/components/site/parts";

export function NotFoundPage() {
  return (
    <>
      {/* React moves these two into the page head. */}
      <title>Page not found | DigitalyMarket</title>
      <meta name="robots" content="noindex, follow" />
      <Section tone="ink" top>
        <div className="two" style={{ minHeight: 460 }}>
          <div>
            <h1 className="ph1" style={{ color: "#fff" }}>
              This page isn’t here
            </h1>
            <p className="lead">
              The link may be old, or the address may have a typo. Your problem might still be on
              the list.
            </p>
            <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
              <ArrowButton href="/" yellow>
                Take me to the homepage
              </ArrowButton>
              <a
                className="lnk"
                style={{ color: "#fff" }}
                href="mailto:mohammad@digitalymarket.com?subject=A%20broken%20link%20on%20your%20site"
              >
                Tell us about the broken link
              </a>
            </div>
          </div>{" "}
          <div className="paper vis" style={{ transform: "rotate(1.5deg)", paddingBottom: 92 }}>
            <div className="phead">
              <span>Job card</span>
              <span>Error 404</span>
            </div>
            <div className="fld">
              <span className="lab">The problem, in your words</span>
              <span className="hand">
                <span className="ink">I followed a link and ended up here.</span>
              </span>
            </div>
            <div className="fld">
              <span className="lab">Fix first</span>
              <span className="hand">
                <span className="ink">
                  Try{" "}
                  <SiteLink href="/work" style={{ color: "inherit" }}>
                    Work
                  </SiteLink>
                  ,{" "}
                  <SiteLink href="/services" style={{ color: "inherit" }}>
                    Services
                  </SiteLink>
                  , or{" "}
                  <SiteLink href="/insights" style={{ color: "inherit" }}>
                    Insights
                  </SiteLink>
                  .
                </span>
              </span>
            </div>
            <span className="stamp">Page missing</span>
          </div>
        </div>
      </Section>
    </>
  );
}
