import { CtaStrip, ExternalLink, Section, SiteLink, image } from "@/components/site/parts";

export function WorkPage() {
  return (
    <>
      <Section top>
        <div className="side wide" style={{ alignItems: "end" }}>
          <h1 className="ph1">Look at the work before you write to us</h1>
          <p className="lead" style={{ margin: 0 }}>
            Five websites, five kinds of visitor. We started each one with the first thing that
            visitor wants to know.
          </p>
        </div>{" "}
        <div className="g2 mt wkh">
          <article className="wk">
            <SiteLink
              className="roll vis"
              href="/work/digitalymarket"
              aria-label="DigitalyMarket project"
            >
              <img {...image("dym-long", true)} alt="The new DigitalyMarket homepage" />
            </SiteLink>
            <h2 className="h3 wkn">DigitalyMarket</h2>
            <p className="p">For owners who know something’s wrong, but not what.</p>
            <p className="tag">Our own website, 2026</p>
            <p className="wkq">
              <span>Their first question</span>Do you understand my problem?
            </p>
            <p className="wkl">
              <SiteLink className="lnk" href="/work/digitalymarket">
                See what we decided
              </SiteLink>
            </p>
          </article>
          <article className="wk">
            <SiteLink className="roll vis" href="/work/m-abubakar" aria-label="M. Abubakar project">
              <img {...image("ma-long")} alt="The personal website of M. Abubakar" />
            </SiteLink>
            <h2 className="h3 wkn">M. Abubakar</h2>
            <p className="p">For people deciding whether to work with our founder.</p>
            <p className="tag">Founder’s website, live</p>
            <p className="wkq">
              <span>Their first question</span>What has he actually done?
            </p>
            <p className="wkl">
              <SiteLink className="lnk" href="/work/m-abubakar">
                See what we decided
              </SiteLink>
              <ExternalLink className="lnk" href="https://mabubakar.digitalymarket.com/">
                Visit the site
              </ExternalLink>
            </p>
          </article>
        </div>{" "}
        <div className="g3" style={{ marginTop: 56 }}>
          <article className="wk">
            <SiteLink
              className="roll vis"
              href="/work/gemstone-gallery"
              aria-label="Gems Gallery project"
            >
              <img
                {...image("gems")}
                alt="Gems Gallery homepage with a hand holding a rough stone"
              />
            </SiteLink>
            <h2 className="h3 wkn">Gems Gallery</h2>
            <p className="p">For trade buyers looking for a manufacturer.</p>
            <p className="tag">Portfolio project, 2026</p>
            <p className="wkq">
              <span>Their first question</span>Can they make what I need?
            </p>
            <p className="wkl">
              <SiteLink className="lnk" href="/work/gemstone-gallery">
                See what we decided
              </SiteLink>
              <ExternalLink className="lnk" href="https://lapidary-lab-suite.vercel.app/">
                Visit the site
              </ExternalLink>
            </p>
          </article>
          <article className="wk">
            <SiteLink className="roll vis" href="/work/SensyTalk" aria-label="SensyTalk project">
              <img {...image("sensytalk")} alt="SensyTalk redesign homepage" />
            </SiteLink>
            <h2 className="h3 wkn">SensyTalk</h2>
            <p className="p">For business owners comparing messaging tools.</p>
            <p className="tag">Website redesign. Launch pending</p>
            <p className="wkq">
              <span>Their first question</span>What does it do for me?
            </p>
            <p className="wkl">
              <SiteLink className="lnk" href="/work/SensyTalk">
                See what we decided
              </SiteLink>
              <ExternalLink className="lnk" href="https://sensytalk-redesign.vercel.app">
                Try the preview
              </ExternalLink>
            </p>
          </article>
          <article className="wk">
            <SiteLink
              className="roll vis"
              href="/work/sehatcrunch"
              aria-label="SehatCrunch project"
            >
              <img {...image("sehatcrunch")} alt="SehatCrunch demo store homepage" />
            </SiteLink>
            <h2 className="h3 wkn">SehatCrunch</h2>
            <p className="p">For shoppers choosing a snack on their phones.</p>
            <p className="tag">Demo store, not a trading business</p>
            <p className="wkq">
              <span>Their first question</span>How do I buy it?
            </p>
            <p className="wkl">
              <SiteLink className="lnk" href="/work/sehatcrunch">
                See what we decided
              </SiteLink>
              <ExternalLink className="lnk" href="https://sehatcrunch-website.vercel.app/">
                Browse the demo
              </ExternalLink>
            </p>
          </article>
        </div>
      </Section>
      <Section tone="mist">
        <div className="side">
          <h2 className="h2">What you’ll find on each project page</h2>
          <dl className="facts">
            <div>
              <dt>The choices</dt>
              <dd>Three decisions, marked on the page itself, with the reason for each.</dd>
            </div>
            <div>
              <dt>Our part</dt>
              <dd>What we did, who it’s for, and whether it’s live, in preview, or a demo.</dd>
            </div>
            <div>
              <dt>What we don’t know</dt>
              <dd>Most of these are new. Where there are no results to show yet, we say so.</dd>
            </div>
          </dl>
        </div>
      </Section>
      <CtaStrip
        title="Have a site that isn’t pulling its weight?"
        line="Send us the address. We’ll tell you the first thing we’d change."
        cta="Send us your website"
      />
    </>
  );
}
