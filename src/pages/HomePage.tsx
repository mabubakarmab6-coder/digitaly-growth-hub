import {
  CopyEmailButton,
  FaqList,
  InquiryButton,
  Photo,
  Screenshot,
  Section,
  SiteLink,
  image,
} from "@/components/site/parts";
import { faqs } from "@/data/faqs";
import { JobCard, ServicePicker, ThreeCopies, useJobCard } from "./HomeInteractive";

function Work() {
  return (
    <section id="work">
      <div className="w sec">
        <h2 className="h2">Five websites we’ve built</h2>
        <div style={{ marginTop: "clamp(26px,3.2vw,44px)" }}>
          <article className="lead2 ">
            <SiteLink className="roll vis" href="/work/digitalymarket" aria-label="DigitalyMarket">
              <img {...image("dym-long")} alt="The new DigitalyMarket homepage" />
            </SiteLink>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: "clamp(38px,4.2vw,58px)",
                  lineHeight: 0.96,
                  fontWeight: 750,
                  fontStretch: "82%",
                  letterSpacing: "-.015em",
                  color: "var(--ink)",
                }}
              >
                DigitalyMarket
              </h3>
              <p className="lead">
                The site you’re on. It asks one question first, then shows the work, the people, and
                the process behind the answer.
              </p>
              <p className="tag">Our own website, 2026</p>
              <p className="tag hint">Hover over the screen to scroll through the page.</p>
            </div>
          </article>
          <article className="lead2 flip">
            <SiteLink className="roll vis" href="/work/m-abubakar" aria-label="M. Abubakar">
              <img {...image("ma-long")} alt="The personal website of M. Abubakar" />
            </SiteLink>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: "clamp(38px,4.2vw,58px)",
                  lineHeight: 0.96,
                  fontWeight: 750,
                  fontStretch: "82%",
                  letterSpacing: "-.015em",
                  color: "var(--ink)",
                }}
              >
                M. Abubakar
              </h3>
              <p className="lead">
                Our founder’s own site. It puts past roles, results, and a short problem checklist
                in one place, so you can judge the fit for yourself.
              </p>
              <p className="tag">Founder’s website, 2026</p>
              <p className="tag hint">Hover over the screen to scroll through the page.</p>
            </div>
          </article>
        </div>
        <div className="g3" style={{ marginTop: 56 }}>
          <article>
            <SiteLink
              href="/work/gemstone-gallery"
              style={{ display: "block", color: "var(--deep)", textDecoration: "none" }}
            >
              <Screenshot
                name="gems"
                alt="Gems Gallery homepage with the headline Gemstone Manufacturing Built Around Consistency"
              />
              <h3 className="h3" style={{ marginTop: 18 }}>
                Gems Gallery
              </h3>
              <p className="p">
                A site for a gemstone manufacturer that sells to trade buyers. It answers capacity,
                minimum order, and turnaround first.
              </p>
              <p className="tag">Portfolio project, 2026</p>
            </SiteLink>
          </article>
          <article>
            <SiteLink
              href="/work/SensyTalk"
              style={{ display: "block", color: "var(--deep)", textDecoration: "none" }}
            >
              <Screenshot name="sensytalk" alt="SensyTalk redesign homepage" />
              <h3 className="h3" style={{ marginTop: 18 }}>
                SensyTalk
              </h3>
              <p className="p">
                A clearer message, a phone menu that works, and a simpler path from first visit to
                first inquiry.
              </p>
              <p className="tag">Website redesign, 2026. Launch pending</p>
            </SiteLink>
          </article>
          <article>
            <SiteLink
              href="/work/sehatcrunch"
              style={{ display: "block", color: "var(--deep)", textDecoration: "none" }}
            >
              <Screenshot
                name="sehatcrunch"
                alt="SehatCrunch demo store homepage with a pouch of Aloo Bhujia beside a full bowl"
              />
              <h3 className="h3" style={{ marginTop: 18 }}>
                SehatCrunch
              </h3>
              <p className="p">
                A snack store that takes shoppers from the shelf to the cart, with every product
                photo in one style.
              </p>
              <p className="tag">Demo store, not a trading business</p>
            </SiteLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section id="about" className="about">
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
      </div>{" "}
      <div style={{ padding: "clamp(44px,5.5vw,84px) clamp(18px,5vw,64px)", maxWidth: 960 }}>
        <h2 className="h2">You’ll work with Abubakar</h2>
        <p className="lead" style={{ marginBottom: 26 }}>
          Before starting DigitalyMarket, M. Abubakar ran marketplace accounts, closed B2B orders,
          and co‑founded a store. So the advice comes from selling, not just marketing.
        </p>
        <div className="res">
          <strong>+55%</strong>
          <span style={{ fontSize: 18, lineHeight: 1.35 }}>
            sales on Amazon, Flipkart, and Meesho
            <br />
            <span className="tag">Suti (Wings Lifestyle), 2022 to 2023</span>
          </span>
        </div>
        <div className="res">
          <strong>+40%</strong>
          <span style={{ fontSize: 18, lineHeight: 1.35 }}>
            sales on Etsy
            <br />
            <span className="tag">TD Gems N Craft, 2020 to 2022</span>
          </span>
        </div>
        <div className="res">
          <strong>₹15 million</strong>
          <span style={{ fontSize: 18, lineHeight: 1.35 }}>
            in B2B orders from 15 deals
            <br />
            <span className="tag">Ricardo Elevators, 2025</span>
          </span>
        </div>
        <div className="res">
          <strong>Co-founder</strong>
          <span style={{ fontSize: 18, lineHeight: 1.35 }}>
            of a women’s fashion store
            <br />
            <span className="tag">Slective Treasure, 2024 to 2026</span>
          </span>
        </div>
        <p className="tag" style={{ margin: 0, paddingTop: 14, borderTop: "2px solid var(--ink)" }}>
          These are results from past jobs. Those companies were employers, not DigitalyMarket
          clients. Past results don’t guarantee future ones.
        </p>
      </div>
    </section>
  );
}

function WhoWeHelp() {
  return (
    <section id="who">
      <div className="w sec">
        <h2 className="h2">Who we help</h2>
        <div className="g4" style={{ marginTop: "clamp(26px,3.2vw,44px)" }}>
          <SiteLink href="/industries/manufacturing-b2b" className="who">
            <h3 className="h3">Manufacturers and B2B</h3>
            <span className="p" style={{ display: "block" }}>
              Buyers check you out online before they reach out. Show capacity, process, and proof.
            </span>
          </SiteLink>
          <SiteLink href="/industries/ecommerce" className="who">
            <h3 className="h3">Online sellers</h3>
            <span className="p" style={{ display: "block" }}>
              One clear catalog for your store and every marketplace you sell on.
            </span>
          </SiteLink>
          <SiteLink href="/industries/local-business" className="who">
            <h3 className="h3">Local businesses</h3>
            <span className="p" style={{ display: "block" }}>
              Be easy to find nearby, easy to trust, and easy to contact.
            </span>
          </SiteLink>
          <SiteLink href="/industries/professional-services" className="who">
            <h3 className="h3">Professional services</h3>
            <span className="p" style={{ display: "block" }}>
              Turn what you know into something a client can judge before meeting you.
            </span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

function Guides() {
  return (
    <section id="insights">
      <div className="w" style={{ paddingBottom: "clamp(52px,5.2vw,72px)" }}>
        <h2 className="h2">Read before you spend</h2>
        <div className="ins" style={{ marginTop: "clamp(26px,3.2vw,44px)" }}>
          <SiteLink className="il" href="/insights/what-is-digital-marketing">
            <Photo
              name="ins-market"
              alt="Two shoppers comparing gourds at a farmers market"
              ratio="2 / 1"
            />
            <h3 className="h3" style={{ marginTop: 16 }}>
              What Is Digital Marketing? Meaning and How It Works
            </h3>
            <span className="p">Start here if the terms all sound the same.</span>
          </SiteLink>
          <div className="ir">
            <SiteLink href="/insights/what-is-generative-engine-optimization">
              <h3 className="h3">What Is Generative Engine Optimization (GEO)?</h3>
              <span className="p">How AI tools pick what they say about a business.</span>
            </SiteLink>
            <SiteLink href="/insights/how-does-digital-marketing-work">
              <h3 className="h3">How Does Digital Marketing Work? A Step-by-Step Guide</h3>
              <span className="p">What happens between a first click and a first sale.</span>
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ background: "var(--note)" }}>
      <div className="w sec hero">
        <div>
          <h2 className="h1" style={{ fontSize: "clamp(46px,6vw,84px)" }}>
            Write down the problem. We’ll read it.
          </h2>
          <p className="lead">Fill in one short form. A few plain sentences are plenty.</p>
          <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
            <InquiryButton>Tell us what’s wrong</InquiryButton>
            <CopyEmailButton />
          </div>
        </div>{" "}
        <div className="vis mail">
          <div style={{ background: "var(--ink)", color: "#fff", fontWeight: 600 }}>
            What a good first note looks like
          </div>
          <div>
            <span style={{ color: "var(--grey)" }}>Business</span>
            {"\u00a0"} Harbor Street Bakery
          </div>
          <div>
            <span style={{ color: "var(--grey)" }}>Help with</span>
            {"\u00a0"} Websites
          </div>
          <p
            className="hand"
            style={{ margin: 0, padding: "20px 22px 26px", fontSize: 22, lineHeight: 1.6 }}
          >
            We bake for cafés in town.
            <br />
            People visit the site but don’t order.
            <br />
            So far we’ve tried a new menu page.
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const job = useJobCard();
  return (
    <>
      <section className="tone-ink hero-section">
        <div className="hbg vis">
          <img
            {...image("hero-market", true, "(max-width: 860px) 75vw, 55vw")}
            alt="Shoppers and a seller at a busy outdoor market"
          />
        </div>
        <div className="w hero">
          <div>
            <h1 className="h1 hh">What’s not working in your business?</h1>
            <p className="hp">
              You don’t have to know which service you need. Tell us what’s going wrong, and we’ll
              help you work out what to fix first, from your website and store to ads and search.
            </p>
            <div className="hero-links">
              <SiteLink href="/work" className="lnk">
                See five sites we’ve built
              </SiteLink>
              <SiteLink href="/founder" className="lnk">
                Meet who you’ll work with
              </SiteLink>
            </div>
          </div>
          <JobCard job={job} />
        </div>
      </section>
      <Work />
      <Section tone="mist" id="services">
        <h2 className="h2" style={{ maxWidth: "13em" }}>
          Six ways we can help, and when you’d need each one
        </h2>
        <p className="lead" style={{ maxWidth: "44em" }}>
          DigitalyMarket, also written Digitaly Market, is a digital marketing consultancy based in
          Jaipur, India. We work with businesses anywhere on websites, online stores, ads, search,
          and tracking.
        </p>
        <ServicePicker />
      </Section>
      <Founder />
      <ThreeCopies job={job} />
      <WhoWeHelp />
      <Guides />
      <section id="faq" className="tone-mist">
        <div className="w sec faq">
          <div>
            <h2 className="h2">Good questions to ask first</h2>
            <p className="lead">Can’t see yours? Ask us, and we’ll answer it.</p>
          </div>
          <FaqList items={faqs.home} />
        </div>
      </section>
      <Contact />
    </>
  );
}
