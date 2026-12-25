import type { ReactNode } from "react";
import { CONTACT_EMAIL, CONTACT_PATH, LINKEDIN_URL } from "./constants";
import { FooterLocation } from "./FooterLocation";
import { ExternalLink, SiteLink } from "./parts";
import { SiteHeader } from "./SiteHeader";

function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <FooterLocation />
        <div className="foot-row">
          <span>© {new Date().getFullYear()} DigitalyMarket</span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="foot-mail">
            {CONTACT_EMAIL}
          </a>
          <span className="foot-links">
            <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
            <SiteLink href={CONTACT_PATH}>Contact</SiteLink>
            <SiteLink href="/privacy">Privacy</SiteLink>
            <button type="button" className="ck" data-cookie-settings="">
              Cookie settings
            </button>
          </span>
        </div>
        <p className="foot-note">
          Some photos are from Unsplash and show everyday businesses, not our clients. Platform and
          brand names belong to their owners. Mentioning them doesn’t mean they endorse or partner
          with us.
        </p>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
