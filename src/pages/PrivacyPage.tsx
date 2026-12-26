import { useState } from "react";
import { PlusMinus, Rich, Section } from "@/components/site/parts";
import { policySections, policySummary } from "@/data/privacy-policy";

export function PrivacyPage() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const allOpen = open.size === policySections.length;
  const setSection = (index: number, isOpen: boolean) =>
    setOpen((current) => {
      if (current.has(index) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(index);
      else next.delete(index);
      return next;
    });
  return (
    <Section top>
      <div className="side rd">
        <div>
          <h1 className="ph1">Privacy Policy</h1>
          <p className="tag">
            Last updated <time dateTime="2026-12-26">December 26, 2026</time>
          </p>
          <p className="p" style={{ margin: "18px 0 16px" }}>
            {policySections.length} sections. In a hurry?{" "}
            <a href="#short" style={{ color: "var(--ink)" }}>
              Read the short summary
            </a>
            .
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => setOpen(new Set(allOpen ? [] : policySections.map((_, index) => index)))}
          >
            <span>{allOpen ? "Close every section" : "Open every section"}</span>
          </button>
        </div>
        <article className="read pol">
          <div className="pls">
            {policySections.map((section, index) => (
              <details
                key={section.title}
                id={`section-${index + 1}`}
                open={open.has(index)}
                onToggle={(event) => setSection(index, event.currentTarget.open)}
              >
                <summary>
                  <h2>
                    {index + 1}. {section.title}
                  </h2>
                  <PlusMinus />
                </summary>
                {section.clauses.map((clause, number) => (
                  <p key={number}>
                    <span className="cl">
                      {index + 1}.{number + 1}
                    </span>{" "}
                    <Rich>{clause}</Rich>
                  </p>
                ))}
              </details>
            ))}
          </div>
          <div className="psum" id="short">
            <h2>In short</h2>
            <ul>
              {policySummary.map((line) => (
                <li key={line}>
                  <Rich>{line}</Rich>
                </li>
              ))}
            </ul>
            <p>This summary is part of the policy.</p>
          </div>
        </article>
      </div>
    </Section>
  );
}
