import { DataTable, Hand, Paper, Screenshot, Section, SiteLink } from "@/components/site/parts";
import type { ReactNode } from "react";

/** The example on each industry page, keyed by industry slug. */
export const industryExamples: Record<string, ReactNode> = {
  "manufacturing-b2b": (
    <>
      <section style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="w sec">
          <div className="two ">
            <Screenshot name="gems" alt="Gems Gallery homepage with a hand shaping a rough stone" />
            <div>
              <h2 className="h2" style={{ color: "#fff" }}>
                A manufacturer’s site, built for trade buyers
              </h2>
              <p className="lead">
                Gems Gallery is a portfolio project. It leads with how the stones are made and which
                kinds of orders are welcome.
              </p>
              <SiteLink className="lnk" style={{ color: "#fff" }} href="/work/gemstone-gallery">
                See the project
              </SiteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  ),
  ecommerce: (
    <>
      <section style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="w sec">
          <div className="two rev">
            <Screenshot
              name="sehatcrunch"
              alt="SehatCrunch demo store homepage with a snack pouch and bowl"
            />
            <div>
              <h2 className="h2" style={{ color: "#fff" }}>
                A demo store you can click through
              </h2>
              <p className="lead">
                SehatCrunch is a brand we made up to show how a small food store could work, from
                the shelf to the cart. It doesn’t take real orders.
              </p>
              <SiteLink className="lnk" style={{ color: "#fff" }} href="/work/sehatcrunch">
                See the project
              </SiteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  ),
  "local-business": (
    <>
      <Section tone="pale">
        <div className="side">
          <div>
            <h2 className="h2">Your map listing is your front window</h2>
            <p className="lead">
              For many people, it’s the first thing they see, sometimes the only thing. These small
              fixes don’t need a new website.
            </p>
          </div>
          <Paper left="Business profile" right="What to check">
            <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
              Harbor Street Bakery
            </p>
            <p className="tag" style={{ margin: "2px 0 14px" }}>
              A made-up business
            </p>
            <DataTable
              head={["Detail", "What people see", "What we’d do"]}
              rows={[
                ["Hours", "Closes at 6 PM", <Hand>Add holiday hours too.</Hand>],
                ["Category", "Restaurant", <Hand>Change it to “Bakery.”</Hand>],
                ["Photos", "Two, from 2019", <Hand>Add the storefront and today’s bread.</Hand>],
                ["Reviews", "14, none answered", <Hand>Reply to each one politely.</Hand>],
                [
                  "Website link",
                  "Goes to an old menu",
                  <Hand>Send people to the current one.</Hand>,
                ],
              ]}
              stack
            />
          </Paper>
        </div>
      </Section>
    </>
  ),
  "professional-services": (
    <>
      <section style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="w sec">
          <div className="two ">
            <Screenshot
              name="ma-long"
              alt="M. Abubakar’s personal website with a portrait and past results"
            />
            <div>
              <h2 className="h2" style={{ color: "#fff" }}>
                An expert’s site, with the evidence next to it
              </h2>
              <p className="lead">
                Our founder’s own site names each past role beside the result it produced, so a
                visitor can judge the fit.
              </p>
              <SiteLink className="lnk" style={{ color: "#fff" }} href="/work/m-abubakar">
                See the project
              </SiteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  ),
};
