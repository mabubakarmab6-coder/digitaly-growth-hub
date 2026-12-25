import { Link } from "@tanstack/react-router";
import {
  Fragment,
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import { image, type ImageName } from "@/data/images";
import { parseRichText, type FaqItem } from "@/lib/rich-text";
import { CONTACT_EMAIL, CONTACT_PATH } from "./constants";

export { image };

/* ---------- links and buttons ---------- */

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target"> & {
  href: string;
};

/** A link to another page of this site. Accepts "/path" and "/path#section". */
export function SiteLink({ href, ...props }: AnchorProps) {
  const [path, hash] = href.split("#");
  return (
    <Link
      to={path || "/"}
      {...(hash ? { hash } : {})}
      activeOptions={{ exact: true, includeHash: true }}
      {...props}
    />
  );
}

export function ExternalLink(props: AnchorProps) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function Envelope() {
  return (
    <svg
      className="env"
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path className="flap" d="M3 11L14 19L25 11" />
      <g className="let">
        <rect x="7" y="11" width="14" height="12" fill="#fff" />
        <path d="M10 15H18M10 18.5H15" />
      </g>
      <path className="env-f" d="M3 11L14 19L25 11V25H3Z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      className="arr"
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path d="M2 11H19M12 4L19 11L12 18" />
    </svg>
  );
}

function ArrowOut() {
  return (
    <svg
      className="arr out"
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path d="M3 17L16 4M6 4H16V14" />
    </svg>
  );
}

interface ButtonProps {
  children: ReactNode;
  yellow?: boolean;
  className?: string;
  style?: CSSProperties;
}

function buttonClass(yellow?: boolean, className?: string) {
  return ["btn", yellow && "yb", className].filter(Boolean).join(" ");
}

export interface InquiryFill {
  /** Text placed at the start of the visitor's message. */
  message?: string;
  /** One of SERVICE_OPTIONS in src/lib/inquiry/config.ts. */
  service?: string;
  company?: string;
}

/**
 * Opens the inquiry form (see InquiryProvider). Without scripts it is a plain
 * link to the form on the Contact page.
 */
export function InquiryButton({
  children,
  yellow,
  className,
  style,
  message,
  service,
  fill,
  arrow = false,
  onClick,
}: ButtonProps & {
  message?: string;
  service?: string;
  fill?: InquiryFill;
  arrow?: boolean;
  onClick?: () => void;
}) {
  const text = fill?.message ?? message;
  return (
    <a
      className={buttonClass(yellow, className)}
      href={`${CONTACT_PATH}#form`}
      style={style}
      onClick={onClick}
      data-inquiry=""
      data-inquiry-service={fill?.service || service || undefined}
      data-inquiry-message={text}
      data-inquiry-company={fill?.company || undefined}
    >
      <span>{children}</span>
      {arrow ? <Arrow /> : <Envelope />}
    </a>
  );
}

export function ArrowButton({
  href,
  children,
  yellow,
  className,
  style,
}: ButtonProps & { href: string }) {
  return (
    <SiteLink className={buttonClass(yellow, className)} href={href} style={style}>
      <span>{children}</span>
      <Arrow />
    </SiteLink>
  );
}

export function ExternalButton({
  href,
  children,
  yellow,
  className,
  style,
}: ButtonProps & { href: string }) {
  return (
    <ExternalLink className={buttonClass(yellow, className)} href={href} style={style}>
      <span>{children}</span>
      <ArrowOut />
    </ExternalLink>
  );
}

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="lnk"
      aria-live="polite"
      onClick={() => {
        navigator.clipboard?.writeText(CONTACT_EMAIL).then(
          () => setCopied(true),
          () => undefined,
        );
      }}
    >
      {copied ? "Copied. Paste it anywhere" : "Copy our email address"}
    </button>
  );
}

/* ---------- text ---------- */

/** Text with **bold** and [links](/path). */
export function Rich({ children }: { children: string }) {
  return (
    <>
      {parseRichText(children).map((part, index) => {
        if (part.type === "bold") return <strong key={index}>{part.text}</strong>;
        if (part.type === "text") return <Fragment key={index}>{part.text}</Fragment>;
        if (part.href === "#cookie-settings")
          return (
            <button key={index} type="button" className="ck ck-in" data-cookie-settings="">
              {part.text}
            </button>
          );
        if (part.href.startsWith("http"))
          return (
            <ExternalLink key={index} href={part.href}>
              {part.text}
            </ExternalLink>
          );
        if (part.href.startsWith("/"))
          return (
            <SiteLink key={index} href={part.href}>
              {part.bold ? <strong>{part.text}</strong> : part.text}
            </SiteLink>
          );
        return (
          <a key={index} href={part.href}>
            {part.text}
          </a>
        );
      })}
    </>
  );
}

export function Hand({ children }: { children: ReactNode }) {
  return <span className="hand">{children}</span>;
}

/* ---------- pictures ---------- */

export function Photo({
  name,
  alt,
  ratio = "3 / 2",
  position = "50% 50%",
  priority = false,
}: {
  name: ImageName;
  alt: string;
  ratio?: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <img
      {...image(name, priority)}
      className="vis photo"
      alt={alt}
      style={{ aspectRatio: ratio, objectPosition: position }}
    />
  );
}

export function Screenshot({
  name,
  alt,
  ratio = "16 / 9",
}: {
  name: ImageName;
  alt: string;
  ratio?: string;
}) {
  return (
    <img
      {...image(name)}
      className="vis photo screenshot"
      alt={alt}
      style={{ aspectRatio: ratio }}
    />
  );
}

/* ---------- page building blocks ---------- */

type Tone = "mist" | "pale" | "note" | "ink";

export function Section({
  tone,
  top = false,
  id,
  children,
}: {
  tone?: Tone;
  /** The first section of a page, with the page heading. */
  top?: boolean;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={tone ? `tone-${tone}` : undefined}>
      <div className={top ? "w top" : "w sec"}>{children}</div>
    </section>
  );
}

export interface Crumb {
  label: string;
  href: string;
}

export function Crumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {[{ label: "Home", href: "/" }, ...trail].map((crumb) => (
        <Fragment key={crumb.href}>
          <SiteLink href={crumb.href}>{crumb.label}</SiteLink>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="tick">
      {items.map((item) => (
        <li key={item}>
          <TickBox ticked />
          <span>
            <Rich>{item}</Rich>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TickBox({ ticked }: { ticked: boolean }) {
  return (
    <svg className="box" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
      <rect x="2" y="3" width="19" height="19" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
      <path
        d="M5 12 L10.5 18.5 L24 -1"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={ticked ? 1 : 0}
      />
    </svg>
  );
}

export interface TitledText {
  title: string;
  text: string;
}

export function Steps({ items }: { items: TitledText[] }) {
  return (
    <ol className="steps">
      {items.map((item) => (
        <li key={item.title}>
          <div>
            <h3 className="h3">{item.title}</h3>
            <p className="p">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PlusMinus() {
  return (
    <svg className="pm" aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
      <path d="M3 11H19" stroke="var(--ink)" strokeWidth="3" />
      <path className="v" d="M11 3V19" stroke="var(--ink)" strokeWidth="3" />
    </svg>
  );
}

export function FaqList({ items, firstOpen = true }: { items: FaqItem[]; firstOpen?: boolean }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.question} open={firstOpen && index === 0}>
          <summary>
            {item.question}
            <PlusMinus />
          </summary>
          <p className="p">
            <Rich>{item.answer}</Rich>
          </p>
        </details>
      ))}
    </div>
  );
}

export function Faq({
  title = "Good questions to ask first",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  return (
    <section id="faq" className="tone-mist">
      <div className="w sec faq">
        <h2 className="h2">{title}</h2>
        <FaqList items={items} />
      </div>
    </section>
  );
}

export function Paper({
  left,
  right,
  children,
}: {
  left: string;
  right: string;
  children: ReactNode;
}) {
  return (
    <div className="paper vis">
      <div className="phead">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {children}
    </div>
  );
}

export function DataTable({
  head,
  rows,
  numeric = [],
  stack = false,
}: {
  head: string[];
  rows: ReactNode[][];
  /** Columns that hold numbers. */
  numeric?: number[];
  /** Show each row as a small card on phones. */
  stack?: boolean;
}) {
  const align = (column: number) => (numeric.includes(column) ? "n" : undefined);
  return (
    <div className="tb">
      <table className={stack ? "wtab" : undefined}>
        <thead>
          <tr>
            {head.map((label, column) => (
              <th key={label} scope="col" className={align(column)}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) => (
                <td key={column} className={align(column)} data-l={head[column]}>
                  <span>{typeof cell === "string" ? <Rich>{cell}</Rich> : cell}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface LinkCard extends TitledText {
  href: string;
}

const cardPhotos: Record<string, { name: ImageName; alt: string; position?: string }> = {
  "/services/web-creation": { name: "svc-web", alt: "Hands typing on a laptop at a white desk" },
  "/services/ecommerce-marketplace-growth": {
    name: "svc-shop",
    alt: "Red and green polished gemstones sorted into white bowls",
  },
  "/services/paid-marketing": {
    name: "svc-billboards",
    alt: "Crowds and bright billboards in Times Square, New York",
  },
  "/services/seo": { name: "svc-open", alt: "An open sign hanging on a shop door" },
  "/services/GEO": { name: "svc-geo", alt: "Hands holding a phone and typing a question" },
  "/services/analytics-cro": {
    name: "svc-track",
    alt: "Papers, a pen, and a calculator on a white table",
  },
  "/industries/ecommerce": {
    name: "who-online",
    alt: "A person packing a cardboard box for shipping",
    position: "50% 60%",
  },
  "/industries/professional-services": {
    name: "who-pro",
    alt: "A person in a yellow sweater working on a laptop",
  },
  "/work": { name: "gems", alt: "Gems Gallery homepage", position: "50% 0" },
};
const notebook = { name: "ins-how", alt: "An open spiral notebook with ruled pages" } as const;

export function LinkCards({ items, images = false }: { items: LinkCard[]; images?: boolean }) {
  return (
    <div className="link3">
      {items.map((item) => (
        <SiteLink key={item.href} href={item.href} className={images ? "im" : undefined}>
          {images ? <Photo {...(cardPhotos[item.href] ?? notebook)} ratio="16 / 9" /> : null}
          <h3 className="h3">{item.title}</h3>
          <span className="p">{item.text}</span>
        </SiteLink>
      ))}
    </div>
  );
}

/* ---------- closing sections ---------- */

export function CtaStrip({
  title,
  line,
  cta = "Describe your problem",
}: {
  title: string;
  line: string;
  cta?: string;
}) {
  return (
    <section className="tone-note">
      <div className="w sec end">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead">{line}</p>
        </div>
        <div className="actions">
          <InquiryButton>{cta}</InquiryButton>
          <CopyEmailButton />
        </div>
      </div>
    </section>
  );
}

/** Ends a page with a short draft that the visitor can open in the form and edit. */
export function DraftCta({
  title,
  line,
  subject,
  lines,
  service,
}: {
  title: string;
  line: string;
  subject: string;
  lines: string[];
  service?: string;
}) {
  return (
    <section className="tone-note">
      <div className="w sec two">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead">{line}</p>
          <div className="actions" style={{ marginTop: 20 }}>
            <InquiryButton message={lines.join("\n")} {...(service ? { service } : {})}>
              Start with this draft
            </InquiryButton>
            <CopyEmailButton />
          </div>
        </div>
        <div className="vis mail">
          <div className="mail-top">A draft to start from</div>
          <div>
            <span className="muted">About</span>&nbsp; {subject}
          </div>
          <p className="hand">
            {lines.map((text, index) => (
              <Fragment key={text}>
                {index > 0 ? <br /> : null}
                {text}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
