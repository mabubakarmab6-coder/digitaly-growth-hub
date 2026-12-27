import type { CSSProperties } from "react";
import {
  CONTACT_EMAIL,
  CONTACT_PATH,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/components/site/constants";
import {
  Crumbs,
  DataTable,
  ExternalLink,
  Faq,
  InquiryButton,
  Photo,
  Rich,
  Section,
  SiteLink,
  Ticks,
  image,
} from "@/components/site/parts";
import { BlockPrintBorder, Kite, Skyline, UpperFloor } from "@/components/jaipur/JaipurArt";
import { WhatsAppButton, WhatsAppFloat } from "@/components/jaipur/WhatsApp";
import type { ImageName } from "@/data/images";
import { jaipur as page } from "@/data/jaipur";

const work: {
  name: string;
  photo: ImageName;
  alt: string;
  label: string;
  why: string;
  href: string;
  visit: string;
}[] = [
  {
    name: "Gems Gallery",
    photo: "gems",
    alt: "Gems Gallery homepage with a hand holding a rough stone",
    label: "Portfolio project, 2026",
    why: "Made for wholesale buyers looking for a gemstone manufacturer.",
    href: "/work/gemstone-gallery",
    visit: "https://lapidary-lab-suite.vercel.app/",
  },
  {
    name: "SehatCrunch",
    photo: "sehatcrunch",
    alt: "SehatCrunch demo store homepage",
    label: "Demo store, not a trading business",
    why: "Made for people buying snacks on their phone.",
    href: "/work/sehatcrunch",
    visit: "https://sehatcrunch-website.vercel.app/",
  },
  {
    name: "SensyTalk",
    photo: "sensytalk",
    alt: "SensyTalk redesign homepage",
    label: "Website redesign. Launch pending",
    why: "Made for business owners comparing WhatsApp messaging tools.",
    href: "/work/SensyTalk",
    visit: "https://sensytalk-redesign.vercel.app",
  },
];

function ShopStreet() {
  return (
    <div className="jp-scene">
      <UpperFloor />
      <div className="jp-ground">
        <div className="jp-shops">
          {page.shops.map((shop, index) => (
            <div key={shop.sign} style={{ "--n": index } as CSSProperties}>
              <p className="jp-sign">
                <span>{shop.sign}</span>
              </p>
              <div className="jp-door jp-arch">
                <div className="jp-inside jp-arch">
                  <img
                    {...image(shop.photo, true, "(max-width: 860px) 30vw, 14vw")}
                    alt={shop.alt}
                  />
                  <div className="jp-shutter" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="jp-steps" />
      </div>
      <p className="jp-caption">{page.heroCaption}</p>
    </div>
  );
}

export function JaipurPage() {
  return (
    <>
      <section className="jp-hero">
        <Kite name="one" />
        <Kite name="two" />
        <Kite name="three" />
        <div className="w top">
          <Crumbs trail={[]} current="Jaipur" />
          <div className="two">
            <div>
              <h1 className="ph1">{page.title}</h1>
              <p className="lead">{page.intro}</p>
              <div className="hero-cta actions">
                <WhatsAppButton yellow>{page.heroCta}</WhatsAppButton>
                <InquiryButton className="jp-line-btn">{page.heroFormCta}</InquiryButton>
              </div>
            </div>
            <ShopStreet />
          </div>
        </div>
      </section>
      <BlockPrintBorder />
      {page.offers.map((offer, index) => (
        <Section key={offer.id} id={offer.id} {...(index % 2 ? { tone: "mist" as const } : {})}>
          <div className={index % 2 ? "two rev" : "two"}>
            <div>
              <h2 className="h2">{offer.title}</h2>
              {offer.text.map((text) => (
                <p key={text} className="lead">
                  {text}
                </p>
              ))}
              <div className="after-h2">
                <Ticks items={offer.points} />
              </div>
              <div className="hero-cta">
                <InquiryButton service={offer.inquiryService}>{offer.cta}</InquiryButton>
              </div>
            </div>
            <div className="jp-frame jp-arch">
              <div className="jp-arch">
                <Photo name={offer.photo} alt={offer.alt} ratio="100 / 118" />
              </div>
            </div>
          </div>
        </Section>
      ))}
      <Section>
        <div className="intro">
          <h2 className="h2">{page.moreTitle}</h2>
          <p className="lead">{page.moreText}</p>
        </div>
        <div className="jp-more">
          {page.more.map((item) => (
            <article key={item.title}>
              <div className="jp-arch">
                <Photo name={item.photo} alt={item.alt} ratio="1 / 1" />
              </div>
              <h3 className="h3 wkn">{item.title}</h3>
              <p className="p">
                <Rich>{item.text}</Rich>
              </p>
            </article>
          ))}
        </div>
      </Section>
      <BlockPrintBorder />
      <Section tone="mist">
        <div className="intro">
          <h2 className="h2">{page.priceTitle}</h2>
          <p className="lead">{page.priceText}</p>
        </div>
        <div className="jp-bahi">
          <div>
            <p className="jp-bahi-title">{page.priceLabel}</p>
            <DataTable head={page.priceHead} rows={page.prices} stack />
          </div>
        </div>
        <div className="hero-cta">
          <InquiryButton>{page.priceCta}</InquiryButton>
        </div>
      </Section>
      <Section>
        <div className="intro">
          <h2 className="h2">{page.areasTitle}</h2>
          <p className="lead">{page.areasText}</p>
        </div>
        <ul className="jp-city">
          {page.areas.map((area) => (
            <li key={area.name}>
              <SiteLink href={area.href}>
                <h3 className="h3">{area.name}</h3>
                <p className="p jp-trade">{area.trade}</p>
                <p className="p">{area.start}</p>
              </SiteLink>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mist">
        <div className="intro">
          <h2 className="h2">{page.workTitle}</h2>
          <p className="lead">
            <Rich>{page.workText}</Rich>
          </p>
        </div>
        <div className="g3">
          {work.map((item) => (
            <article key={item.name} className="wk">
              <SiteLink className="roll vis" href={item.href} aria-label={`${item.name} project`}>
                <img {...image(item.photo)} alt={item.alt} />
              </SiteLink>
              <h3 className="h3 wkn">{item.name}</h3>
              <p className="p">{item.why}</p>
              <p className="tag">{item.label}</p>
              <p className="wkl">
                <ExternalLink className="lnk" href={item.visit}>
                  Open the website
                </ExternalLink>
              </p>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <div className="intro">
          <h2 className="h2">{page.compareTitle}</h2>
          <p className="lead">{page.compareText}</p>
        </div>
        <DataTable head={page.compareHead} rows={page.compare} stack />
      </Section>
      <Section tone="pale">
        <div className="side">
          <div className="jp-frame jp-arch">
            <div className="jp-arch">
              <Photo
                name="founder"
                alt="M. Abubakar, founder of DigitalyMarket in Jaipur, seated at a desk"
                ratio="100 / 118"
                position="50% 20%"
              />
            </div>
          </div>
          <div style={{ alignSelf: "center" }}>
            <h2 className="h2">{page.founderTitle}</h2>
            <p className="lead">
              <Rich>{page.founderText}</Rich>
            </p>
          </div>
        </div>
      </Section>
      <Faq title={page.faqTitle} items={page.faqs} />
      <section className="jp-end" id="call">
        <div className="w sec end">
          <div>
            <h2 className="h2">{page.endTitle}</h2>
            <p className="lead">{page.endText}</p>
          </div>
          <div className="jp-contact">
            <WhatsAppButton>{page.endCta}</WhatsAppButton>
            <a className="btn jp-line-btn" href={CONTACT_PHONE_HREF}>
              {page.endCallCta} {CONTACT_PHONE.replaceAll(" ", "\u00a0")}
            </a>
            <p className="p">
              Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or{" "}
              <a href={`${CONTACT_PATH}#form`} data-inquiry="">
                fill the enquiry form
              </a>
              .
            </p>
          </div>
        </div>
        <Skyline />
      </section>
      <WhatsAppFloat />
    </>
  );
}
