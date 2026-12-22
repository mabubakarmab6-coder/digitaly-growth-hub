import standing from "@/assets/founder-standing.webp.asset.json";
import portrait from "@/assets/founder-portrait.webp.asset.json";
import { blogPosts } from "@/data/blog";
import {
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
  FOUNDER_SITE_LABEL,
  FOUNDER_SITE_URL,
  agencyLinks,
  founderExperience,
  founderFaqs,
  founderSiteLinks,
} from "@/data/founder";
import { INQUIRY_PATH } from "@/components/site/constants";
import { DymCta, DymShell } from "./DymShell";
import "./dym-founder.css";

/** The latest articles by the founder, newest change first, from the shared article data. */
function latestFounderArticles(count: number) {
  return blogPosts
    .filter((post) => post.author === FOUNDER_NAME)
    .slice()
    .sort((a, b) =>
      (b.modifiedDate ?? b.publishDate).localeCompare(a.modifiedDate ?? a.publishDate),
    )
    .slice(0, count);
}

/**
 * The founder page bridges DigitalyMarket (the consultancy) and M. Abubakar's personal site.
 * Links to the personal site are marked with ↗ and stay in the same tab: both are the same organisation's domain.
 */
export function DymFounderPage() {
  const articles = latestFounderArticles(3);
  return (
    <DymShell>
      <section className="dm-page-hero">
        <div className="dm-container">
          <nav className="dm-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/about">About</a>
            <span>/</span>
            <span aria-current="page">Founder</span>
          </nav>
          <span className="dm-eyebrow">THE FOUNDER</span>
          <h1>Meet M. Abubakar, founder of DigitalyMarket.</h1>
          <p>
            DigitalyMarket is the consultancy. His personal site, {FOUNDER_SITE_LABEL}, is where he
            shares his own work, background and perspectives. This page connects the two.
          </p>
          <div className="dm-cta-row">
            <a href={INQUIRY_PATH} className="dm-btn dm-btn-primary">
              Start a conversation ↗
            </a>
            <a href={FOUNDER_SITE_URL} className="dm-btn dm-btn-outline">
              Visit his personal site ↗
            </a>
          </div>
        </div>
      </section>

      <section className="dm-block">
        <div className="dm-container dm-founder-detail">
          <div className="dm-founder-identity">
            <figure className="dm-founder-profile">
              <img
                src={standing.url}
                alt="M. Abubakar, founder of DigitalyMarket, standing in formal business attire"
                loading="eager"
              />
            </figure>
            <div className="dm-founder-identity-note">
              <strong>M. Abubakar</strong>
              <span>Founder · Digital Growth &amp; Business Strategy</span>
              <a className="dm-link" href={FOUNDER_SITE_URL}>
                Personal site: {FOUNDER_SITE_LABEL} ↗
              </a>
              <a
                className="dm-link"
                href={FOUNDER_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn profile ↗
              </a>
            </div>
          </div>
          <div className="dm-founder-story">
            <span className="dm-eyebrow">FOUNDER'S PERSPECTIVE</span>
            <h2>Understand the business before prescribing the channel.</h2>
            <p>
              Experience across e-commerce, online marketplaces, business development, client
              relationships and digital operations shapes a direct principle: diagnose the
              constraint before recommending <a href="/services/web-creation">a website</a>,{" "}
              <a href="/services/paid-marketing">an advertising campaign</a>,{" "}
              <a href="/services/seo">search visibility</a> or{" "}
              <a href="/services/GEO">AI answer-engine visibility</a> work.
            </p>
            <h3>Experience across the customer journey</h3>
            <p>
              From{" "}
              <a href="/services/ecommerce-marketplace-growth">
                marketplace catalog and commerce operations
              </a>{" "}
              to business acquisition, customer relationships and digital project delivery, the
              focus remains on how practical decisions affect the experience and commercial outcome.
              The details of that path, role by role, are on{" "}
              <a href={`${FOUNDER_SITE_URL}about/`}>his About page ↗</a>.
            </p>
            <h3>A strategy-led way of working</h3>
            <p>
              Understand objectives → inspect the situation → prioritize feasible improvements →
              execute agreed work → <a href="/services/analytics-cro">measure</a> and adapt. It is
              the same sequence behind <a href="/#method">how DigitalyMarket works</a>.
            </p>
            <h3>Founder involvement</h3>
            <p>
              Founder-level strategic thinking should complement a defined delivery scope, clear
              ownership and honest reporting.
            </p>
            <figure
              className="dm-detail-photo dm-founder-portrait"
              style={{ marginTop: 32, maxWidth: 410 }}
            >
              <img
                src={portrait.url}
                alt="Professional portrait of M. Abubakar, founder of DigitalyMarket"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="dm-block dm-soft" aria-labelledby="founder-bridge">
        <div className="dm-container">
          <div className="dm-section-head">
            <div>
              <span className="dm-eyebrow">TWO SITES, TWO JOBS</span>
              <h2 id="founder-bridge">The consultancy, and the person behind it.</h2>
            </div>
            <p>
              Come to DigitalyMarket to work with the team. Visit his site to read about him in his
              own words.
            </p>
          </div>
          <div className="dm-engagement-grid">
            <article className="dm-engagement dm-bridge-card">
              <span className="dm-eyebrow">THE CONSULTANCY</span>
              <h3>DigitalyMarket</h3>
              <p className="dm-bridge-domain">digitalymarket.com</p>
              <p>
                Where businesses work with us: what we do, who we help, project examples and how an
                engagement starts.
              </p>
              <ul className="dm-bridge-links">
                {agencyLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                    <span>{link.description}</span>
                  </li>
                ))}
              </ul>
              <a href={INQUIRY_PATH} className="dm-btn dm-btn-primary">
                Start a conversation ↗
              </a>
            </article>
            <article className="dm-engagement dm-bridge-card">
              <span className="dm-eyebrow">THE PERSON</span>
              <h3>M. Abubakar</h3>
              <p className="dm-bridge-domain">{FOUNDER_SITE_LABEL}</p>
              <p>
                M. Abubakar's personal site: his work history, results from earlier roles and his
                perspectives, in his own words.
              </p>
              <ul className="dm-bridge-links">
                {founderSiteLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label} ↗</a>
                    <span>{link.description}</span>
                  </li>
                ))}
              </ul>
              <a href={FOUNDER_SITE_URL} className="dm-btn dm-btn-outline">
                Visit his personal site ↗
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="dm-block" aria-labelledby="founder-experience">
        <div className="dm-container">
          <div className="dm-section-head">
            <div>
              <span className="dm-eyebrow">FROM EXPERIENCE TO SERVICE</span>
              <h2 id="founder-experience">Where his background shows up in our work.</h2>
            </div>
            <p>
              Each part of his commercial experience informs one area of DigitalyMarket most
              directly.
            </p>
          </div>
          <div className="dm-engagement-grid">
            {founderExperience.map((item) => (
              <a
                className="dm-bullet-card dm-experience-card"
                href={item.link.href}
                key={item.title}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="dm-link">{item.link.label} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="dm-block dm-soft" aria-labelledby="founder-articles">
          <div className="dm-container">
            <div className="dm-section-head">
              <div>
                <span className="dm-eyebrow">WRITTEN BY M. ABUBAKAR</span>
                <h2 id="founder-articles">Latest from Insights.</h2>
              </div>
              <a className="dm-link" href="/insights">
                All articles ↗
              </a>
            </div>
            <div className="dm-insight-grid">
              {articles.map((post) => (
                <a className="dm-article" href={`/insights/${post.slug}`} key={post.slug}>
                  <div className="dm-article-body">
                    {post.category && <span className="dm-tag">{post.category}</span>}
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="dm-link">Read the article ↗</span>
                  </div>
                </a>
              ))}
            </div>
            <p className="dm-founder-more">
              Shorter personal notes are on{" "}
              <a href={`${FOUNDER_SITE_URL}perspectives/`}>his Perspectives page ↗</a>.
            </p>
          </div>
        </section>
      )}

      <section className="dm-block" aria-labelledby="founder-questions">
        <div className="dm-container dm-content-split">
          <div>
            <span className="dm-eyebrow">QUESTIONS</span>
            <h2 id="founder-questions">About the founder and his site.</h2>
          </div>
          <div className="dm-founder-faq">
            {founderFaqs.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
            <div className="dm-cta-row">
              <a href={INQUIRY_PATH} className="dm-btn dm-btn-primary">
                Start a conversation ↗
              </a>
              <a href="/about" className="dm-btn dm-btn-outline">
                About DigitalyMarket
              </a>
            </div>
          </div>
        </div>
      </section>

      <DymCta />
    </DymShell>
  );
}
