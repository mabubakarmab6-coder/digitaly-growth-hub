import type { FaqItem } from "@/lib/rich-text";
import type { LinkCard, TitledText } from "@/components/site/parts";
import type { ImageName } from "./images";

export interface ServicePageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  name: string;
  /** The name used in menus, page titles and structured data. */
  fullName: string;
  /** One sentence that says what the service is, for readers and answer engines. */
  definition: string;
  scopeTitle: string;
  /** Shown on the homepage: where we would start, and the link to the service page. */
  startNote: string;
  linkText: string;
  photo: ImageName;
  photoAlt: string;
  reverse?: boolean;
  /** The matching choice in the inquiry form, or "" when there is none. */
  inquiryService: string;
  cta: string;
  problem: string;
  includes: string;
  title: string;
  intro: string;
  signs: string[];
  scope: TitledText[];
  exampleTitle: string;
  exampleText: string;
  steps: TitledText[];
  limits: string;
  faqs: FaqItem[];
  draftSubject: string;
  draft: string[];
  related: LinkCard[];
}

/** The six services, in the order they appear on the site. */
export const services: ServicePageData[] = [
  {
    slug: "web-creation",
    metaTitle: "Website Design & Development Services",
    metaDescription:
      "Business websites, landing pages, and online stores built around what buyers ask. See how we work, what you’d get, and what we can’t promise.",
    startNote:
      "Say what you do in one line. Show proof early. Put one clear next step on every page.",
    linkText: "See how we build websites",
    fullName: "Website & E-commerce Development",
    scopeTitle: "What our website service covers",
    definition:
      "DigitalyMarket’s website service covers new business sites, landing pages, online stores, and redesigns, with the writing included.",
    name: "Websites",
    photo: "svc-web",
    photoAlt: "Hands typing on a laptop at a white desk",
    inquiryService: "Website",
    cta: "Ask about your website",
    problem: "Visitors arrive, look around, and leave without getting in touch.",
    includes: "New sites, landing pages, stores, and redesigns",
    title: "Your visitors should know what to do next",
    intro:
      "If people look around and leave, the page may be the problem, not the traffic. We make the offer clear, back it up, and give it one next step.",
    signs: [
      "People visit, but few get in touch",
      "The homepage could belong to any company in your field",
      "It looks fine on a laptop and awkward on a phone",
      "You’re embarrassed to share the link",
    ],
    scope: [
      {
        title: "Business sites and landing pages",
        text: "Written and built around the questions buyers ask.",
      },
      { title: "Online stores", text: "A clear path from the shelf to the checkout." },
      { title: "Redesigns", text: "Keep what works. Change what gets in the way." },
      {
        title: "Page reviews",
        text: "A list of fixes in order, if you’d rather make them yourself.",
      },
    ],
    exampleTitle: "The same company, two first screens",
    exampleText:
      "A made-up example. Nothing about the business changed. Only what the page says first.",
    steps: [
      {
        title: "Listen",
        text: "Who visits, what they ask, and what they need to see before they trust you.",
      },
      { title: "Write", text: "The words come first. Layout is easier once the message is right." },
      { title: "Build", text: "You see it on a phone and a laptop, and tell us what’s off." },
      {
        title: "Hand over",
        text: "You get the site, the logins, and a short note on how to update it.",
      },
    ],
    limits:
      "A clearer site can help more of the right people get in touch. We can’t promise a number, because price, demand, and timing matter too. We’ll agree on what to measure before we start.",
    faqs: [
      {
        question: "Do you write the words too?",
        answer:
          "Yes. You know the business, so we’ll ask questions and draft from your answers. You approve the final text.",
      },
      {
        question: "Can you fix my current site instead of rebuilding it?",
        answer: "Often, yes. If a few pages are the problem, we’ll suggest changing those first.",
      },
      {
        question: "Will I be able to update it myself?",
        answer:
          "We’ll agree on that before the build, so the tools we choose fit the person who’ll use them.",
      },
      {
        question: "Will it work on phones?",
        answer:
          "Yes. We design for phones and larger screens together, and check both before launch.",
      },
      {
        question: "What does a business website need first?",
        answer:
          "A clear line about what you do, proof that you can do it, and one obvious next step. We plan those three before anything else.",
      },
      {
        question: "How much does a website cost?",
        answer:
          "It depends on the number of pages, the content, and any store features. After we understand the job, you’ll get a written scope and quote before work starts.",
      },
      {
        question: "Will a new website hurt our Google rankings?",
        answer:
          "Any big change carries some risk. We list your current pages first, keep useful addresses, and redirect the ones that move. Rankings can still shift for a while.",
      },
    ],
    draftSubject: "My website isn’t bringing inquiries",
    draft: ["My website is…", "We sell…, mostly to…", "People visit, but they don’t…"],
    related: [
      {
        title: "Tracking and conversion",
        text: "Know whether the new page is doing better than the old one.",
        href: "/services/analytics-cro",
      },
      {
        title: "Search (SEO)",
        text: "Help people find the page once it’s worth finding.",
        href: "/services/seo",
      },
      {
        title: "See websites we’ve built",
        text: "Five of them, with the reasons behind each one.",
        href: "/work",
      },
    ],
  },
  {
    slug: "ecommerce-marketplace-growth",
    metaTitle: "E-commerce & Marketplace Growth Services",
    metaDescription:
      "Better titles, photos, and product pages for Amazon, Etsy, Flipkart, Meesho, and your own store. See a sample listing check.",
    startNote:
      "Fix titles, photos, and prices on your best sellers first. Then the rest of the catalog.",
    linkText: "See how we fix listings",
    fullName: "E-commerce & Marketplace Growth",
    scopeTitle: "What our marketplace service covers",
    definition:
      "DigitalyMarket’s marketplace service improves listings on Amazon, Etsy, Flipkart, and Meesho, and the product pages of your own store.",
    name: "E-commerce and marketplaces",
    photo: "svc-shop",
    photoAlt: "Red and green polished gemstones sorted into white bowls",
    reverse: true,
    inquiryService: "E-commerce / Marketplace",
    cta: "Ask about your listings",
    problem: "Your products are good, but the listings don’t show it yet.",
    includes: "Listings, photos, search terms, and account reviews",
    title: "Help shoppers find it, then feel sure about it",
    intro:
      "On a marketplace, the listing does the selling. We work on the title, photos, details, and price story, so the product gets a fair chance.",
    signs: [
      "Similar products outsell yours",
      "Shoppers view the product but don’t buy",
      "Returns say “not what I expected”",
      "You sell on several channels, and none of them match",
    ],
    scope: [
      {
        title: "Listings and catalog",
        text: "Titles, bullets, attributes, and categories that match how people search.",
      },
      {
        title: "Photos and product pages",
        text: "What to show first, and what to explain in a picture.",
      },
      { title: "Sponsored listings", text: "Ads for products that are ready to be seen." },
      {
        title: "Account reviews",
        text: "A look at account health, pricing, and stock across channels.",
      },
    ],
    exampleTitle: "One listing, marked up",
    exampleText:
      "A made-up example of the kind of edit we’d send you. We start with your best sellers, not the whole catalog.",
    steps: [
      {
        title: "Pick the products",
        text: "We choose a small group where better listings could matter most.",
      },
      { title: "Compare", text: "We look at what similar listings show, say, and charge." },
      { title: "Rewrite", text: "You check every fact before it goes live." },
      { title: "Review", text: "We compare views and orders, then decide what’s next." },
    ],
    limits:
      "Marketplaces decide their own rankings, fees, and rules, and those can change. We can’t guarantee a position, sales, or account decisions. We follow each marketplace’s rules, so we don’t use fake reviews or misleading claims.",
    faqs: [
      {
        question: "Which marketplaces do you work with?",
        answer:
          "Amazon, Etsy, Flipkart, and Meesho. If you sell somewhere else, ask. We’ll be clear about what we do and don’t know.",
      },
      {
        question: "Do you help with our own online store too?",
        answer:
          "Yes. Your store and your marketplaces have different rules, so we plan them separately and keep the product facts the same.",
      },
      {
        question: "Should we run ads right away?",
        answer:
          "Not always. If the listing isn’t clear yet, ads send people to a page that isn’t ready for them.",
      },
      {
        question: "Do you take product photos?",
        answer:
          "We plan the shots and edit what you have. If you need a new shoot, we’ll write the shot list for a photographer near you.",
      },
      {
        question: "Why aren’t my marketplace listings selling?",
        answer:
          "Common reasons are a title that misses the words buyers use, photos that leave questions open, or a price or delivery time that loses to the next listing. We check them in that order.",
      },
      {
        question: "Do you need access to our seller account?",
        answer:
          "Not to start. Public listing links are enough for a first look. If we work together, you can add us as a user with limited permissions, and you should never send a password.",
      },
      {
        question: "Can you guarantee that my listings will rank?",
        answer:
          "No. Each marketplace decides its own ranking, and other sellers change things too. We improve the parts you control and keep a record of what changed.",
      },
    ],
    draftSubject: "My products aren’t selling online",
    draft: ["I sell… on…", "My best seller is…", "What I don’t understand is…"],
    related: [
      {
        title: "Paid marketing",
        text: "Bring more shoppers once the listing is ready for them.",
        href: "/services/paid-marketing",
      },
      {
        title: "Websites",
        text: "Build a store of your own alongside the marketplaces.",
        href: "/services/web-creation",
      },
      {
        title: "For online sellers",
        text: "What shoppers look for before they buy.",
        href: "/industries/ecommerce",
      },
    ],
  },
  {
    slug: "paid-marketing",
    metaTitle: "Paid Marketing: Google & Meta Ads Management",
    metaDescription:
      "Find out what each customer costs you. We set up, test, and report on Google Ads and Meta Ads, and stop spending on the wrong searches.",
    startNote:
      "Check the tracking. Pause what isn’t earning its place. Then test one change at a time.",
    linkText: "See how we run ads",
    fullName: "Performance Marketing",
    scopeTitle: "What our paid marketing service covers",
    definition:
      "DigitalyMarket’s paid marketing service sets up and manages Google Ads and Meta Ads, and reports what each inquiry or sale costs.",
    name: "Paid marketing",
    photo: "svc-billboards",
    photoAlt: "Crowds and bright billboards in Times Square, New York",
    inquiryService: "Paid Marketing",
    cta: "Ask about your ads",
    problem: "You’re paying for clicks, and it’s hard to tell which ones became customers.",
    includes: "Google Ads and Meta Ads, from setup to reporting",
    title: "Know what each customer costs you",
    intro:
      "Clicks are easy to buy. We help you find out which ones turn into customers, and move the budget toward them.",
    signs: [
      "The spend goes up, and sales don’t",
      "Leads come in, but they’re not a good fit",
      "Nobody’s sure which campaign worked",
      "The same ads have been running for months",
    ],
    scope: [
      { title: "Google and Meta campaigns", text: "Setup, structure, and regular care." },
      { title: "Audience and offer", text: "Who should see the ad, and what it should promise." },
      {
        title: "Ads and testing",
        text: "One change at a time, so you know what made the difference.",
      },
      {
        title: "Budget and reporting",
        text: "What was spent, what came back, and what we’d do next.",
      },
    ],
    exampleTitle: "What people typed before they clicked",
    exampleText:
      "A made-up example for a company that sells steel brackets. The ads were fine. Half the budget was answering the wrong searches.",
    steps: [
      {
        title: "Check the tracking",
        text: "If sales aren’t counted properly, the ads can’t be judged fairly.",
      },
      { title: "Trim", text: "We pause what isn’t earning its place, and tell you why." },
      { title: "Test", text: "One new audience, message, or page at a time." },
      { title: "Report", text: "You see the cost for each real inquiry or sale, not just clicks." },
    ],
    limits:
      "Ad costs and results depend on competition, season, budget, and the platforms’ own systems. We can’t guarantee leads, sales, or a return. We’ll show you what we tried and what it cost.",
    faqs: [
      {
        question: "How much should I spend?",
        answer:
          "Start from what a customer is worth to you. We’ll suggest a test budget you can afford to learn from.",
      },
      {
        question: "Is the ad budget part of your fee?",
        answer: "No. You’d pay the ad platforms directly, and our fee is quoted separately.",
      },
      {
        question: "Which platforms do you use?",
        answer:
          "Mainly Google Ads and Meta Ads. The choice depends on how your customers look for you.",
      },
      {
        question: "How soon will I see something?",
        answer:
          "Ads can bring visitors within days. It takes longer to know what’s working, so we’ll agree on a fair test period first.",
      },
      {
        question: "Why are my ads getting clicks but no sales?",
        answer:
          "Usually the search terms are too broad, the page doesn’t match the ad, or sales aren’t being tracked. We check all three before changing the budget.",
      },
      {
        question: "Who owns the ad account?",
        answer:
          "You do. We work inside your account, so the history and data stay with you if we stop working together.",
      },
      {
        question: "Can you guarantee a return on ad spend?",
        answer:
          "No. Costs, competitors, and demand change. We agree on a test budget and a stopping point, so you know the most you’d spend to find out.",
      },
    ],
    draftSubject: "My ads cost more and bring in less",
    draft: ["We spend about… a month on…", "We’re trying to get…", "What I can’t tell is…"],
    related: [
      {
        title: "Tracking and conversion",
        text: "Make sure each inquiry and sale is counted once.",
        href: "/services/analytics-cro",
      },
      {
        title: "Websites",
        text: "Send people to a page that answers the ad.",
        href: "/services/web-creation",
      },
      {
        title: "What Is Paid Marketing?",
        text: "Our beginner’s guide to online advertising.",
        href: "/insights",
      },
    ],
  },
  {
    slug: "seo",
    metaTitle: "SEO Services: Search Engine Optimization",
    metaDescription:
      "SEO that starts with what your buyers type. Search research, clear pages, technical fixes, and local search, with no ranking guarantees.",
    startNote:
      "List what buyers type. Give each question its own clear page. Fix what blocks Google.",
    linkText: "See how we handle SEO",
    fullName: "Search Engine Optimization (SEO)",
    scopeTitle: "What our SEO service covers",
    definition:
      "DigitalyMarket’s SEO service helps your pages show up in Google’s unpaid results when buyers search for what you sell.",
    name: "Search (SEO)",
    photo: "svc-open",
    photoAlt: "An open sign hanging on a shop door",
    reverse: true,
    inquiryService: "SEO",
    cta: "Ask about your Google traffic",
    problem: "People search for what you sell and find someone else first.",
    includes: "Page structure, content, technical fixes, and local search",
    title: "Be the answer when someone searches",
    intro:
      "SEO starts with a simple question: what do your buyers type? Then each question gets a clear page, and Google gets no reason to skip it.",
    signs: [
      "Competitors show up, and you don’t",
      "You rank for your name and little else",
      "Blog posts bring readers, but not buyers",
      "You’ve changed the site, and traffic dropped",
    ],
    scope: [
      {
        title: "Search research",
        text: "What people type, how often, and what they want when they do.",
      },
      {
        title: "Pages and content",
        text: "One clear page for each question that matters to a buyer.",
      },
      {
        title: "Technical fixes",
        text: "Speed, indexing, broken links, and anything that blocks Google.",
      },
      {
        title: "Local search",
        text: "Your Business Profile, service areas, and consistent details.",
      },
    ],
    exampleTitle: "One question, one page",
    exampleText:
      "A made-up example of the map we’d build before writing anything. It shows where you’re already covered and where buyers find nothing.",
    steps: [
      {
        title: "Look",
        text: "We review Search Console, your pages, and what your buyers search for.",
      },
      {
        title: "Map",
        text: "Each important search gets one page, so your own pages don’t compete.",
      },
      {
        title: "Fix and write",
        text: "Technical problems first, then the pages with the clearest value.",
      },
      { title: "Watch", text: "We track searches, visits, and inquiries, and adjust." },
    ],
    limits:
      "No one can guarantee a #1 ranking. Google decides, and its results change often. SEO usually takes months, not days. We’ll use methods that follow Google’s guidelines and report the results either way.",
    faqs: [
      {
        question: "How long does SEO take?",
        answer:
          "Some technical fixes show up in weeks. New pages often take a few months to settle. It depends on your site and your competition.",
      },
      {
        question: "How is SEO different from GEO?",
        answer:
          "SEO is about search results. GEO is about how AI tools describe you. They share a lot of groundwork, so we often plan them together.",
      },
      {
        question: "Do you buy links?",
        answer:
          "No. Buying links to improve rankings goes against Google’s spam policies. We’d rather help you earn them.",
      },
      {
        question: "Do I need a blog?",
        answer:
          "Only if it answers something your buyers ask. A strong product or service page often comes first.",
      },
      {
        question: "What’s included in your SEO service?",
        answer:
          "Search research, page and content improvements, technical fixes, and local search. We agree on which of these you need first.",
      },
      {
        question: "Can you guarantee a #1 ranking on Google?",
        answer:
          "No, and nobody can. Google decides its own results. We can explain our reasoning, do the work with care, and report what happened.",
      },
      {
        question: "What do you need from us to start?",
        answer:
          "Your website address and a few words about what you sell. View access to Google Search Console helps, if you have it.",
      },
    ],
    draftSubject: "Customers can’t find us on Google",
    draft: [
      "My website is…",
      "I’d like people to find us when they search for…",
      "Right now they find…",
    ],
    related: [
      {
        title: "AI search (GEO)",
        text: "Get your facts right in AI answers too.",
        href: "/services/GEO",
      },
      {
        title: "Websites",
        text: "Fix the page before you send people to it.",
        href: "/services/web-creation",
      },
      { title: "What Is SEO?", text: "Our guide to how search works.", href: "/insights" },
    ],
  },
  {
    slug: "GEO",
    metaTitle: "GEO Services: Generative Engine Optimization",
    metaDescription:
      "Check what ChatGPT, Gemini, and Google’s AI answers say about your business, then correct the facts they rely on. See a sample answer log.",
    startNote:
      "Ask the AI tools what they say about you. Correct the facts on your site and profiles.",
    linkText: "See how we handle AI search",
    fullName: "Generative Engine Optimization (GEO)",
    scopeTitle: "What our GEO service covers",
    definition:
      "Generative Engine Optimization (GEO) helps AI tools such as ChatGPT, Gemini, and Google’s AI answers describe your business correctly.",
    name: "AI search (GEO)",
    photo: "svc-geo",
    photoAlt: "Hands holding a phone and typing a question",
    inquiryService: "GEO",
    cta: "Ask what AI says about you",
    problem: "AI answers get your business wrong, or leave it out.",
    includes: "Clear facts, sourced content, and regular checks",
    title: "Check what AI is saying about you",
    intro:
      "People now ask ChatGPT, Gemini, and Google’s AI answers for suggestions. We find out what those tools say about your business and help correct the facts they rely on.",
    signs: [
      "An AI answer describes your business wrongly",
      "Competitors get mentioned, and you don’t",
      "Your details differ from one site to another",
      "Your site makes claims without showing proof",
    ],
    scope: [
      {
        title: "Answer checks",
        text: "We ask the tools what your buyers would ask, and write down the replies.",
      },
      {
        title: "Clear facts",
        text: "What you do, where, for whom, and since when, stated plainly.",
      },
      {
        title: "Content with evidence",
        text: "Pages that explain, show sources, and are easy to quote.",
      },
      {
        title: "Machine-readable details",
        text: "Structured data that matches what’s on the page.",
      },
    ],
    exampleTitle: "We ask, then we write it down",
    exampleText:
      "A made-up example. Answers change from day to day, so we ask more than once and note the date.",
    steps: [
      { title: "Ask", text: "We collect the questions buyers ask and record what AI tools say." },
      { title: "Compare", text: "We check each answer against the facts you confirm." },
      { title: "Correct", text: "We fix your site first, then the profiles you control." },
      { title: "Ask again", text: "We repeat the same questions later and note what changed." },
    ],
    limits:
      "AI companies decide what their tools say, and answers can vary from person to person. No agency can guarantee that you’ll be mentioned or quoted. We can make the facts about you clearer and easier to verify.",
    faqs: [
      {
        question: "What do generative engine optimization services include?",
        answer:
          "Ours cover four things: checking what AI tools say about you, making your facts clear, publishing content people can verify, and repeating the checks. You can start with the first check alone.",
      },
      {
        question: "How much do GEO services cost?",
        answer:
          "It depends on how many questions we check, how much needs correcting, and how often you want it repeated. You’ll get a written scope and quote before any work starts.",
      },
      {
        question: "What does GEO stand for?",
        answer:
          "Generative Engine Optimization. In plain words, it means helping AI tools find correct information about your business.",
      },
      {
        question: "Is GEO replacing SEO?",
        answer:
          "No. Clear, trustworthy pages help with both. Most people still use regular search as well.",
      },
      {
        question: "Can you remove a wrong AI answer?",
        answer:
          "Not directly. We can correct the sources you control and use the feedback options the tools offer.",
      },
      {
        question: "How do you measure it?",
        answer:
          "We keep a dated log of the same questions, along with any visits we can see coming from AI tools. It’s a guide, not an exact score.",
      },
      {
        question: "Which AI tools do you check?",
        answer:
          "ChatGPT, Gemini, and Google’s AI answers to begin with. If your customers use another one, tell us and we’ll add it to the log.",
      },
      {
        question: "Can you guarantee that AI tools will recommend us?",
        answer:
          "No. Each tool picks its own sources, and its answers change. We make your facts clear, consistent, and easy to check.",
      },
      {
        question: "Do I need an llms.txt file?",
        answer:
          "It’s optional. Google says its AI features don’t need one. Clear pages and correct facts matter far more.",
      },
    ],
    draftSubject: "AI answers get my business wrong",
    draft: ["My business is…", "I asked… and it said…", "What it should say is…"],
    related: [
      {
        title: "Search (SEO)",
        text: "The groundwork that helps with both.",
        href: "/services/seo",
      },
      {
        title: "For professional services",
        text: "Show what you know, so people can judge it.",
        href: "/industries/professional-services",
      },
      { title: "What Is GEO?", text: "Our beginner’s guide to AI search.", href: "/insights" },
    ],
  },
  {
    slug: "analytics-cro",
    metaTitle: "Analytics, Tracking & CRO Services",
    metaDescription:
      "GA4 and Tag Manager set up around real outcomes, plus conversion rate optimization that finds the step where people leave your site.",
    startNote:
      "Agree on what counts as a result. Count it once. Then look at where people drop off.",
    linkText: "See how we set up tracking",
    fullName: "Analytics, Tracking & CRO",
    scopeTitle: "What our tracking and CRO service covers",
    definition:
      "DigitalyMarket’s tracking service sets up Google Analytics 4 and Tag Manager. Conversion rate optimization (CRO) then finds the step where people leave.",
    name: "Tracking and conversion",
    photo: "svc-track",
    photoAlt: "Papers, a pen, and a calculator on a white table",
    reverse: true,
    inquiryService: "",
    cta: "Ask about your numbers",
    problem: "Each report tells a different story, so every decision feels like a guess.",
    includes: "Analytics setup, funnel reviews, and testing",
    title: "One set of numbers you can trust",
    intro:
      "When every report says something different, people argue about the numbers instead of using them. We agree on what counts, count it once, and find where people drop off.",
    signs: [
      "Google, Meta, and your sales sheet disagree",
      "You can’t say where last month’s customers came from",
      "Reports are long, and nobody acts on them",
      "You keep adding traffic to a page that isn’t working",
    ],
    scope: [
      {
        title: "Tracking setup",
        text: "Google Analytics 4 and Tag Manager, set up around real outcomes.",
      },
      { title: "What counts", text: "A short written list of the actions that matter to you." },
      { title: "Drop-off reviews", text: "Where people leave, and the likely reasons." },
      {
        title: "Tests and reports",
        text: "One change at a time, with a report you can read in five minutes.",
      },
    ],
    exampleTitle: "Find the step where people leave",
    exampleText:
      "A made-up month for a small service business. The visits look low, but that isn’t the problem to fix first.",
    steps: [
      { title: "Agree", text: "What counts as a result, in words your whole team would use." },
      { title: "Check", text: "We test every tag and compare it with your actual sales." },
      {
        title: "Clean up",
        text: "We remove double counting and fill the gaps, with consent settings respected.",
      },
      { title: "Improve", text: "We pick the weakest step, change one thing, and compare." },
    ],
    limits:
      "No tracking setup sees everything. Privacy choices, ad blockers, and people who switch devices all leave gaps. We’ll tell you what’s measured, what’s estimated, and what isn’t known.",
    faqs: [
      {
        question: "Will you replace what we have?",
        answer: "Only if we need to. We’ll check what works first, and fix or remove the rest.",
      },
      {
        question: "Is this legal under privacy rules?",
        answer:
          "Rules differ by country. We set up tracking to respect consent choices, and suggest you ask a lawyer about your own obligations.",
      },
      {
        question: "Do I need special software?",
        answer:
          "Usually not. Google Analytics 4, Tag Manager, and Search Console are free for most small businesses.",
      },
      {
        question: "Can you prove which ad caused a sale?",
        answer:
          "Not every time. Reports are good evidence, not perfect proof. We’ll show you how confident we are.",
      },
      {
        question: "What does conversion rate optimization mean?",
        answer:
          "It means helping more of your current visitors take the next step, like buying or getting in touch. You find where people leave, fix that step, and compare before and after.",
      },
      {
        question: "Why don’t my reports match each other?",
        answer:
          "Each tool counts in its own way and gives credit differently. We pick one source for each question, so your team stops comparing numbers that were never meant to match.",
      },
      {
        question: "How much traffic do I need for A/B testing?",
        answer:
          "More than most small sites have. With fewer visitors, we’d fix clear problems first and compare results over time, rather than run a test that can’t give a fair answer.",
      },
    ],
    draftSubject: "I can’t tell what’s working",
    draft: [
      "We use… to track results.",
      "The numbers that don’t match are…",
      "I’d like to be able to answer…",
    ],
    related: [
      {
        title: "Paid marketing",
        text: "Spend with numbers you can rely on.",
        href: "/services/paid-marketing",
      },
      {
        title: "Websites",
        text: "Fix the step where people leave.",
        href: "/services/web-creation",
      },
      {
        title: "How Does Digital Marketing Work?",
        text: "Our step-by-step guide.",
        href: "/insights",
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((item) => [item.slug, item]));
