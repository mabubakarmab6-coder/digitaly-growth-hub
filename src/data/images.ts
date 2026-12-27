/**
 * Every picture on the site. Files are WebP in public/images/site.
 * `small` means a 640 px wide copy exists for phones.
 */
interface SiteImage {
  file: string;
  width: number;
  height: number;
  small?: boolean;
}

export const siteImages = {
  logo: { file: "digitalymarket-logo", width: 269, height: 160 },
  "hero-market": { file: "busy-outdoor-market", width: 1059, height: 705, small: true },
  "dym-long": { file: "digitalymarket-website-homepage", width: 1100, height: 6034, small: true },
  "ma-long": { file: "m-abubakar-personal-website", width: 1280, height: 1980, small: true },
  gems: { file: "gems-gallery-website-homepage", width: 1280, height: 700, small: true },
  sensytalk: { file: "sensytalk-website-redesign", width: 1280, height: 700, small: true },
  sehatcrunch: { file: "sehatcrunch-demo-store-homepage", width: 1272, height: 700, small: true },
  "svc-web": { file: "website-service-laptop", width: 640, height: 400 },
  "svc-shop": { file: "ecommerce-service-gemstones", width: 640, height: 400 },
  "svc-billboards": {
    file: "paid-marketing-service-times-square",
    width: 1059,
    height: 705,
    small: true,
  },
  "svc-open": { file: "seo-service-shop-open-sign", width: 1059, height: 705, small: true },
  "svc-geo": { file: "geo-service-phone-question", width: 640, height: 400 },
  "svc-track": { file: "tracking-service-papers-calculator", width: 640, height: 400 },
  founder: { file: "m-abubakar-digitalymarket-founder", width: 533, height: 800 },
  "ins-market": { file: "farmers-market-shoppers", width: 1059, height: 705, small: true },
  "ins-geo": { file: "hands-typing-phone-message", width: 640, height: 400 },
  "ins-how": { file: "open-spiral-notebook", width: 640, height: 400 },
  faq: { file: "writing-notes-fountain-pen", width: 640, height: 720 },
  "who-made": { file: "factory-machinery", width: 618, height: 800 },
  "who-online": { file: "packing-online-order", width: 400, height: 400 },
  "who-pro": { file: "professional-working-laptop", width: 500, height: 400 },
  // The Jaipur page. Sources and licences: photoCredits in src/data/jaipur.ts.
  "jp-jewellery": { file: "jaipur-jewellery-shop", width: 480, height: 624 },
  "jp-block-print": { file: "jaipur-hand-block-printing", width: 550, height: 590 },
  "jp-mojari": { file: "jaipur-mojari-stall-jal-mahal", width: 480, height: 540 },
  "jp-bazaar": {
    file: "jaipur-old-city-shops-from-hawa-mahal",
    width: 960,
    height: 1129,
    small: true,
  },
  "jp-pottery": { file: "jaipur-blue-pottery-vase", width: 900, height: 1064, small: true },
  "jp-tripolia": { file: "jaipur-tripolia-bazaar-shops", width: 800, height: 800, small: true },
  "jp-street": { file: "jaipur-shops-near-hawa-mahal", width: 750, height: 750, small: true },
  "jp-stall": {
    file: "jaipur-market-stall-camel-hangings",
    width: 900,
    height: 900,
    small: true,
  },
  "jp-jantar-mantar": { file: "jaipur-jantar-mantar", width: 853, height: 853, small: true },
} satisfies Record<string, SiteImage>;

export type ImageName = keyof typeof siteImages;

const BASE = "/images/site/";

export function imagePath(name: ImageName) {
  return `${BASE}${siteImages[name].file}.webp`;
}

/**
 * Attributes for an <img>. The first picture on a page should load eagerly.
 * On phones, sizes asks for a little less than the full width: sharp enough, and much faster.
 */
export function image(name: ImageName, priority = false, sizes = "(max-width: 860px) 75vw, 50vw") {
  const item: SiteImage = siteImages[name];
  return {
    src: imagePath(name),
    width: item.width,
    height: item.height,
    ...(item.small
      ? { srcSet: `${BASE}${item.file}-640.webp 640w, ${imagePath(name)} ${item.width}w`, sizes }
      : {}),
    ...(priority
      ? { fetchPriority: "high" as const }
      : { loading: "lazy" as const, decoding: "async" as const }),
  };
}
