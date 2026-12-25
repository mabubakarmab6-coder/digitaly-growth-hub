import type { FaqItem } from "@/lib/rich-text";
import type { LinkCard, TitledText } from "@/components/site/parts";
import type { ImageName } from "./images";

export interface IndustryPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  name: string;
  /** Heading above the starting points. Names the topic in the words people search. */
  startTitle: string;
  startText: string;
  steps?: { title: string; text: string; items: TitledText[] };
  photo: ImageName;
  photoAlt: string;
  photoPosition: string;
  reverse?: boolean;
  cta: string;
  summary: string;
  title: string;
  intro: string;
  questionsTitle: string;
  questionsText: string;
  checklist: string;
  questions: { question: string; where: string; helps: string }[];
  signs: string[];
  start: LinkCard[];
  faqs: FaqItem[];
  draftSubject: string;
  draft: string[];
}

export const industries: IndustryPageData[] = [
  {
    slug: "manufacturing-b2b",
    metaTitle: "Digital Marketing for Manufacturers & B2B",
    metaDescription:
      "Trade buyers check your site before your factory. See the five questions to answer online: capability, order size, lead time, quality, and contact.",
    startTitle: "Digital marketing for manufacturers: where we’d start",
    startText:
      "Digital marketing for manufacturers usually starts with a site that answers a buyer’s practical questions.",
    name: "Manufacturers and B2B",
    photo: "who-made",
    photoAlt: "Machinery inside a working factory",
    photoPosition: "50% 60%",
    cta: "Tell us what you make",
    summary:
      "Buyers check you out online before they reach out. Show capacity, process, and proof.",
    title: "Buyers check your site before they check your factory",
    intro:
      "A purchasing manager may compare several suppliers before writing to one. Your site has to answer the practical questions without a sales call.",
    questionsTitle: "Five things a buyer wants to know",
    questionsText:
      "If your site answers all five, a buyer can shortlist you without waiting for a reply.",
    checklist: "Buyer’s checklist",
    questions: [
      {
        question: "Can they make this?",
        where: "Product and capability pages",
        helps: "Materials, sizes, tolerances, and photos of real output",
      },
      {
        question: "Will they take my order size?",
        where: "Near the top of the page",
        helps: "A minimum order, or a clear “ask us” with a range",
      },
      {
        question: "How long will it take?",
        where: "Next to the order size",
        helps: "A typical lead time, and what can change it",
      },
      {
        question: "Can I trust the quality?",
        where: "Process and quality page",
        helps: "Certificates you hold, checks you do, and who signs off",
      },
      {
        question: "Who do I write to?",
        where: "Every page",
        helps: "A named person and one clear way to write",
      },
    ],
    signs: [
      "The site doesn’t explain what you can make",
      "Most orders still come through people you already know",
      "A new buyer can’t tell how serious you are",
      "Inquiries arrive, but nobody knows where they came from",
    ],
    start: [
      {
        title: "Websites",
        text: "Put capability, order size, and lead time where buyers look first.",
        href: "/services/web-creation",
      },
      {
        title: "Search (SEO)",
        text: "Show up when someone searches for the exact part or material.",
        href: "/services/seo",
      },
      {
        title: "Tracking and conversion",
        text: "See which pages bring serious inquiries.",
        href: "/services/analytics-cro",
      },
    ],
    steps: {
      title: "How B2B marketing works for a manufacturer",
      text: "B2B manufacturing marketing is slower than selling to shoppers. Several people may weigh in before anyone asks for a quote, so each step has to help the next person decide.",
      items: [
        {
          title: "Get found",
          text: "Give each product, process, or material its own page, using the words buyers and engineers search.",
        },
        {
          title: "Get shortlisted",
          text: "State order sizes, lead times, and the certificates you hold, so a buyer can compare you fairly.",
        },
        {
          title: "Get asked",
          text: "Offer a short quote form that asks for the drawing, the quantity, and the date.",
        },
        {
          title: "Get remembered",
          text: "Reply with clear next steps, then note where the inquiry came from.",
        },
      ],
    },
    faqs: [
      {
        question: "We rely on repeat buyers. Do we need this?",
        answer:
          "Your repeat buyers may already know enough. A clear site helps the next one, and gives people something to pass along when they recommend you.",
      },
      {
        question: "Our sales cycle is long. Does digital still help?",
        answer:
          "It can. Buyers come back to your site several times along the way, so it’s worth having the right answer at each stage.",
      },
      {
        question: "Can you work with technical products?",
        answer:
          "Yes. You explain it once, we write it in plain words, and your team checks every fact.",
      },
      {
        question: "Can you help us reach buyers in other countries?",
        answer:
          "We can prepare your pages, search, and ads for the markets you choose. Rules on exports, taxes, and labels stay with you and your advisers.",
      },
      {
        question: "What should a manufacturer’s website show first?",
        answer:
          "What you make, the order sizes you accept, typical lead times, and how you check quality. Those answers help a buyer decide whether to ask for a quote.",
      },
      {
        question: "Should we publish our prices?",
        answer:
          "Not always. If your prices depend on size or material, explain what affects them and the smallest order you take. That still saves both sides an email.",
      },
      {
        question: "Can you guarantee inquiries from new buyers?",
        answer:
          "No. We can make you easier to find and easier to check. Whether a buyer writes also depends on price, timing, and need.",
      },
    ],
    draftSubject: "Our site doesn’t explain what we make",
    draft: ["We manufacture…", "Our typical buyer is…", "They usually ask us about…"],
  },
  {
    slug: "ecommerce",
    metaTitle: "Digital Marketing for E-commerce Sellers",
    metaDescription:
      "What online shoppers check before they pay, and what to fix first on your store, your Amazon or Etsy listings, and your ads.",
    startTitle: "Digital marketing for online stores: where we’d start",
    startText:
      "Digital marketing for online sellers usually starts with the product page, then the ads.",
    name: "Online sellers",
    photo: "who-online",
    photoAlt: "A person packing a cardboard box for shipping",
    photoPosition: "50% 60%",
    reverse: true,
    cta: "Tell us what you sell",
    summary: "One clear catalog for your store and every marketplace you sell on.",
    title: "Shoppers can’t pick it up, so show them",
    intro:
      "Online, the photo is the product and the description is the salesperson. Get those right on every channel, then spend on ads.",
    questionsTitle: "What a shopper checks before paying",
    questionsText:
      "They often do it in under a minute, on a phone. Any question left open is a reason to go back.",
    checklist: "Shopper’s checklist",
    questions: [
      {
        question: "Is it what I think it is?",
        where: "Title and first photo",
        helps: "Plain product name, clean background",
      },
      {
        question: "Will it fit or suit me?",
        where: "Second and third photos",
        helps: "Something for scale, and real measurements",
      },
      {
        question: "What will it cost in the end?",
        where: "Next to the price",
        helps: "Delivery and taxes before the last step",
      },
      {
        question: "What if I don’t like it?",
        where: "Product page, not just the footer",
        helps: "A short, honest return policy",
      },
      {
        question: "Is this store real?",
        where: "Product page and About page",
        helps: "Real reviews, a real address, and a way to get in touch",
      },
    ],
    signs: [
      "Product pages get views but few orders",
      "You can’t tell which marketplace makes money after fees",
      "Every new customer costs more than the last",
      "Your store and your marketplaces say different things",
    ],
    start: [
      {
        title: "E-commerce and marketplaces",
        text: "Fix your best sellers first, then the rest.",
        href: "/services/ecommerce-marketplace-growth",
      },
      {
        title: "Websites",
        text: "A store of your own, where you set the rules.",
        href: "/services/web-creation",
      },
      {
        title: "Paid marketing",
        text: "Bring in shoppers once the page is ready.",
        href: "/services/paid-marketing",
      },
    ],
    faqs: [
      {
        question: "Do you work with small stores?",
        answer:
          "Yes. A small catalog is often easier to fix, because every product can get proper attention.",
      },
      {
        question: "Marketplace or my own store?",
        answer:
          "Many sellers use both. Marketplaces bring shoppers, and your own store gives you more control. Margins usually decide the balance.",
      },
      {
        question: "Do you sell traffic packages?",
        answer:
          "No. We’d rather fix what visitors see first, then bring in people who are likely to buy.",
      },
      {
        question: "Can you help us sell in another country?",
        answer:
          "We can adapt listings, ads, and pages for a new market. Shipping, duties, and product rules need to be checked with a specialist.",
      },
      {
        question: "Why do shoppers add to cart and then leave?",
        answer:
          "Often it’s a surprise at checkout, such as shipping costs, delivery time, or having to make an account. We look at your own numbers before we suggest a fix.",
      },
      {
        question: "What should I fix first in my online store?",
        answer:
          "Start with your best sellers. Check the photos, title, price, delivery details, and returns on those pages, because small fixes there reach the most shoppers.",
      },
      {
        question: "Can you guarantee more sales?",
        answer:
          "No. Product, price, stock, and competitors all play a part. We’ll tell you what we changed and what happened next.",
      },
    ],
    draftSubject: "My online store isn’t selling enough",
    draft: ["I sell… on…", "Orders are strongest on…", "The product I’d fix first is…"],
  },
  {
    slug: "local-business",
    metaTitle: "Digital Marketing for Local Businesses",
    metaDescription:
      "Be the one people find nearby. See what to fix on your map listing, your website, and your local ads, starting with the free things.",
    startTitle: "Digital marketing for local businesses: where we’d start",
    startText:
      "Digital marketing for local businesses usually starts with the map listing, then one clear page.",
    name: "Local businesses",
    photo: "svc-open",
    photoAlt: "An open sign hanging on a shop door",
    photoPosition: "50% 40%",
    cta: "Tell us about your business",
    summary: "Be easy to find nearby, easy to trust, and easy to contact.",
    title: "Be the one they find when they’re nearby",
    intro:
      "Someone close to you is searching right now. They want to know if you’re open, if you’re good, and how to reach you.",
    questionsTitle: "What a neighbor wants to know",
    questionsText: "Most of these answers can sit on your map listing and one good page.",
    checklist: "Neighbor’s checklist",
    questions: [
      {
        question: "Are they open now?",
        where: "Map listing",
        helps: "Correct hours, including holidays",
      },
      {
        question: "Where exactly is it?",
        where: "Map listing and contact page",
        helps: "A pin in the right place, plus parking or landmarks",
      },
      {
        question: "Are they any good?",
        where: "Reviews and photos",
        helps: "Recent photos and polite replies to reviews",
      },
      {
        question: "What will it cost?",
        where: "Service page",
        helps: "A starting price, or how you work it out",
      },
      {
        question: "How do I book or ask?",
        where: "Every page",
        helps: "One clear way to get in touch",
      },
    ],
    signs: [
      "Your hours or address differ from site to site",
      "People find a competitor two streets away",
      "Visitors can’t tell what you offer or what it costs",
      "Nobody counts the visits and calls that come from Google",
    ],
    start: [
      {
        title: "Search (SEO)",
        text: "Your map listing, local pages, and consistent details.",
        href: "/services/seo",
      },
      {
        title: "Websites",
        text: "One clear page can do a lot for a local business.",
        href: "/services/web-creation",
      },
      {
        title: "Paid marketing",
        text: "Small, local campaigns that only show nearby.",
        href: "/services/paid-marketing",
      },
    ],
    faqs: [
      {
        question: "We only serve one town. Is that too small?",
        answer:
          "No. A smaller area is often simpler, because you know exactly who you’re trying to reach.",
      },
      {
        question: "Do I need a new website?",
        answer:
          "Maybe not. If your current one is clear and works on a phone, we’d start with your map listing and details.",
      },
      {
        question: "Can you help us get more reviews?",
        answer:
          "We can help you ask real customers in a way that follows Google’s rules. We don’t buy, write, or filter reviews.",
      },
      {
        question: "Can we run ads just for our area?",
        answer:
          "Yes. Both Google and Meta let you choose a location, so you don’t pay to reach people who can’t visit.",
      },
      {
        question: "How do I show up on Google Maps?",
        answer:
          "Start with a free Google Business Profile. Add the right category, hours, photos, and address, then keep them up to date. Google also looks at distance and how well known you are.",
      },
      {
        question: "What should I do first if my budget is small?",
        answer:
          "Fix the free things. Correct your map listing, check that your phone number and hours match everywhere, and reply to your reviews.",
      },
      {
        question: "Can you guarantee a top spot on the map?",
        answer:
          "No. Google decides local results, and they change with where the person is standing. We can improve the details you control.",
      },
    ],
    draftSubject: "People nearby can’t find us",
    draft: ["We run a… in…", "Most customers find us through…", "I wish more people knew that…"],
  },
  {
    slug: "professional-services",
    metaTitle: "Digital Marketing for Professional Services",
    metaDescription:
      "Clients can’t test advice before they buy it. See how clear service pages, a real profile, and correct AI answers help them decide.",
    startTitle: "Digital marketing for professional services: where we’d start",
    startText:
      "Digital marketing for professional services usually starts with clear service pages and a real profile.",
    name: "Professional services",
    photo: "who-pro",
    photoAlt: "A person in a yellow sweater working on a laptop",
    photoPosition: "50% 50%",
    reverse: true,
    cta: "Tell us what you do",
    summary: "Turn what you know into something a client can judge before meeting you.",
    title: "Let people see how you think before they meet you",
    intro:
      "Clients can’t test advice before they buy it. Clear answers, a real background, and honest limits help them decide.",
    questionsTitle: "What a client weighs up first",
    questionsText:
      "They’re choosing a person as much as a service. Your site should make that easier.",
    checklist: "Client’s checklist",
    questions: [
      {
        question: "Do they handle cases like mine?",
        where: "Service pages",
        helps: "The situations you take on, and the ones you don’t",
      },
      {
        question: "Are they qualified?",
        where: "Profile page",
        helps: "Credentials, experience, and memberships you can verify",
      },
      {
        question: "How do they work?",
        where: "A short “how it works” page",
        helps: "What happens in the first meeting, and after it",
      },
      {
        question: "What will it cost?",
        where: "Service page",
        helps: "Your fee approach, even if you can’t give a number",
      },
      {
        question: "Will they listen?",
        where: "Articles and answers",
        helps: "Plain replies to the questions clients really ask",
      },
    ],
    signs: [
      "Your site says “trusted experts” and little else",
      "Referrals look you up and find very little",
      "Every service sounds the same",
      "The questions clients ask on the phone aren’t on the site",
    ],
    start: [
      {
        title: "Websites",
        text: "Clear service pages and a profile that sounds like you.",
        href: "/services/web-creation",
      },
      {
        title: "AI search (GEO)",
        text: "Correct facts, so AI tools describe you properly.",
        href: "/services/GEO",
      },
      {
        title: "Search (SEO)",
        text: "Useful answers people can find and share.",
        href: "/services/seo",
      },
    ],
    faqs: [
      {
        question: "We rely on referrals. Do we need a site at all?",
        answer:
          "People usually look you up even after a friend recommends you. A clear site helps that referral go through.",
      },
      {
        question: "Can you write for regulated professions?",
        answer:
          "We can draft in plain language. You, or your compliance team, should approve anything covered by professional rules.",
      },
      {
        question: "Can we use client stories?",
        answer:
          "Only with their permission, and in a form your profession allows. Otherwise, we can explain your process with made-up examples.",
      },
      {
        question: "Is a small practice too small for this?",
        answer: "No. A few good pages are often enough for a small practice.",
      },
      {
        question: "What should a professional services website include?",
        answer:
          "Who you help, what the first meeting is like, who will do the work, and how fees are set. People want to know those things before they write to you.",
      },
      {
        question: "Can clients find us through AI tools like ChatGPT?",
        answer:
          "They may. These tools draw on public information, so clear and matching facts on your site and profiles help. No one can promise that you’ll be mentioned.",
      },
      {
        question: "Do we have to post on LinkedIn every week?",
        answer:
          "No. A complete profile and one useful post a month can do more than a rushed schedule. Pick a pace you can keep.",
      },
    ],
    draftSubject: "Our site doesn’t show what we know",
    draft: [
      "We’re a… practice.",
      "Our best clients come to us for…",
      "Before they sign, they usually ask…",
    ],
  },
];

export const industryBySlug = Object.fromEntries(industries.map((item) => [item.slug, item]));
