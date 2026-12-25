import type { ReactNode } from "react";
import { DataTable, Hand, Paper } from "@/components/site/parts";

/** The made-up example on each service page, keyed by service slug. */
export const serviceExamples: Record<string, ReactNode> = {
  "web-creation": (
    <>
      <div className="vis g2" style={{ gap: "28px 32px" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 650, color: "var(--ink)" }}>
            Before
          </p>
          <div
            style={{
              border: "2px solid var(--ink)",
              borderRadius: 6,
              overflow: "hidden",
              background: "#fff",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                gap: 7,
                padding: "10px 14px",
                borderBottom: "2px solid var(--ink)",
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
            </div>
            <div style={{ padding: "28px 24px 30px", minHeight: 252 }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 32,
                  lineHeight: 1.08,
                  fontWeight: 700,
                  fontStretch: "88%",
                  color: "var(--grey)",
                }}
              >
                Welcome to Our Website
              </p>
              <p className="p" style={{ margin: "12px 0 18px", color: "var(--grey)" }}>
                We are a leading provider of innovative, quality solutions for all your needs.
              </p>
              <span
                style={{
                  display: "inline-block",
                  padding: "11px 18px",
                  borderRadius: 4,
                  fontSize: 17,
                  fontWeight: 600,
                  border: "2px solid var(--grey)",
                  color: "var(--grey)",
                }}
              >
                Learn more
              </span>
            </div>
          </div>
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 650, color: "var(--ink)" }}>
            After
          </p>
          <div
            style={{
              border: "2px solid var(--ink)",
              borderRadius: 6,
              overflow: "hidden",
              background: "#fff",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                gap: 7,
                padding: "10px 14px",
                borderBottom: "2px solid var(--ink)",
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  border: "2px solid var(--ink)",
                }}
              />
            </div>
            <div style={{ padding: "28px 24px 30px", minHeight: 252 }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 32,
                  lineHeight: 1.08,
                  fontWeight: 700,
                  fontStretch: "88%",
                  color: "var(--ink)",
                }}
              >
                Steel brackets, cut to your drawing
              </p>
              <p className="p" style={{ margin: "12px 0 18px", color: "var(--deep)" }}>
                Orders from 50 pieces. Most ship within three weeks. Send a drawing, and we’ll price
                it.
              </p>
              <span
                style={{
                  display: "inline-block",
                  padding: "11px 18px",
                  borderRadius: 4,
                  fontSize: 17,
                  fontWeight: 600,
                  background: "var(--ink)",
                  color: "#fff",
                }}
              >
                Send your drawing
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="g3 mt" style={{ gap: "22px 32px" }}>
        <p
          style={{ margin: 0, padding: "16px 20px", background: "var(--note)", borderRadius: 3 }}
          className="hand vis"
        >
          Say what you sell in the first line.
        </p>
        <p
          style={{ margin: 0, padding: "16px 20px", background: "var(--note)", borderRadius: 3 }}
          className="hand vis"
        >
          Put the facts buyers need next: how many, how soon.
        </p>
        <p
          style={{ margin: 0, padding: "16px 20px", background: "var(--note)", borderRadius: 3 }}
          className="hand vis"
        >
          Use a button that says what happens.
        </p>
      </div>
    </>
  ),
  "ecommerce-marketplace-growth": (
    <>
      <Paper left="Listing check" right="Green onyx ring">
        <DataTable
          head={["Part", "Before", "After", "Why"]}
          rows={[
            [
              "Title",
              "Beautiful Ring Stone Silver Gift New",
              "Green Onyx Ring, 925 Sterling Silver, Adjustable",
              <Hand>Uses the words shoppers search for</Hand>,
            ],
            [
              "First photo",
              "Ring on a patterned cloth",
              "Ring on white, filling the frame",
              <Hand>Easy to see at thumbnail size</Hand>,
            ],
            [
              "Second photo",
              "Another angle",
              "Ring on a hand",
              <Hand>Answers “how big is it?”</Hand>,
            ],
            [
              "Size",
              "“Free size”",
              "“Fits US sizes 6 to 9”",
              <Hand>Fewer surprises, fewer returns</Hand>,
            ],
          ]}
          stack
        />
      </Paper>
    </>
  ),
  "paid-marketing": (
    <>
      <Paper left="Search terms" right="Sample week">
        <DataTable
          head={["What they typed", "Spent", "Inquiries", "What we’d do"]}
          rows={[
            ["steel bracket supplier", "$120", "6", <Hand>Keep it. That’s $20 an inquiry.</Hand>],
            ["custom brackets small order", "$45", "3", <Hand>Give it more budget.</Hand>],
            ["free bracket drawing", "$95", "0", <Hand>Stop showing ads here.</Hand>],
            ["bracket factory jobs", "$70", "0", <Hand>Block it. They want work.</Hand>],
            [
              "**Total**",
              "**$330**",
              "**9**",
              <Hand>$165 went to searches that couldn’t become customers.</Hand>,
            ],
          ]}
          numeric={[1, 2]}
          stack
        />
      </Paper>
    </>
  ),
  seo: (
    <>
      <Paper left="Search map" right="Steel bracket maker">
        <DataTable
          head={["What buyers type", "What they want", "Page today", "What we’d do"]}
          rows={[
            [
              "steel bracket manufacturer",
              "A supplier to compare",
              "Homepage",
              <Hand>Say it in the headline.</Hand>,
            ],
            [
              "small order steel brackets",
              "Someone who’ll take 50 pieces",
              "None",
              <Hand>Write this page first.</Hand>,
            ],
            [
              "steel vs. aluminum bracket",
              "Help choosing",
              "Old blog post",
              <Hand>Update it, and link to products.</Hand>,
            ],
            [
              "bracket load capacity chart",
              "A quick number",
              "PDF only",
              <Hand>Turn it into a page people can read.</Hand>,
            ],
          ]}
          stack
        />
      </Paper>
    </>
  ),
  GEO: (
    <>
      <Paper left="Answer log" right="Sample business: a small dental clinic">
        <DataTable
          head={["We asked", "The AI said", "What’s true", "What we’d fix"]}
          rows={[
            [
              "Which clinics nearby see children?",
              "Didn’t mention the clinic",
              "They do, on Saturdays",
              <Hand>Give children’s visits their own page.</Hand>,
            ],
            [
              "Is the clinic open on weekends?",
              "“Closed on weekends”",
              "Open on Saturday mornings",
              <Hand>Correct the hours everywhere.</Hand>,
            ],
            [
              "Who runs it?",
              "Named a dentist who left",
              "A new lead dentist since 2024",
              <Hand>Update the team page and profiles.</Hand>,
            ],
          ]}
          stack
        />
      </Paper>
    </>
  ),
  "analytics-cro": (
    <>
      <Paper left="Drop-off check" right="Sample month">
        <div
          className="bar"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(110px,190px) minmax(0,1fr)",
            gap: "6px 20px",
            alignItems: "center",
            padding: "11px 0",
            borderBottom: "1.5px solid var(--rule)",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 600, color: "var(--ink)" }}>
            Visited the site
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              aria-hidden="true"
              style={{
                display: "block",
                height: 30,
                width: "78%",
                background: "var(--ink)",
                borderRadius: "0 3px 3px 0",
              }}
            />
            <strong style={{ fontSize: 19, color: "var(--ink)" }}>1,000</strong>
          </div>
          <span />
          <span className="hand" style={{ margin: 0 }}>
            The number everyone looks at.
          </span>
        </div>
        <div
          className="bar"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(110px,190px) minmax(0,1fr)",
            gap: "6px 20px",
            alignItems: "center",
            padding: "11px 0",
            borderBottom: "1.5px solid var(--rule)",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 600, color: "var(--ink)" }}>
            Saw a service page
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              aria-hidden="true"
              style={{
                display: "block",
                height: 30,
                width: "32.76%",
                background: "var(--ink)",
                borderRadius: "0 3px 3px 0",
              }}
            />
            <strong style={{ fontSize: 19, color: "var(--ink)" }}>420</strong>
          </div>
          <span />
          <span className="hand" style={{ margin: 0 }}>
            About 4 in 10. Reasonable.
          </span>
        </div>
        <div
          className="bar"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(110px,190px) minmax(0,1fr)",
            gap: "6px 20px",
            alignItems: "center",
            padding: "11px 0",
            borderBottom: "1.5px solid var(--rule)",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 600, color: "var(--ink)" }}>
            Opened the form
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              aria-hidden="true"
              style={{
                display: "block",
                height: 30,
                width: "7.02%",
                background: "var(--ink)",
                borderRadius: "0 3px 3px 0",
              }}
            />
            <strong style={{ fontSize: 19, color: "var(--ink)" }}>90</strong>
          </div>
          <span />
          <span className="hand" style={{ margin: 0 }}>
            People are interested.
          </span>
        </div>
        <div
          className="bar"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(110px,190px) minmax(0,1fr)",
            gap: "6px 20px",
            alignItems: "center",
            padding: "11px 0",
            borderBottom: "1.5px solid var(--rule)",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 600, color: "var(--ink)" }}>Sent the form</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              aria-hidden="true"
              style={{
                display: "block",
                height: 30,
                width: "1.2%",
                background: "var(--ink)",
                borderRadius: "0 3px 3px 0",
              }}
            />
            <strong style={{ fontSize: 19, color: "var(--ink)" }}>12</strong>
          </div>
          <span />
          <span
            className="hand"
            style={{
              margin: 0,
              background: "var(--note)",
              padding: "8px 14px",
              justifySelf: "start",
              borderRadius: 3,
            }}
          >
            Start here. 78 people wanted to write and didn’t.
          </span>
        </div>
      </Paper>
    </>
  ),
};
