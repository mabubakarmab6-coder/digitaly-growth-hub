import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Section } from "@/components/site/parts";
import { SiteShell } from "@/components/site/SiteShell";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { InquiryProvider } from "@/components/inquiry/InquiryProvider";

function NotFoundComponent() {
  return (
    <SiteShell>
      <NotFoundPage />
    </SiteShell>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <SiteShell>
      <Section top>
        <div style={{ minHeight: 400 }}>
          <h1 className="ph1">This page didn’t load</h1>
          <p className="lead">Something went wrong on our end. Try again, or go to the homepage.</p>
          <div className="actions" style={{ marginTop: 24 }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                router.invalidate();
                reset();
              }}
            >
              Try again
            </button>
            <a href="/" className="lnk">
              Go to the homepage
            </a>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "DigitalyMarket" },
      {
        name: "google-site-verification",
        content: "EqZrtxdyQDmh6l_BsNxR0UcG4vSvrwSC1RTfYNEgfc8",
      },
      { property: "og:site_name", content: "DigitalyMarket" },
      { name: "theme-color", content: "#1b2a8c" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preload",
        href: "/fonts/anek-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        {/* Consent, GTM loading and events: see docs/TRACKING.md. GTM loads only after consent. */}
        <script defer src="/tracking.js" data-property="DyM" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <InquiryProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </InquiryProvider>
    </QueryClientProvider>
  );
}
