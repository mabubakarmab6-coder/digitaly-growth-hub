import { useState } from "react";
import { useInquiryForm } from "@/components/inquiry/InquiryProvider";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { Faq, Section, TickBox } from "@/components/site/parts";
import { faqs } from "@/data/faqs";
import { jobProblems } from "@/data/job-card";

const helpful = [
  ["What you sell", "One line is plenty. Add your website or store link if you have one."],
  [
    "What’s bothering you",
    "Say it the way you’d say it to a friend. Don’t worry about the right terms.",
  ],
  ["What you’ve tried", "Even if it didn’t work. It saves us from suggesting it again."],
] as const;

export function ContactPage() {
  const { prefillMessage, done } = useInquiryForm();
  const [ticked, setTicked] = useState<number[]>([]);
  const toggle = (index: number) => {
    const next = ticked.includes(index) ? ticked.filter((x) => x !== index) : [...ticked, index];
    const lines = [...next].sort().map((x) => `- ${jobProblems[x]?.label}`);
    setTicked(next);
    prefillMessage(lines.length ? `What isn’t working:\n${lines.join("\n")}\n\n` : "");
  };
  return (
    <>
      <Section tone="note" top>
        <div className="two start cform">
          <div>
            <h1 className="ph1">Tell us what isn’t working</h1>
            <p className="lead">It goes to our founder, not a queue. We’ll reply by email.</p>
            <h2 className="h3 contact-ticks">Not sure how to start? Tick what fits.</h2>
            <div role="group" aria-label="Tick every problem that applies to you" className="rows">
              {jobProblems.map((problem, index) => (
                <button
                  key={problem.label}
                  type="button"
                  role="checkbox"
                  aria-checked={ticked.includes(index)}
                  disabled={done}
                  onClick={() => toggle(index)}
                >
                  <TickBox ticked={ticked.includes(index)} />
                  <span>{problem.label}</span>
                </button>
              ))}
            </div>
            <p className="p" style={{ marginTop: 14 }}>
              We’ll add it to your message.
            </p>
          </div>
          <div className="cbox">
            <div className="inq-card">
              <div className="phead">
                <span>Start a conversation</span>
              </div>
              <InquiryForm embedded />
            </div>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="h2 spaced">What helps in a first note</h2>
        <div className="g3">
          {helpful.map(([title, text]) => (
            <div key={title} className="ruled">
              <h3 className="h3">{title}</h3>
              <p className="p">{text}</p>
            </div>
          ))}
        </div>
        <p className="lead">
          Please leave out passwords, card numbers, and customer data. We don’t need them to get
          started.
        </p>
      </Section>
      <Faq title="Before you write" items={faqs.contact} />
    </>
  );
}
