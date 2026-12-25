import type { SERVICE_OPTIONS } from "@/lib/inquiry/config";

/** The five problems on the job card, and what each one puts on the three copies. */
export interface JobProblem {
  label: string;
  short: string;
  /** What we would look at first. */
  look: string;
  job: string;
  /** The matching choice in the inquiry form, or "" when there is none. */
  service: (typeof SERVICE_OPTIONS)[number] | "";
  check: string;
  better: string;
  fixes: [string, string];
  canWait: string;
  record: string;
  measure: string;
}

export const jobProblems: JobProblem[] = [
  {
    label: "People visit my site but don’t get in touch",
    short: "Visitors don’t get in touch",
    look: "What the page promises, what backs it up, and how easy it is to reach you. More traffic can wait.",
    job: "Websites",
    service: "Website",
    check: "Is the offer clear? Is it easy to reach you?",
    better: "More of the right people write to you.",
    fixes: ["Say clearly what you offer.", "Put one clear button on every page."],
    canWait: "Paid ads.",
    record: "The old page and the new one, side by side.",
    measure: "Inquiries over 30 days, before and after.",
  },
  {
    label: "My products aren’t selling online",
    short: "Products aren’t selling",
    look: "Your listings, photos, pricing, and search terms on each marketplace. Ads come after that.",
    job: "E-commerce and marketplaces",
    service: "E-commerce / Marketplace",
    check: "Titles, photos, prices, and reviews on your top listings.",
    better: "Shoppers find it and feel sure enough to buy.",
    fixes: ["Rewrite your top listings.", "Replace weak photos."],
    canWait: "Joining new marketplaces.",
    record: "Each listing, before and after.",
    measure: "Views and orders over 30 days.",
  },
  {
    label: "Ads cost more and bring in less",
    short: "Ads cost more, bring less",
    look: "Which campaigns bring real buyers, and whether the tracking can be trusted.",
    job: "Paid marketing",
    service: "Paid Marketing",
    check: "Which campaigns bring buyers, and what the tracking misses.",
    better: "You know what each new customer costs.",
    fixes: ["Repair the tracking.", "Pause what isn’t earning its place."],
    canWait: "A bigger budget.",
    record: "Every campaign we changed, and why.",
    measure: "Cost per real inquiry or sale.",
  },
  {
    label: "Customers can’t find us on Google or AI",
    short: "Customers can’t find us",
    look: "What buyers actually search for, and whether your site answers it clearly.",
    job: "Search",
    service: "SEO",
    check: "What buyers search for, and what Google and AI say about you.",
    better: "Your pages answer what buyers ask.",
    fixes: ["One clear page per question.", "Fix what blocks Google."],
    canWait: "Posting every day.",
    record: "Pages added and facts corrected.",
    measure: "Searches, visits, and inquiries over time.",
  },
  {
    label: "I can’t tell what’s working",
    short: "Can’t tell what’s working",
    look: "Whether each inquiry and sale is counted, and where it came from.",
    job: "Tracking and conversion",
    service: "",
    check: "Is every inquiry and sale counted once?",
    better: "One report everyone trusts.",
    fixes: ["Agree on what counts.", "Count it once, everywhere."],
    canWait: "New dashboards.",
    record: "What we track, and since when.",
    measure: "Your reports against your real sales.",
  },
];

/** Sensible order of work: tracking first, because nothing can be judged without it. */
export const JOB_ORDER = [4, 0, 1, 3, 2];
