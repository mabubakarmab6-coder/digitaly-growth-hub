export const SITE_URL = "https://digitalymarket.com";
export const CONTACT_EMAIL = "mohammad@digitalymarket.com";
/** For the Jaipur page only (WhatsApp and calls), by the owner’s decision. The rest of the site uses the form and email. */
export const CONTACT_PHONE = "+91 77349 05729";
export const CONTACT_PHONE_HREF = "tel:+917734905729";
export const WHATSAPP_URL = "https://wa.me/917734905729";
export const CONTACT_PATH = "/contact";
export const LINKEDIN_URL = "https://www.linkedin.com/company/digitalymarket/";
export const MAP_URL = "https://maps.app.goo.gl/2L7PwnkLXAcJ3Zsq5";

interface MenuLink {
  label: string;
  href: string;
  /** Opens the inquiry form instead of following the link. */
  inquiry?: boolean;
}

export interface MenuItem {
  label: string;
  href: string;
  children: MenuLink[];
}

export const navigation: MenuItem[] = [
  { label: "Home", href: "/", children: [] },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Website & E-commerce Development", href: "/services/web-creation" },
      { label: "E-commerce & Marketplace Growth", href: "/services/ecommerce-marketplace-growth" },
      { label: "Performance Marketing", href: "/services/paid-marketing" },
      { label: "Search Engine Optimization (SEO)", href: "/services/seo" },
      { label: "Generative Engine Optimization (GEO)", href: "/services/GEO" },
      { label: "Analytics, Tracking & CRO", href: "/services/analytics-cro" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "All industries", href: "/industries" },
      { label: "E-commerce businesses", href: "/industries/ecommerce" },
      { label: "Manufacturers", href: "/industries/manufacturing-b2b" },
      { label: "Local businesses", href: "/industries/local-business" },
      { label: "Professional services", href: "/industries/professional-services" },
    ],
  },
  {
    label: "Work",
    href: "/work",
    children: [
      { label: "Selected work", href: "/work" },
      { label: "DigitalyMarket", href: "/work/digitalymarket" },
      { label: "M. Abubakar", href: "/work/m-abubakar" },
      { label: "Gems Gallery", href: "/work/gemstone-gallery" },
      { label: "SensyTalk", href: "/work/SensyTalk" },
      { label: "SehatCrunch", href: "/work/sehatcrunch" },
    ],
  },
  { label: "Insights", href: "/insights", children: [] },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About DigitalyMarket", href: "/about" },
      { label: "Meet the founder", href: "/founder" },
      { label: "Our methodology", href: "/#copies" },
    ],
  },
  {
    label: "Contact",
    href: CONTACT_PATH,
    children: [
      { label: "Start a growth conversation", href: CONTACT_PATH, inquiry: true },
      { label: "Our approach", href: "/#copies" },
      { label: "Frequently asked questions", href: "/#faq" },
    ],
  },
];
