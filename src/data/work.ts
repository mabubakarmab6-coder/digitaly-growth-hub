import type { TitledText } from "@/components/site/parts";
import type { ImageName } from "./images";

export const GEMS_GALLERY_LIVE_URL = "https://lapidary-lab-suite.vercel.app/";

export interface Project {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  name: string;
  title: string;
  intro: string;
  facts: { label: string; text: string }[];
  image: ImageName;
  imageAlt: string;
  imageRatio: string;
  /** Numbered marks on the picture, in percent, in the order of `choices`. */
  pins: { x: number; y: number }[];
  choices: TitledText[];
  goals: string[];
  unknown: string;
  /** Slug of the project linked at the end of the page. */
  next: string;
  live?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    slug: "digitalymarket",
    metaTitle: "DigitalyMarket Website: Design Choices Explained",
    metaDescription:
      "Why our own site opens with a question instead of a list of services, and the three decisions behind the design.",
    name: "DigitalyMarket",
    title: "A site that asks before it sells",
    intro:
      "Most agency sites open with a list of services. Ours opens with a question, because few owners arrive knowing which service they need.",
    facts: [
      { label: "For", text: "Our own business" },
      { label: "Visitors", text: "Business owners anywhere in the world" },
      { label: "Our part", text: "Research, writing, design, and build" },
      { label: "Tools", text: "ChatGPT, Codex, Claude, and Lovable, with our own review" },
      { label: "Status", text: "New design, 2026" },
    ],
    image: "dym-long",
    imageAlt:
      "DigitalyMarket homepage with the question What’s not working in your business and a job card",
    imageRatio: "16 / 8.7",
    pins: [
      { x: 9, y: 38 },
      { x: 54.4, y: 24 },
      { x: 54.4, y: 79 },
    ],
    choices: [
      {
        title: "One question",
        text: "The headline is about the visitor’s problem, so nobody has to translate marketing terms first.",
      },
      {
        title: "A card you can tick",
        text: "Pick as many problems as you like. The card suggests a sensible order to fix them.",
      },
      {
        title: "One way to reach us",
        text: "Every button opens the same short form, and a real person reads it.",
      },
    ],
    goals: [
      "Show real work and a real person early, and explain the process in plain words.",
      "Keep every claim something we can stand behind. That’s why past results are labeled as past jobs.",
    ],
    unknown:
      "How many visitors turn into conversations. The design is new, so we’ll measure it before we say anything about it.",
    next: "m-abubakar",
  },
  {
    slug: "m-abubakar",
    metaTitle: "M. Abubakar: Building a Founder’s Website",
    metaDescription:
      "How we built a personal website that shows past results next to the job they came from, for owners, recruiters, and partners.",
    name: "M. Abubakar",
    title: "Past results, with the job they came from",
    intro:
      "A personal site can easily turn into a list of adjectives. This one leads with work done in past roles, and names the employer each time.",
    facts: [
      { label: "For", text: "M. Abubakar, our founder" },
      { label: "Visitors", text: "Business owners, recruiters, and partners" },
      { label: "Our part", text: "Writing, design, and build" },
      { label: "Status", text: "Live" },
    ],
    image: "ma-long",
    imageAlt: "M. Abubakar’s personal website with a portrait and past results",
    imageRatio: "16 / 10",
    pins: [
      { x: 5, y: 24 },
      { x: 53, y: 87 },
      { x: 5, y: 69 },
    ],
    choices: [
      {
        title: "Says what he does",
        text: "The headline names the work. The line below names who it’s for.",
      },
      {
        title: "Numbers with a source",
        text: "Each figure sits next to the company and the marketplace it came from.",
      },
      {
        title: "Skills you can scan",
        text: "Tools and channels are stacked in one picture, so there’s no long paragraph to get through.",
      },
    ],
    goals: [
      "Help a visitor decide quickly whether his background fits their problem.",
      "Keep his own story separate from DigitalyMarket, while making it easy to move between the two.",
    ],
    unknown:
      "Whether the site brings better-matched inquiries. We’d need more time and more data to say so fairly.",
    next: "gemstone-gallery",
    live: { label: "Explore his live site", href: "https://mabubakar.digitalymarket.com/" },
  },
  {
    slug: "gemstone-gallery",
    metaTitle: "Gems Gallery: A Gemstone Manufacturer’s Website",
    metaDescription:
      "A three-page portfolio site for gemstone manufacturing. See how it answers what trade buyers ask first, and why it shows hands, not showrooms.",
    name: "Gems Gallery",
    title: "Trade buyers want to see the making",
    intro:
      "A three-page portfolio site for gemstone manufacturing. It skips the jewelry-ad look and shows the work itself.",
    facts: [
      { label: "For", text: "Gemstone manufacturing" },
      { label: "Visitors", text: "Wholesalers, jewelers, and other trade buyers" },
      { label: "Our part", text: "Structure, writing, design, and build" },
      { label: "Pages", text: "Home, Manufacturing, and About" },
      { label: "Status", text: "Independent portfolio project, online" },
    ],
    image: "gems",
    imageAlt: "Gems Gallery homepage with a hand shaping a rough stone",
    imageRatio: "16 / 8.7",
    pins: [
      { x: 3.5, y: 34 },
      { x: 3.5, y: 72 },
      { x: 53, y: 50 },
    ],
    choices: [
      {
        title: "Plain about what it is",
        text: "“Gemstone manufacturing” comes first, so a trade buyer knows they’re in the right place.",
      },
      {
        title: "Two clear choices",
        text: "See how the stones are made, or ask for a quote. Nothing else competes for attention.",
      },
      {
        title: "Hands, not showrooms",
        text: "The photo shows a stone being shaped. The site labels it as illustrative, which is only fair.",
      },
    ],
    goals: [
      "Answer what a trade buyer asks first: what you make, how you make it, and whether you take small or large orders.",
      "Keep it to three pages, so every page has a job.",
    ],
    unknown:
      "Sales or inquiry numbers. This is a portfolio project, and we don’t claim commercial results for it.",
    next: "SensyTalk",
    live: { label: "Explore the live site", href: GEMS_GALLERY_LIVE_URL },
  },
  {
    slug: "SensyTalk",
    metaTitle: "SensyTalk: A Messaging Platform Redesign",
    metaDescription:
      "A clearer first step for a busy messaging product. See what we changed in the SensyTalk redesign, and what we can’t measure until launch.",
    name: "SensyTalk",
    title: "One clear first step for a busy product",
    intro:
      "SensyTalk helps businesses handle customer messages. The product does a lot, so the redesign focuses on what a new visitor should do first.",
    facts: [
      { label: "For", text: "SensyTalk, a messaging platform" },
      { label: "Visitors", text: "Business owners comparing tools" },
      { label: "Our part", text: "Review, messaging, design system, and build" },
      { label: "Status", text: "Preview is ready. Launch is pending" },
    ],
    image: "sensytalk",
    imageAlt: "SensyTalk redesign homepage with a dark background and green headline",
    imageRatio: "16 / 8.7",
    pins: [
      { x: 19, y: 30 },
      { x: 27, y: 95 },
      { x: 33, y: 5 },
    ],
    choices: [
      {
        title: "Starts with the customer",
        text: "The headline is about where their customers already are, not about features.",
      },
      {
        title: "Try it or tour it",
        text: "A visitor can start a trial or look around first. Both choices sit side by side.",
      },
      {
        title: "A shorter menu",
        text: "Products and solutions are grouped, and the menu works properly on a phone.",
      },
    ],
    goals: [
      "Review the original site for unclear wording and unnecessary steps.",
      "Set up one consistent set of colors, buttons, and layouts, so new pages match the old ones.",
    ],
    unknown:
      "What it does for sign-ups. The new version hasn’t launched, so there’s nothing to measure yet. Product claims on the site are SensyTalk’s own.",
    next: "sehatcrunch",
    live: { label: "Try the preview", href: "https://sensytalk-redesign.vercel.app" },
  },
  {
    slug: "sehatcrunch",
    metaTitle: "SehatCrunch: A Demo Snack Store",
    metaDescription:
      "A demo online store for a made-up snack brand. See how product photos, one main button, and a short path to the cart work together.",
    name: "SehatCrunch",
    title: "A snack shelf that works like a store",
    intro:
      "We built this demo to show how a small food brand could sell online. The brand is made up, and the store says so at the top of the page.",
    facts: [
      { label: "For", text: "A demo of our own" },
      { label: "Visitors", text: "Shoppers, mostly on their phones" },
      { label: "Our part", text: "Concept, writing, design, and build" },
      { label: "Status", text: "Online as a demo. No real orders or payments" },
    ],
    image: "sehatcrunch",
    imageAlt: "SehatCrunch demo store homepage with a pouch of Aloo Bhujia",
    imageRatio: "16 / 8.7",
    pins: [
      { x: 3, y: 72 },
      { x: 60.5, y: 30 },
      { x: 26.5, y: 2.8 },
    ],
    choices: [
      {
        title: "One main button",
        text: "“Explore” is the strongest thing on the page after the headline.",
      },
      {
        title: "Pack and bowl together",
        text: "Shoppers see what they’re buying and what it looks like when it’s served.",
      },
      {
        title: "Honest from the top",
        text: "The first line says it’s a demo, so nobody tries to place a real order.",
      },
    ],
    goals: [
      "Show how product photos can share one style across a whole catalog.",
      "Keep the path short: shelf, product, cart.",
    ],
    unknown: "Anything about sales. It’s a demo, so there are no customers to count.",
    next: "digitalymarket",
    live: { label: "Browse the demo store", href: "https://sehatcrunch-website.vercel.app/" },
  },
];

export const projectBySlug = Object.fromEntries(projects.map((item) => [item.slug, item]));
