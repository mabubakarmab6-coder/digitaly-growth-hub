import team from "@/assets/editorial-team.webp.asset.json";
import commerce from "@/assets/editorial-commerce.webp.asset.json";
import factory from "@/assets/editorial-factory.webp.asset.json";
import local from "@/assets/editorial-local.webp.asset.json";
import gems from "@/assets/editorial-gems.webp.asset.json";
import saas from "@/assets/editorial-saas.webp.asset.json";
import seo from "@/assets/editorial-seo.webp.asset.json";
import geo from "@/assets/editorial-geo.webp.asset.json";
import analytics from "@/assets/editorial-analytics.webp.asset.json";

/** Existing editorial photography, delivered as self-hosted WebP images. */
export const editorialImages = {
  team: team.url,
  commerce: commerce.url,
  factory: factory.url,
  local: local.url,
  gems: gems.url,
  saas: saas.url,
  seo: seo.url,
  geo: geo.url,
  analytics: analytics.url,
} as const;

/** Describe the visible subject, not the service outcome or an unverified client. */
export const editorialImageAlts = {
  team: "Team planning a project with sticky notes on an office wall",
  commerce: "Shop assistant serving a customer at a retail checkout",
  factory: "Manufacturing worker using a computer beside industrial machinery",
  local: "Customer paying by card at a café counter",
  gems: "Pearl necklace displayed in a jewelry box — editorial photograph, not Gems Gallery project work",
  saas: "Laptop displaying charts and market data — editorial photograph, not the SensyTalk interface",
  seo: "Smartphone showing a Facebook login beside wooden letters spelling social media",
  geo: "Developers working at desktop computers in an office",
  analytics: "Laptop displaying a website analytics dashboard with a traffic chart",
} as const;
