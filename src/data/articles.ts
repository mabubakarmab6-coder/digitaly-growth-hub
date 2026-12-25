import type { FaqItem } from "@/lib/rich-text";
import type { ImageName } from "./images";

export type ArticleBlock =
  | { type: "heading" | "subheading" | "text" | "note"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface Article {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  shortTitle: string;
  teaser: string;
  crumb: string;
  lead: string;
  image: ImageName;
  imageAlt: string;
  /** Dates as YYYY-MM-DD. `modified` is also the page's date in the sitemap. */
  published: string;
  modified: string;
  blocks: ArticleBlock[];
  faqs?: FaqItem[];
  related: string[];
  ask: { title: string; text: string; cta: string };
}

/** The nine guides. Text supports **bold** and [links](/path). */
export const articles: Article[] = [
  {
    slug: "what-is-digital-marketing",
    metaTitle: "What Is Digital Marketing? Meaning & How It Works",
    metaDescription:
      "What digital marketing is in plain terms, the four jobs it does, which channels fit your business, and what to measure first.",
    title: "What Is Digital Marketing? Meaning and How It Works",
    shortTitle: "What Is Digital Marketing?",
    teaser: "The four jobs it does, and which channels fit you.",
    crumb: "Digital marketing",
    lead: "Most owners don’t struggle with the idea. They struggle with what to do about it.",
    image: "ins-market",
    imageAlt: "Two people comparing gourds at a farmers market",
    published: "2026-08-05",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "You’ve been told to be on Instagram, run Google Ads, and fix your SEO, often by different people, all at once. Some of it works. Much of it doesn’t, and it’s hard to tell which is which. This guide explains what digital marketing is in plain business terms, and how to choose what deserves your time and money.",
      },
      {
        type: "note",
        text: "Digital marketing is the system that turns online attention into revenue. Get found, earn trust, convert, bring people back, and measure all four.",
      },
      { type: "heading", text: "What it means" },
      {
        type: "text",
        text: "Digital marketing means promoting and selling products or services through digital channels: search engines, websites, social media, marketplaces, email, and online ads. You’ll also hear it called online marketing or internet marketing.",
      },
      {
        type: "text",
        text: "It isn’t a single tactic. A beautiful Instagram page with no website, or a website nobody can find, isn’t a system. It’s a gap.",
      },
      { type: "heading", text: "How it works" },
      { type: "text", text: "Every healthy setup does four jobs, in order:" },
      {
        type: "table",
        head: ["Job", "What it means", "Typical channels"],
        rows: [
          [
            "**Get found**",
            "The right people discover you when they need what you sell",
            "SEO, Google Ads, social media, marketplaces",
          ],
          [
            "**Earn trust**",
            "They see enough proof to take you seriously",
            "Website, reviews, content, case studies",
          ],
          [
            "**Convert**",
            "They take a clear next step: inquire, call, book, or buy",
            "Landing pages, checkout, email",
          ],
          [
            "**Bring them back**",
            "Customers return, buy again, and refer others",
            "Email, remarketing, loyalty offers",
          ],
        ],
      },
      {
        type: "text",
        text: "Under all four sits tracking. Without [proper tracking](/services/analytics-cro), you’re spending money on guesses. And if one job is broken, the others can’t cover for it. More traffic won’t fix [a website that fails to earn trust](/services/web-creation). For the step-by-step version, read [how digital marketing works](/insights/how-does-digital-marketing-work).",
      },
      { type: "heading", text: "What it includes" },
      {
        type: "list",
        items: [
          "**[SEO](/insights/what-is-seo)**: improving your site so it can rank in unpaid search results.",
          "**[GEO](/insights/what-is-generative-engine-optimization)**: making your business clear and credible enough to be used in AI answers.",
          "**[Paid marketing](/insights/what-is-paid-marketing)**: ads on Google, Meta, YouTube, and marketplaces.",
          "**Social media**: building familiarity where your buyers already spend time.",
          "**Content**: articles, videos, and case studies that answer buyers’ questions.",
          "**Email and messaging**: staying in touch with leads and past customers.",
          "**[E-commerce and marketplaces](/insights/what-is-ecommerce-marketing)**: selling through your own store and on sites such as Amazon and Etsy.",
        ],
      },
      { type: "heading", text: "Which channels fit you" },
      {
        type: "text",
        text: "There’s no single best channel. The right mix depends on how your customers buy.",
      },
      {
        type: "table",
        head: ["Business", "How customers buy", "Try first"],
        rows: [
          [
            "[Online sellers](/industries/ecommerce)",
            "Browse, compare, and buy, often on a phone",
            "Marketplaces, Meta Ads, Google Shopping",
          ],
          [
            "[Manufacturers and B2B](/industries/manufacturing-b2b)",
            "Research suppliers, compare, then inquire",
            "Website, SEO, LinkedIn, Google Ads",
          ],
          [
            "[Local businesses](/industries/local-business)",
            "Search nearby, check reviews, then visit",
            "Google Business Profile, local SEO",
          ],
          [
            "[Professional services](/industries/professional-services)",
            "Look for expertise and trust first",
            "Content, SEO, LinkedIn, GEO",
          ],
        ],
      },
      {
        type: "text",
        text: "Paid channels are quick to start and stop when the budget does. Organic channels take longer and can keep working after the work is done. Most businesses end up using some of both.",
      },
      { type: "heading", text: "Three questions to start with" },
      {
        type: "list",
        ordered: true,
        items: [
          "**What exactly do we want?** “30 qualified inquiries a month” is a goal. “More visibility” isn’t.",
          "**What is a customer worth to us?** It tells you how much you can afford to pay for a lead or a sale.",
          "**Which two or three channels match how our customers buy?** Start there, learn what works, then expand.",
        ],
      },
      { type: "heading", text: "A practical example" },
      {
        type: "text",
        text: "Picture a gemstone manufacturer that has sold through personal contacts for years. New buyers can’t find it online. A focused plan might look like this:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Build a fast, clear website that shows the range, the process, and how to request a quote.",
          "Write pages for the searches trade buyers make, such as “wholesale gemstones.”",
          "Run search ads for those same terms while the organic pages build up.",
          "Share production videos and photos where buyers check a supplier’s credibility.",
          "Track every inquiry by source, then move budget toward the ones that become orders.",
        ],
      },
      {
        type: "text",
        text: "It’s an example, not a client’s results. The same thinking shaped [Gems Gallery](/work/gemstone-gallery), our portfolio project for this kind of business.",
      },
      { type: "heading", text: "What to measure" },
      {
        type: "table",
        head: ["Business question", "What to look at"],
        rows: [
          [
            "Are the right people finding us?",
            "Visitors by source, and rankings for buying searches",
          ],
          ["Is the site convincing them?", "Conversion rate: the share who inquire or buy"],
          ["What does a new customer cost?", "Cost per lead and customer acquisition cost"],
          ["Are our ads paying off?", "Return on ad spend, checked against profit"],
          ["Do customers come back?", "Repeat purchases and customer lifetime value"],
        ],
      },
      { type: "heading", text: "What holds growth back" },
      {
        type: "text",
        text: "These get in the way more often than a small budget does: no tracking, an unclear website, too many channels at once, work that starts and stops, and inquiries nobody follows up on. AI tools can speed up the work, but they can’t choose the goal for you.",
      },
      {
        type: "text",
        text: "If a few sound familiar, you’re in good company. Fixing them in the right order is most of the job.",
      },
    ],
    faqs: [
      {
        question: "What is digital marketing in simple words?",
        answer:
          "It’s promoting your business online so the right customers find you, trust you, and buy from you.",
      },
      {
        question: "What does a digital marketing company do?",
        answer:
          "It plans and runs online marketing for other businesses. That usually covers the website, SEO, paid ads, content, and tracking, starting with a look at what’s working and what isn’t.",
      },
      {
        question: "Is it worth it for a small business?",
        answer:
          "It can be, when it’s focused. A clear goal, a good website, and two or three well-chosen channels can work on a modest budget.",
      },
      {
        question: "How much should a business spend?",
        answer:
          "There’s no fixed figure. Start from what a customer is worth to you and what you can afford to pay per lead. Then test, and spend more on what works.",
      },
      {
        question: "How long does it take to show results?",
        answer:
          "Ads can bring visitors within days. SEO and content usually take months. Nobody can promise an exact date.",
      },
      {
        question: "Do I need a website if I’m already on social media?",
        answer:
          "In most cases, yes. It’s the one place you control, and many buyers check it before they get in touch.",
      },
      {
        question: "Should I hire an agency or do it in-house?",
        answer:
          "Either can work. Some businesses bring in help to set up the strategy, tracking, and campaigns, then run the routine work themselves.",
      },
      {
        question: "What is GEO, and does my business need it?",
        answer:
          "Generative Engine Optimization helps AI tools find and describe your business correctly. If your buyers research online, it’s worth getting the basics right.",
      },
    ],
    related: ["how-does-digital-marketing-work", "what-is-seo", "what-is-paid-marketing"],
    ask: {
      title: "Which of the four jobs is weakest for you?",
      text: "Tell us your best guess. We’ll tell you if we see it the same way.",
      cta: "Send us your guess",
    },
  },
  {
    slug: "how-does-digital-marketing-work",
    metaTitle: "How Does Digital Marketing Work? Step by Step",
    metaDescription:
      "How digital marketing works, step by step: from the first click to the first sale, and how to tell which step needs fixing.",
    title: "How Does Digital Marketing Work? A Step-by-Step Guide for Businesses",
    shortTitle: "How Does Digital Marketing Work?",
    teaser: "What happens between a first click and a first sale.",
    crumb: "How it works",
    lead: "Posts, ads, and emails are the visible parts. This is the system underneath them.",
    image: "ins-how",
    imageAlt: "An open spiral notebook with ruled pages",
    published: "2026-09-24",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "Digital marketing works by connecting a business with the right people, then guiding them from discovering it to doing something that matters: asking for a quote, booking, buying, or coming back. If you want the definition first, start with [what digital marketing is](/insights/what-is-digital-marketing).",
      },
      {
        type: "note",
        text: "Start with the business goal. Learn who you’re talking to. Pick a few channels. Send people somewhere useful. Measure, fix, repeat.",
      },
      { type: "heading", text: "The basic process" },
      {
        type: "table",
        head: ["Stage", "The question it answers"],
        rows: [
          ["**Goal**", "What does the business need?"],
          ["**Audience**", "Who are we trying to reach?"],
          ["**Strategy and channels**", "Where, and with what message?"],
          ["**Traffic**", "Are the right people arriving?"],
          ["**Experience**", "Does the site help them decide?"],
          ["**Conversion**", "Do they take the next step?"],
          ["**Measurement**", "What happened, and why?"],
          ["**Improvement**", "What do we change next?"],
        ],
      },
      { type: "heading", text: "1. Start with the business goal" },
      {
        type: "text",
        text: "Begin with the business problem, not a platform. You might need qualified leads, more online sales, a new market, or more repeat orders. Each one calls for a different plan.",
      },
      { type: "heading", text: "2. Understand your audience" },
      { type: "text", text: "Once the goal is clear, get to know the people behind it:" },
      {
        type: "list",
        items: [
          "What problem are they trying to solve?",
          "What do they type into a search box?",
          "What makes them buy now rather than later?",
          "What worries them?",
          "What makes them trust a business?",
        ],
      },
      { type: "heading", text: "3. Build the strategy" },
      {
        type: "text",
        text: "A digital marketing strategy connects your goal to your customer’s path. It covers who you’re after, what you’ll say, which channels you’ll use, what you’ll spend, and how you’ll judge it. [SEO](/insights/what-is-seo), [paid marketing](/insights/what-is-paid-marketing), content, and [GEO](/insights/what-is-generative-engine-optimization) can all belong in it, as long as they serve the same goal.",
      },
      { type: "heading", text: "4. Choose channels and messages" },
      {
        type: "text",
        text: "No business needs every channel. Choose the few your buyers already use. Then match the message to the moment: someone who has just noticed a problem needs different information from someone comparing two quotes.",
      },
      { type: "heading", text: "5. Attract the right traffic" },
      {
        type: "text",
        text: "Visitors can come from search, ads, social media, marketplaces, referrals, and AI answers. More isn’t always better. A few hundred people who need what you sell can be worth more than thousands who don’t.",
      },
      { type: "heading", text: "6. Give visitors a useful page" },
      {
        type: "text",
        text: "When people arrive, they’re asking whether they’re in the right place, whether you can solve their problem, whether they can trust you, and what to do next. Clear pages, honest proof, speed, and an obvious next step answer those questions. That’s the heart of [our website work](/services/web-creation).",
      },
      { type: "heading", text: "7. Turn visits into action" },
      {
        type: "text",
        text: "A conversion is the step you want a visitor to take. The path looks different for each business:",
      },
      {
        type: "table",
        head: ["Business", "A typical path"],
        rows: [
          ["Online store", "Visit, product, cart, checkout, purchase"],
          ["Service business", "Visit, service page, inquiry, conversation, customer"],
          ["B2B supplier", "Research, comparison, inquiry, quote, customer"],
        ],
      },
      {
        type: "text",
        text: "Many people won’t act on the first visit, so think of it as a journey instead of a single ad. Our guides to [e-commerce marketing](/insights/what-is-ecommerce-marketing) and [e-commerce growth](/insights/what-is-ecommerce-growth) go further.",
      },
      { type: "heading", text: "8. Measure, then find the cause" },
      {
        type: "text",
        text: "Useful numbers include leads, conversion rate, cost per lead, revenue, and repeat purchases. Clicks alone don’t tell the full story. Look for the cause before you change the tactic:",
      },
      {
        type: "table",
        head: ["What you see", "Where to look"],
        rows: [
          ["Plenty of visits, few inquiries", "Page relevance, trust, and the next step"],
          ["Plenty of clicks, expensive customers", "Targeting, the ad, the offer, and tracking"],
          ["Good first orders, few repeats", "The product experience and follow-up"],
        ],
      },
      { type: "heading", text: "9. Keep improving" },
      {
        type: "text",
        text: "Digital marketing is a loop: plan, do, measure, improve. You can adjust the audience, the message, the page, or the budget. Change one thing at a time where you can, so you know what made the difference. [Performance marketing](/insights/what-is-performance-marketing) covers that mindset.",
      },
      { type: "heading", text: "How the channels work together" },
      {
        type: "text",
        text: "A customer might search for a problem, read an article, see an ad a week later, come back to compare, and then write to you. Several channels helped. Judging each one on its own can hide that.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Starting with a platform instead of a goal",
          "Chasing traffic, likes, or followers for their own sake",
          "Sending paid visitors to a weak page",
          "Trying to be everywhere",
          "Making decisions without measurement",
          "Expecting every channel to work right away",
        ],
      },
    ],
    faqs: [
      {
        question: "How does digital marketing work step by step?",
        answer:
          "Set a goal, learn who you’re trying to reach, choose a few channels, and send people to a useful page. Then measure what happened and fix the weakest step.",
      },
      {
        question: "What is an example of digital marketing?",
        answer:
          "A bakery writes a clear page about birthday cakes, shows up when someone nearby searches for one, and takes the order through a short form. The page, the search result, and the form are all digital marketing.",
      },
      {
        question: "How long does digital marketing take to work?",
        answer:
          "Ads can bring visitors within days. Search and content usually take months. Judging any of them fairly takes enough visits to see a pattern.",
      },
      {
        question: "Which channel should I start with?",
        answer:
          "Start where your buyers already look. If they search for what you sell, begin with search. If they don’t know it exists yet, ads or social media may suit you better.",
      },
      {
        question: "Can I do digital marketing myself?",
        answer:
          "Yes, especially at the start. You know your customers best. Many owners handle the website text and map listing, and ask for help with ads, tracking, or technical fixes.",
      },
      {
        question: "How do I know if it’s working?",
        answer:
          "Pick one outcome before you begin, such as quote requests or orders. Compare it before and after, and be careful about crediting one channel for everything.",
      },
      {
        question: "How much should a small business spend?",
        answer:
          "There’s no single right number. Work back from what a customer is worth to you, then test with an amount you can afford to lose while you learn.",
      },
    ],
    related: [
      "what-is-digital-marketing",
      "what-is-paid-marketing",
      "what-is-performance-marketing",
    ],
    ask: {
      title: "Where does your process break down?",
      text: "Tell us which step feels stuck. We’ll suggest where to look first.",
      cta: "Tell us where it’s stuck",
    },
  },
  {
    slug: "what-is-ecommerce-marketing",
    metaTitle: "What Is E-Commerce Marketing? A Plain Guide",
    metaDescription:
      "What e-commerce marketing is, how shoppers find an online store, what helps them buy, and what brings them back.",
    title: "What Is E-Commerce Marketing? Strategies to Drive Online Sales",
    shortTitle: "What Is E-Commerce Marketing?",
    teaser: "How shoppers find a store, and what brings them back.",
    crumb: "E-commerce marketing",
    lead: "A great product still needs to be found, trusted, and remembered.",
    image: "who-online",
    imageAlt: "A person packing a cardboard box for shipping",
    published: "2026-08-08",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "E-commerce marketing is the work of bringing shoppers to your online store, helping them buy, and giving them a reason to come back. It covers what happens on your site and everywhere else your customers shop.",
      },
      {
        type: "note",
        text: "Bring the right shoppers in. Make buying easy. Then stay in touch, because the second sale often costs less than the first.",
      },
      { type: "heading", text: "The main channels" },
      { type: "subheading", text: "Search engine optimization (SEO)" },
      {
        type: "text",
        text: "SEO helps your product and category pages show up when people search for what you sell. It takes keyword research, clear titles, useful descriptions, and pages that load quickly. Read [what e-commerce SEO is](/insights/what-is-ecommerce-seo) for a closer look.",
      },
      { type: "subheading", text: "Paid ads" },
      {
        type: "text",
        text: "Google Shopping and Meta ads put products in front of chosen audiences. [Paid marketing](/services/paid-marketing) is quick to start and easy to measure, but the clicks stop when the budget does.",
      },
      { type: "subheading", text: "Email marketing" },
      {
        type: "text",
        text: "Welcome emails, cart reminders, and follow-ups bring back people who already know you. Ask permission first, and make it easy to unsubscribe.",
      },
      { type: "subheading", text: "Marketplace listings" },
      {
        type: "text",
        text: "If you sell on Amazon, Etsy, or another marketplace, your titles, photos, and reviews do much of the selling. [Improving your listings](/services/ecommerce-marketplace-growth) helps shoppers find and choose you there.",
      },
      { type: "heading", text: "The shopper’s journey" },
      {
        type: "table",
        head: ["Stage", "What they’re doing", "What helps"],
        rows: [
          ["**Awareness**", "Finding out you exist", "Social posts, content, search"],
          ["**Consideration**", "Comparing you with others", "Reviews, clear photos, reminder ads"],
          [
            "**Purchase**",
            "Deciding whether to pay",
            "Honest pricing, delivery details, a simple checkout",
          ],
          [
            "**Return**",
            "Thinking about buying again",
            "Follow-up emails, loyalty offers, good service",
          ],
        ],
      },
      { type: "heading", text: "Why it’s worth doing" },
      {
        type: "text",
        text: "Shoppers have plenty of choices. Good marketing can lower what you pay to win each customer and raise what each customer is worth to you over time. Those two numbers decide how much room you have to grow.",
      },
      { type: "heading", text: "Where to start" },
      {
        type: "list",
        ordered: true,
        items: [
          "Check that you can trust your sales tracking.",
          "Fix the product pages that already get visitors.",
          "Choose one way to bring people in and one way to bring them back.",
          "Review the numbers after a few weeks, then decide what’s next.",
        ],
      },
      {
        type: "text",
        text: "There’s no one-size-fits-all plan. Test, look at the results, and keep what earns its place.",
      },
    ],
    faqs: [
      {
        question: "What is e-commerce marketing in simple words?",
        answer: "It’s how an online store finds shoppers, helps them buy, and brings them back.",
      },
      {
        question: "What are the main types of e-commerce marketing?",
        answer:
          "Search, paid ads, email, social media, and marketplace listings. Most stores do well with two or three, not all five.",
      },
      {
        question: "Which channel is best for a new online store?",
        answer:
          "If people already search for your product, start with search and shopping ads. If they don’t, show the product on social media first. Test one at a time so you know what worked.",
      },
      {
        question: "Why does my store get traffic but no sales?",
        answer:
          "The usual causes are the wrong visitors, a product page that leaves questions open, or a surprise at checkout. Check where people leave before you change the ads.",
      },
      {
        question: "Is email marketing still worth it?",
        answer:
          "For many stores, yes. It reaches people who already know you. Send it only to people who agreed, and make it easy to stop.",
      },
      {
        question: "How much should an online store spend on marketing?",
        answer:
          "Start from your margin. If a customer brings you $20 in profit, spending $25 to win them only makes sense when they come back.",
      },
      {
        question: "Do I need my own website if I sell on a marketplace?",
        answer:
          "Not on day one. A marketplace is a quick way to test demand. Your own store gives you more control over the brand and the customer relationship.",
      },
    ],
    related: ["what-is-ecommerce-growth", "what-is-ecommerce-seo", "what-is-paid-marketing"],
    ask: {
      title: "Where do your shoppers drop off?",
      text: "Tell us about the store and what you’ve noticed. A best guess is fine.",
      cta: "Tell us about your store",
    },
  },
  {
    slug: "what-is-ecommerce-growth",
    metaTitle: "What Is E-Commerce Growth? How to Scale a Store",
    metaDescription:
      "What e-commerce growth means, what to fix before you spend more, and how to grow a store without losing your margin.",
    title: "What Is E-Commerce Growth? Scaling Your Online Store",
    shortTitle: "What Is E-Commerce Growth?",
    teaser: "What to fix before you try to get bigger.",
    crumb: "E-commerce growth",
    lead: "Getting bigger is easier once the store you have works well.",
    image: "svc-shop",
    imageAlt: "Red and green polished gemstones sorted into white bowls",
    published: "2026-08-12",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "E-commerce growth means improving every part of an online store, from the first visit to delivery and the next order. [E-commerce marketing](/insights/what-is-ecommerce-marketing) brings people in. Growth looks at the whole business.",
      },
      {
        type: "note",
        text: "Sales depend on three things: how many people visit, how many buy, and how much they spend. Small gains in each add up.",
      },
      { type: "heading", text: "Three numbers that drive sales" },
      {
        type: "table",
        head: ["Number", "What it means"],
        rows: [
          ["**Traffic**", "How many people visit your store"],
          ["**Conversion rate**", "The share of visitors who buy"],
          ["**Average order value**", "How much a typical order is worth"],
        ],
      },
      {
        type: "text",
        text: "Multiply the three and you get your sales. For example, 10,000 visits at a 2% conversion rate and a $40 average order comes to $8,000. Raise the conversion rate to 2.5%, and the same traffic brings in $10,000.",
      },
      { type: "heading", text: "Ways to grow" },
      { type: "subheading", text: "1. Help more visitors buy" },
      {
        type: "text",
        text: "Before you pay for more traffic, look at the pages you have. Faster loading, better photos, honest reviews, and a shorter checkout often help. This is called [conversion optimization](/services/analytics-cro).",
      },
      { type: "subheading", text: "2. Make each order worth more" },
      {
        type: "list",
        items: [
          "Offer free shipping above a set amount.",
          "Bundle products that belong together.",
          "Suggest useful add-ons on product pages and at checkout.",
        ],
      },
      { type: "subheading", text: "3. Sell in new places" },
      {
        type: "text",
        text: "If you only sell on your own store, a marketplace such as Amazon, eBay, or Walmart can reach shoppers you’d never meet. Check the fees and rules first, so new sales are also profitable ones.",
      },
      { type: "subheading", text: "4. Get orders out smoothly" },
      {
        type: "text",
        text: "Growth is about operations, too. Reliable stock and delivery keep the promises your marketing makes, and fewer mistakes protect your margin.",
      },
      { type: "heading", text: "Let the numbers decide" },
      {
        type: "text",
        text: "Know what it costs to win a customer, what you earn back from ads, and what a customer is worth over time. When you trust those numbers, you can raise a budget with fewer surprises. [Performance marketing](/insights/what-is-performance-marketing) explains each one.",
      },
      { type: "heading", text: "What to fix first" },
      {
        type: "table",
        head: ["If this is true", "Start here"],
        rows: [
          ["You don’t trust your numbers", "Tracking"],
          ["People visit but don’t buy", "Product pages and checkout"],
          ["Buyers never return", "Follow-up and service"],
          ["All of that works", "More traffic or a new channel"],
        ],
      },
      {
        type: "text",
        text: "Steady growth is usually a series of small, sensible fixes in the right order.",
      },
    ],
    faqs: [
      {
        question: "What does e-commerce growth mean?",
        answer:
          "It means increasing an online store’s sales in a way that also protects its profit. That can come from more visitors, more buyers, larger orders, or more repeat customers.",
      },
      {
        question: "What is a good e-commerce growth strategy?",
        answer:
          "One that fixes things in order. Make sure your numbers are right, help more current visitors buy, bring customers back, and only then pay for more traffic.",
      },
      {
        question: "How can I grow my online store without more ads?",
        answer:
          "Improve the pages that already get visitors, raise the average order with useful bundles, and follow up with past customers who agreed to hear from you.",
      },
      {
        question: "What is a good e-commerce growth rate?",
        answer:
          "It depends on your category, size, and margin, so a general benchmark can mislead you. Compare yourself with the same period last year, and check that profit grew along with sales.",
      },
      {
        question: "Which numbers should I track?",
        answer:
          "Traffic, conversion rate, average order value, the cost of winning a customer, and repeat purchases. Those five explain most changes in sales.",
      },
      {
        question: "Should I sell on marketplaces as well?",
        answer:
          "It can help you reach new shoppers. Work out the fees, returns, and delivery costs for each product first, because a sale with no margin isn’t growth.",
      },
      {
        question: "What’s the difference between e-commerce marketing and e-commerce growth?",
        answer:
          "Marketing brings shoppers in and helps them buy. Growth also includes pricing, stock, delivery, and service, because all of them decide whether people come back.",
      },
    ],
    related: [
      "what-is-ecommerce-marketing",
      "what-is-ecommerce-seo",
      "what-is-performance-marketing",
    ],
    ask: {
      title: "Ready to grow, but not sure where?",
      text: "Send us the store’s address and your biggest question.",
      cta: "Ask about your store",
    },
  },
  {
    slug: "what-is-ecommerce-seo",
    metaTitle: "What Is E-Commerce SEO? A Guide for Stores",
    metaDescription:
      "What e-commerce SEO is, how it differs from regular SEO, and how to help product and category pages show up in search.",
    title: "What Is E-Commerce SEO? A Complete Guide to Growing Organic Sales",
    shortTitle: "What Is E-Commerce SEO?",
    teaser: "Help product pages show up without paying for each click.",
    crumb: "E-commerce SEO",
    lead: "Paying for every visitor adds up. Search can bring shoppers without a charge for each click.",
    image: "svc-web",
    imageAlt: "Hands typing on a laptop at a white desk",
    published: "2026-08-19",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "E-commerce SEO is the work of helping your product and category pages appear in search results when people look for what you sell. The clicks are free. The work that earns them isn’t, and no one can guarantee a position.",
      },
      {
        type: "note",
        text: "Give every product and category its own clear, useful page. Make it easy for Google to read and easy for a shopper to buy from.",
      },
      { type: "heading", text: "How it differs from general SEO" },
      {
        type: "text",
        text: "General [SEO](/insights/what-is-seo) often centers on articles and inquiries. A store has to sell. It may also have hundreds or thousands of similar pages, so structure matters more.",
      },
      { type: "heading", text: "What it involves" },
      { type: "subheading", text: "1. Product pages" },
      {
        type: "text",
        text: "Write your own descriptions instead of pasting the manufacturer’s. Answer the questions shoppers ask about size, material, delivery, and returns. Describe each image in its alt text.",
      },
      { type: "subheading", text: "2. Category pages" },
      {
        type: "text",
        text: "People often search broadly first, such as “men’s running shoes.” A well-organized category page can meet them there and help them narrow it down.",
      },
      { type: "subheading", text: "3. Technical setup" },
      {
        type: "text",
        text: "Stores create a lot of web addresses through filters and variations. Canonical tags, a tidy sitemap, secure checkout, and fast mobile pages help search engines focus on the right ones.",
      },
      { type: "subheading", text: "4. Internal links" },
      {
        type: "text",
        text: "Breadcrumbs and related products help shoppers move around, and they show search engines how your catalog fits together.",
      },
      { type: "heading", text: "Match the page to the search" },
      {
        type: "table",
        head: ["Someone searches", "They want", "Send them to"],
        rows: [
          ["“best running shoes”", "To compare", "A buying guide"],
          ["“men’s running shoes”", "To browse", "A category page"],
          ["“trail runner size 10”", "To buy", "A product page"],
        ],
      },
      { type: "heading", text: "Turn visits into sales" },
      {
        type: "text",
        text: "Traffic is only half the job. Clear prices, honest reviews, visible delivery details, and a simple checkout turn a search visit into an order.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Using the same supplier description as every other store",
          "Deleting out-of-stock pages that still get visitors, with no redirect or alternative",
          "Uploading huge images that slow the page",
          "Skipping product structured data, or adding details to it that shoppers can’t see on the page",
        ],
      },
      { type: "heading", text: "What to expect" },
      {
        type: "text",
        text: "SEO usually takes months, not days. Good pages can keep bringing shoppers long after you publish them, though rankings do move and pages need upkeep. Start with the products that already sell.",
      },
    ],
    related: ["what-is-seo", "what-is-ecommerce-marketing", "what-is-ecommerce-growth"],
    ask: {
      title: "Which product should be easier to find?",
      text: "Name one, and tell us what a shopper would type to look for it.",
      cta: "Name one product",
    },
  },
  {
    slug: "what-is-seo",
    metaTitle: "What Is SEO? How Search Engine Optimization Works",
    metaDescription:
      "What SEO is, how Google finds and ranks pages, what you can influence, and what no one can promise you.",
    title: "What Is SEO? The Ultimate Guide to Search Engine Optimization",
    shortTitle: "What Is SEO?",
    teaser: "How search works, and what you can influence.",
    crumb: "SEO",
    lead: "How Google finds your pages, and what you can do to help.",
    image: "svc-open",
    imageAlt: "An open sign hanging on a shop door",
    published: "2026-08-15",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "SEO, or search engine optimization, is the work of making your website easier for search engines to understand and more useful to the people who search. Done well, it helps the right people find you in the unpaid results.",
      },
      {
        type: "note",
        text: "Find out what your buyers type. Give each question a clear page. Remove whatever stops Google from reading it.",
      },
      { type: "heading", text: "How search engines work" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Crawling.** Automated programs follow links to find new and updated pages.",
          "**Indexing.** The search engine works out what a page is about and may store it. Not every page makes it in.",
          "**Ranking.** When someone searches, it picks the results it judges most relevant and useful.",
        ],
      },
      { type: "heading", text: "The three parts of SEO" },
      { type: "subheading", text: "1. On your pages" },
      {
        type: "list",
        items: [
          "**Keyword research:** learn the words your buyers use.",
          "**Helpful content:** answer the question fully, from real experience.",
          "**Titles and descriptions:** say what the page offers, so people know why to click.",
          "**Headings:** break the page up so it’s easy to scan.",
        ],
      },
      { type: "subheading", text: "2. Beyond your site" },
      {
        type: "text",
        text: "Links from other respected websites can act like recommendations. Earn them with work worth mentioning. Buying links to raise rankings goes against Google’s spam policies.",
      },
      { type: "subheading", text: "3. Behind the scenes" },
      {
        type: "list",
        items: [
          "**Speed:** a fast page is better for visitors, and page experience is one of many things Google considers.",
          "**Mobile:** Google mainly uses the mobile version of a page for indexing and ranking.",
          "**Structure:** sensible menus and links help people and crawlers find everything.",
        ],
      },
      {
        type: "text",
        text: "Online stores use the same three parts in a different way. See [what e-commerce SEO is](/insights/what-is-ecommerce-seo).",
      },
      { type: "heading", text: "SEO and GEO" },
      {
        type: "text",
        text: "People now ask AI tools, too. [Generative engine optimization](/insights/what-is-generative-engine-optimization) builds on the same base: pages that can be read, facts that can be checked, and a clear answer near the top.",
      },
      { type: "heading", text: "Why it matters" },
      {
        type: "text",
        text: "When you stop paying for ads, the ads stop. A useful page can keep bringing people in. It isn’t permanent or automatic, because rankings change and competitors improve, but the work tends to build on itself.",
      },
      { type: "heading", text: "What nobody can promise" },
      {
        type: "text",
        text: "No one can guarantee a #1 ranking, and Google itself warns against anyone who does. What you can control is the quality of your pages, how easy they are to reach, and whether you keep improving them. That’s what [our SEO service](/services/seo) works on.",
      },
    ],
    faqs: [
      {
        question: "What does SEO stand for?",
        answer:
          "SEO stands for search engine optimization. It means making your website easier for search engines to understand and more useful to the people who search.",
      },
      {
        question: "What is SEO with an example?",
        answer:
          "Say you repair bicycles in Leeds. A page titled “Bicycle repair in Leeds” with your prices, hours, and photos can show up when someone nearby searches for that. Making that page clear and easy to find is SEO.",
      },
      {
        question: "How does SEO work?",
        answer:
          "Search engines find your page, work out what it’s about, and compare it with others. SEO improves all three steps: access, clarity, and usefulness.",
      },
      {
        question: "What does SEO include?",
        answer:
          "Keyword research, page content, titles and headings, internal links, technical fixes, and mentions from other websites. A local business also needs an accurate map listing.",
      },
      {
        question: "How long does SEO take?",
        answer:
          "Technical fixes can show up within weeks. New pages often need a few months, and competitive searches can take longer.",
      },
      {
        question: "Can I do SEO myself?",
        answer:
          "Yes. Google Search Console is free and shows what people searched before they saw your site. Start by making your most important page answer one question fully.",
      },
      {
        question: "Is SEO still worth it now that people ask AI tools?",
        answer:
          "For most businesses, yes. Google’s AI features draw on the same indexed pages as its search results, so clear, accurate pages can help with both.",
      },
    ],
    related: [
      "what-is-generative-engine-optimization",
      "what-is-ecommerce-seo",
      "what-is-digital-marketing",
    ],
    ask: {
      title: "What should people find you for?",
      text: "Send us the phrase you’d want to show up for. We’ll tell you what we’d check first.",
      cta: "Send us your phrase",
    },
  },
  {
    slug: "what-is-generative-engine-optimization",
    metaTitle: "What Is GEO? Generative Engine Optimization Explained",
    metaDescription:
      "What Generative Engine Optimization (GEO) is, how AI tools choose what they say about a business, and how to correct the facts.",
    title: "What Is Generative Engine Optimization (GEO)? A Beginner’s Guide to AI Search",
    shortTitle: "What Is GEO?",
    teaser: "How AI tools pick what they say about a business.",
    crumb: "GEO",
    lead: "People ask AI tools about businesses like yours. Here’s how to help them get it right.",
    image: "ins-geo",
    imageAlt: "Hands typing a message on a phone",
    published: "2026-08-29",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "Generative engine optimization, or GEO, is the practice of making information clearer, more useful, and easier to find for AI-powered search and answer tools. For a business, that means describing your services, experience, and proof accurately. It’s an industry term, not a certification or a separate Google ranking system.",
      },
      {
        type: "note",
        text: "Be easy to read, easy to check, and consistent everywhere. That helps people first, and AI tools second.",
      },
      { type: "heading", text: "Search results and AI answers" },
      {
        type: "table",
        head: ["Topic", "Traditional search", "AI answers"],
        rows: [
          ["**What people see**", "A list of links", "A written answer, sometimes with sources"],
          ["**Your goal**", "Earn the click", "Be a source worth using"],
          [
            "**What varies**",
            "Ranking for each search",
            "The tool, the question, and whether it searches the web",
          ],
        ],
      },
      { type: "heading", text: "What helps" },
      {
        type: "list",
        items: [
          "**A clear identity.** Say who you are, what you offer, and who wrote each page. Keep names and details the same everywhere.",
          "**Readable pages.** Use plain headings and direct answers. Structured data should match what visitors can see.",
          "**Proof people can check.** Link to original sources, and keep real results separate from examples.",
        ],
      },
      { type: "heading", text: "Why trust matters" },
      {
        type: "text",
        text: "Google’s [guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) talks about experience, expertise, authoritativeness, and trust. Named authors and honest claims help readers judge a source. They don’t prove how any AI tool will choose what to cite.",
      },
      { type: "heading", text: "What GEO can’t do" },
      {
        type: "text",
        text: "GEO doesn’t replace [SEO](/insights/what-is-seo). Google says its AI features need no special optimization beyond the usual SEO basics. A page has to be indexed and eligible to show a snippet, and even then it may not be included. Other AI tools work in their own ways.",
      },
      {
        type: "text",
        text: "No sitemap, schema, or llms.txt file can guarantee a mention. One test answer isn’t a ranking report, either, because the same question can get a different reply tomorrow. [Our GEO service](/services/GEO) keeps a dated log for that reason.",
      },
      { type: "heading", text: "How to get started" },
      {
        type: "list",
        ordered: true,
        items: [
          "Ask a few AI tools what they say about your business, and note what’s wrong.",
          "Correct those facts on your site and your public profiles.",
          "Write for people first, with original information only you can offer.",
          "Keep key details in text, not locked inside images.",
          "Watch for visits from AI tools in your analytics, where they can be measured.",
        ],
      },
      { type: "heading", text: "Sources" },
      {
        type: "list",
        items: [
          "[Google: AI features and your website](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)",
          "[Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)",
        ],
      },
    ],
    related: ["what-is-seo", "what-is-digital-marketing", "how-does-digital-marketing-work"],
    ask: {
      title: "What does AI say about you?",
      text: "Send us an answer that got your business wrong. We’ll suggest what to correct first.",
      cta: "Send us the answer",
    },
  },
  {
    slug: "what-is-paid-marketing",
    metaTitle: "What Is Paid Marketing? A Beginner’s Guide",
    metaDescription:
      "What paid marketing is, where your money goes when you buy a click, and how to set a first budget you can learn from.",
    title: "What Is Paid Marketing? A Beginner’s Guide to Online Advertising",
    shortTitle: "What Is Paid Marketing?",
    teaser: "Where the money goes when you buy a click.",
    crumb: "Paid marketing",
    lead: "You can buy attention in an afternoon. Making it pay takes a little more thought.",
    image: "svc-billboards",
    imageAlt: "Crowds and bright billboards in Times Square, New York",
    published: "2026-08-22",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "Paid marketing means paying a platform, such as a search engine or social network, to show your message to people you choose. It’s a fast way to be seen. [Our paid marketing work](/services/paid-marketing) starts by checking whether that attention turns into business.",
      },
      {
        type: "note",
        text: "Ads can bring people to the door today. Your page, your offer, and your tracking decide whether it was worth it.",
      },
      { type: "heading", text: "How it works" },
      {
        type: "text",
        text: "Most online ads are sold by auction. You choose the audience or the search terms, set a budget, and compete with other advertisers. The highest bid doesn’t always win, because platforms also weigh how relevant and useful the ad is likely to be.",
      },
      { type: "heading", text: "The main channels" },
      {
        type: "table",
        head: ["Channel", "How it works", "Good for"],
        rows: [
          [
            "**Search ads**",
            "Shown when someone searches for a term",
            "People who are looking right now",
          ],
          [
            "**Social ads**",
            "Shown by interest and behavior on Facebook, Instagram, or LinkedIn",
            "Introducing something new",
          ],
          ["**Shopping ads**", "Show a photo, price, and store name in search", "Online stores"],
        ],
      },
      { type: "heading", text: "Numbers worth knowing" },
      {
        type: "list",
        items: [
          "**CPC, cost per click:** what you pay when someone clicks.",
          "**CPM, cost per thousand:** what you pay for 1,000 views.",
          "**CPA, cost per acquisition:** what you spend to get one customer or lead.",
        ],
      },
      { type: "heading", text: "How much to spend" },
      {
        type: "text",
        text: "You set the budget, and you can start small. Give a test enough money and time to teach you something, then raise the budget only when the results hold up. If you know what a customer is worth, you’ll know what you can afford to pay for one.",
      },
      { type: "heading", text: "Paid or organic?" },
      {
        type: "table",
        head: ["Topic", "Paid", "Organic"],
        rows: [
          ["**Speed**", "Days", "Usually months"],
          ["**Cost**", "You pay for clicks or views", "You pay in time and work"],
          ["**When you stop**", "The traffic stops", "It can continue for a while"],
          [
            "**Best use**",
            "Testing offers, meeting demand now",
            "Building trust and steady visits",
          ],
        ],
      },
      {
        type: "text",
        text: "Many businesses use both: ads for speed, and [SEO](/insights/what-is-seo) for the long run.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "list",
        items: [
          "**Set and forget.** Campaigns need regular attention.",
          "**A weak landing page.** If the page doesn’t match the ad, you’ve paid for a visit that goes nowhere.",
          "**Everyone as an audience.** Broad targeting without good tracking makes it hard to learn.",
          "**Counting clicks as success.** Count inquiries and sales instead.",
        ],
      },
    ],
    related: ["what-is-performance-marketing", "what-is-digital-marketing", "what-is-seo"],
    ask: {
      title: "Are your ads earning their keep?",
      text: "Tell us what you spend and what you’re not sure about. Please don’t send passwords.",
      cta: "Ask about your ads",
    },
  },
  {
    slug: "what-is-performance-marketing",
    metaTitle: "What Is Performance Marketing? Metrics & Meaning",
    metaDescription:
      "What performance marketing is, the numbers that matter, such as CAC, CPA, and ROAS, and how to judge ads by results.",
    title: "What Is Performance Marketing? A Guide to Measurable Digital Growth",
    shortTitle: "What Is Performance Marketing?",
    teaser: "Paying for results you can count.",
    crumb: "Performance marketing",
    lead: "Judge marketing by what it brings in, not by how busy it looks.",
    image: "svc-track",
    imageAlt: "Papers, a pen, and a calculator on a white table",
    published: "2026-08-26",
    modified: "2026-12-25",
    blocks: [
      {
        type: "text",
        text: "Performance marketing means planning, buying, and judging marketing by results you can count, such as a sale, a lead, or a booking. You decide what a result is worth, then spend to fit.",
      },
      {
        type: "note",
        text: "Agree on what counts as a result. Count it once. Put more money where it pays, and less where it doesn’t.",
      },
      { type: "heading", text: "How it differs from paid marketing" },
      {
        type: "text",
        text: "[Paid marketing](/insights/what-is-paid-marketing) is the act of buying ads. Performance marketing is the discipline behind it: every dollar has a job, and you check whether it did it. Not all marketing can be judged this way. Building a reputation takes longer and is harder to count.",
      },
      { type: "heading", text: "The numbers that matter" },
      {
        type: "table",
        head: ["Number", "What it tells you"],
        rows: [
          ["**CAC, customer acquisition cost**", "What you spend in total to win one customer"],
          ["**CPA, cost per action**", "What you spend for one lead, sign-up, or sale"],
          [
            "**ROAS, return on ad spend**",
            "Revenue for each dollar of ads. Spend $1, make $4, and your ROAS is 4, or 400%",
          ],
          ["**Conversion rate**", "The share of visitors who take the step you want"],
          ["**CLV, customer lifetime value**", "What a customer is likely to bring in over time"],
        ],
      },
      {
        type: "text",
        text: "One caution: ROAS counts revenue, not profit. A campaign can show a healthy ROAS and still lose money once you add product costs, shipping, and fees.",
      },
      { type: "heading", text: "Who gets the credit?" },
      {
        type: "text",
        text: "Someone might see your ad on Facebook, search for you two days later, and buy from an email. Attribution is how you share the credit among those steps. Every method is an estimate, and each ad platform tends to count generously for itself, so compare the reports with your real sales.",
      },
      { type: "heading", text: "Look past vanity metrics" },
      {
        type: "text",
        text: "Likes, shares, and raw traffic can be encouraging, but they don’t pay the bills on their own. A healthier check is whether customers bring in clearly more than they cost to win.",
      },
      { type: "heading", text: "Keep testing" },
      {
        type: "text",
        text: "Try one change at a time: a headline, an audience, a page. Give it enough data before you call it. Some tests won’t work, and that’s useful to know, too.",
      },
      { type: "heading", text: "Before you spend more" },
      {
        type: "list",
        ordered: true,
        items: [
          "Can you trust your tracking?",
          "Do you know your profit on a typical order?",
          "Does the landing page match the ad?",
          "Do you know which result you’re paying for?",
        ],
      },
      {
        type: "text",
        text: "If any answer is no, start there. [Tracking and conversion](/services/analytics-cro) is often the cheapest thing to fix.",
      },
    ],
    related: [
      "what-is-paid-marketing",
      "what-is-ecommerce-growth",
      "how-does-digital-marketing-work",
    ],
    ask: {
      title: "Which number don’t you trust?",
      text: "Tell us which report looks wrong. We’ll suggest where to check first.",
      cta: "Tell us which number",
    },
  },
];

export const articleBySlug = Object.fromEntries(articles.map((item) => [item.slug, item]));
