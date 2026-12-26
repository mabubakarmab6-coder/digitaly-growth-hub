import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { pageHead } from "@/lib/seo";
import { PrivacyPage } from "@/pages/PrivacyPage";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy Policy",
      description:
        "How DigitalyMarket collects, uses, stores, and protects personal data, how cookies work on our websites, and how to ask us to correct or delete it.",
      preview: "home",
      crumb: "Privacy Policy",
      modified: "2026-12-26",
    }),
  component: () => (
    <SiteShell>
      <PrivacyPage />
    </SiteShell>
  ),
});
