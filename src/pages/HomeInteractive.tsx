import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  InquiryButton,
  Photo,
  SiteLink,
  TickBox,
  image,
  type InquiryFill,
} from "@/components/site/parts";
import { JOB_ORDER, jobProblems } from "@/data/job-card";
import { services } from "@/data/services";

/** What the visitor has ticked. The job card and the three copies share it. */
export function useJobCard() {
  const [ticked, setTicked] = useState<number[]>([]);
  const [business, setBusiness] = useState("");
  const order = JOB_ORDER.filter((index) => ticked.includes(index));
  const count = ticked.length;
  const message = count
    ? `What isn’t working:\n${[...ticked]
        .sort()
        .map((index) => `- ${jobProblems[index]?.label}`)
        .join("\n")}\n\n`
    : "";
  const only = count === 1 ? jobProblems[ticked[0] ?? 0] : undefined;
  const fill: InquiryFill = {
    message,
    service: only ? only.service : count ? "Not sure yet" : "",
    company: business.trim(),
  };
  return {
    ticked,
    order,
    count,
    business,
    setBusiness,
    fill,
    toggle: (index: number) =>
      setTicked((current) =>
        current.includes(index) ? current.filter((x) => x !== index) : [...current, index],
      ),
    // Two names for the same animation, so that every tick starts it again.
    writing: count === 0 ? "none" : count % 2 ? "wa" : "wb",
    nudge: count === 0 ? "none" : count % 2 ? "na" : "nb",
  };
}

type Job = ReturnType<typeof useJobCard>;

export function JobCard({ job }: { job: Job }) {
  const { order, count } = job;
  const first = jobProblems[order[0] ?? -1];
  const heading =
    count > 1
      ? `Where we’d look first, out of ${count}`
      : count
        ? "Where we’d look first"
        : "Not sure? Tick more than one";
  return (
    <div id="card" className="vis">
      <div aria-hidden="true" className="c3" />
      <div aria-hidden="true" className="c2" />
      <div className="c1">
        <div className="card-head">
          <h2>Job card</h2>
          <span>Tick all that apply</span>
        </div>
        <div role="group" aria-label="Tick every problem that applies to you">
          {jobProblems.map((problem, index) => {
            const on = job.ticked.includes(index);
            return (
              <button
                key={problem.label}
                type="button"
                role="checkbox"
                aria-checked={on}
                className="card-row"
                onClick={() => job.toggle(index)}
              >
                <TickBox ticked={on} />
                <span>{problem.label}</span>
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="card-advice">
          <p className="lab">{heading}</p>
          <p className="hand" style={{ "--pen": job.writing } as CSSProperties}>
            <span className="ink">
              {first?.look ?? "We’ll suggest where to start as you tick."}
            </span>
          </p>
          {count ? (
            <p>
              Usually a job for:{" "}
              <strong>{order.map((index) => jobProblems[index]?.job).join(", then ")}</strong>
            </p>
          ) : null}
        </div>
        <InquiryButton
          yellow
          className="cta wide"
          style={{ "--nud": job.nudge } as CSSProperties}
          fill={job.fill}
        >
          {count > 1
            ? `Send us these ${count} problems`
            : count
              ? "Send us this problem"
              : "Tell us about it"}
        </InquiryButton>
        <a href="#copies" className="lnk card-link">
          Watch it fill all three copies
        </a>
      </div>
    </div>
  );
}

export function ServicePicker() {
  const [selected, setSelected] = useState(0);
  const current = services[selected];
  const note = (text: string) => (
    <span className="note">
      <span className="lab">Where we’d start</span>
      <span className="hand">{text}</span>
    </span>
  );
  return (
    <div className="six mt">
      <div>
        {services.map((service, index) => {
          const open = index === selected;
          return (
            <div key={service.slug} className="svc" data-open={open || undefined}>
              <button type="button" aria-expanded={open} onClick={() => setSelected(index)}>
                <span>
                  <h3 className="h3">{service.name}</h3>
                  <span className="p">{service.problem}</span>
                </span>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                  <path
                    d="M4 12H20M13 5L20 12L13 19"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="3"
                  />
                </svg>
              </button>
              {/* Phones show the answer under each service. Wider screens use the panel. */}
              <div className="inl">
                <Photo name={service.photo} alt={service.photoAlt} />
                {note(service.startNote)}
                <SiteLink href={`/services/${service.slug}`} className="lnk">
                  {service.linkText}
                </SiteLink>
              </div>
            </div>
          );
        })}
      </div>
      <div className="pan">
        <div className="stack vis">
          {services.map((service, index) => (
            <img
              key={service.slug}
              {...image(service.photo, false, "40vw")}
              alt={index === selected ? service.photoAlt : ""}
              style={{ opacity: index === selected ? 1 : 0 }}
            />
          ))}
        </div>
        {current ? (
          <>
            <div aria-live="polite">{note(current.startNote)}</div>
            <SiteLink href={`/services/${current.slug}`} className="lnk">
              {current.linkText}
            </SiteLink>
          </>
        ) : null}
      </div>
    </div>
  );
}

/** waiting: below the fold and still blank. writing: being filled in for the first time. */
type SheetState = "ready" | "waiting" | "writing" | "done";

function Sheet({
  number,
  title,
  stamp,
  tone,
  job,
  rows,
}: {
  number: 1 | 2 | 3;
  title: string;
  stamp: string;
  tone: string;
  job: Job;
  rows: [label: string, value: ReactNode][];
}) {
  const sheet = useRef<HTMLElement>(null);
  const [state, setState] = useState<SheetState>("ready");

  useEffect(() => {
    const element = sheet.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
      element.getBoundingClientRect().top < window.innerHeight
    )
      return undefined;
    setState("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setState("writing");
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    setState((current) => (current === "writing" ? "done" : current));
  }, [job.count]);

  const first = state === "writing";
  const style = {
    "--pen": first ? "wa" : state === "waiting" ? "none" : job.writing,
    "--d": first ? ".9s" : ".5s",
    "--g": first ? 1 : 0,
    "--st": first || state === "done" ? "thump" : "none",
    backgroundColor: tone,
  } as CSSProperties;
  return (
    <article
      ref={sheet}
      className={`sheet vis s${number}`}
      data-wait={state === "waiting"}
      style={style}
    >
      <div className="sheet-top">
        <span>Job card</span>
        <span>Copy {number} of 3</span>
      </div>
      <h3>{title}</h3>
      {rows.map(([label, value]) => (
        <div key={label} className="fld">
          <span className="lab">{label}</span>
          <span className="hand">
            <span className="ink">{value}</span>
          </span>
        </div>
      ))}
      <span className="stamp">{stamp}</span>
    </article>
  );
}

const captions = [
  ["White: the problem", "We write it down together, so we’re solving the same thing."],
  ["Blue: the plan", "You see the steps and the price in writing before work starts."],
  ["Yellow: the record", "You know what we changed, when, and what happened after."],
] as const;

export function ThreeCopies({ job }: { job: Job }) {
  const order = job.count ? job.order : [0];
  const lead = jobProblems[order[0] ?? 0] ?? jobProblems[0];
  if (!lead) return null;
  const short = (list: number[]) => `${list.map((index) => jobProblems[index]?.short).join(". ")}.`;
  const rest = job.order.slice(1);
  const shared: [string, ReactNode][] = [
    ["For", job.business.trim() || "Your business"],
    ["The problem, in your words", short(order)],
  ];
  return (
    <section id="copies" className="tone-ink">
      <div className="w sec">
        <div className="copies-top">
          <h2 className="h2">Every job gets three copies</h2>
          <p>
            Like a carbon-copy order book. Tick what’s wrong, and it’s written on all three copies
            at once.
          </p>
        </div>
        <div className="ctl">
          <div role="group" aria-label="Tick every problem that applies to you" className="chips">
            {jobProblems.map((problem, index) => (
              <button
                key={problem.short}
                type="button"
                role="checkbox"
                aria-checked={job.ticked.includes(index)}
                className="chip"
                onClick={() => job.toggle(index)}
              >
                {problem.short}
              </button>
            ))}
          </div>
          <label className="biz">
            <span>Your business name (optional)</span>
            <input
              type="text"
              maxLength={40}
              autoComplete="organization"
              value={job.business}
              onChange={(event) => job.setBusiness(event.target.value)}
            />
          </label>
        </div>
        <div className="fan">
          <Sheet
            number={1}
            title="The problem"
            stamp="Agreed by both"
            tone="#fff"
            job={job}
            rows={[
              ...shared,
              ["What we’d check", lead.check],
              ["What better looks like", lead.better],
            ]}
          />
          <Sheet
            number={2}
            title="The plan"
            stamp="You decide"
            tone="var(--pale)"
            job={job}
            rows={[
              ...shared,
              [
                "Fix first",
                <>
                  1. {lead.fixes[0]}
                  <br />
                  2. {lead.fixes[1]}
                </>,
              ],
              rest.length ? ["Next in line", short(rest)] : ["Can wait", lead.canWait],
            ]}
          />
          <Sheet
            number={3}
            title="The record"
            stamp="Yours to keep"
            tone="var(--note)"
            job={job}
            rows={[
              ...shared,
              ["What we’d write down", lead.record],
              ["What we’d measure", lead.measure],
            ]}
          />
        </div>
        <div className="g3 captions">
          {captions.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="copies-end">
          <InquiryButton
            yellow
            className="cta"
            style={{ "--nud": job.nudge } as CSSProperties}
            fill={job.fill}
          >
            {job.count ? "Send us this job card" : "Tell us about your business"}
          </InquiryButton>
          <p>
            These are starting points, not a client’s results. Nothing you type is sent until you
            send the form.
          </p>
        </div>
      </div>
    </section>
  );
}
