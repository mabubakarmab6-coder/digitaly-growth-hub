import type { ImageName } from "@/data/images";
import type { FaqItem } from "@/lib/rich-text";

export interface JaipurPhoto {
  photo: ImageName;
  alt: string;
}

export interface LocalOffer extends JaipurPhoto {
  id: string;
  title: string;
  text: string[];
  points: string[];
  /** One of SERVICE_OPTIONS in src/lib/inquiry/config.ts. */
  inquiryService: string;
  cta: string;
}

/**
 * Wording for the Jaipur page, in the everyday Indian English of the city (owner's decision):
 * jewellery, enquiry, catalogue, rates. The rest of the site stays in American English.
 * No other page on this site links here: people arrive from search, ads and directory
 * listings, then go on to the main site.
 */
export const jaipur = {
  path: "/digital-marketing-jaipur",
  name: "Digital marketing in Jaipur",
  metaTitle: "Digital Marketing Agency in Jaipur: Websites & SEO",
  metaDescription:
    "Digitaly Market makes websites and online stores for Jaipur businesses, and gets you enquiries from Google, Facebook and Instagram. Full cost in writing first.",
  title: "Digital marketing agency in Jaipur for your website and online shop",
  intro:
    "Customers check online before they come to your shop. We make your website, put your products online, and get you enquiries from Google, Facebook and Instagram. You get the full cost in writing before we start.",
  heroCta: "WhatsApp us",
  heroFormCta: "Fill the enquiry form",
  /** Already typed in WhatsApp when it opens, so the owner sees where the person came from. */
  whatsappMessage: [
    "Hello Digitaly Market,",
    "Jaipur knows my business. Now I want more people to find it online.",
    "",
    "*Name:* ",
    "*Business:* ",
    "*I need help with:* ",
  ].join("\n"),
  heroCaption: "At night the shutter comes down. Your website stays open.",
  shops: [
    {
      sign: "Jewellery",
      photo: "jp-jewellery",
      alt: "Rows of colourful rings and earrings in a jewellery shop in Jaipur",
    },
    {
      sign: "Block Prints",
      photo: "jp-block-print",
      alt: "A printer pressing a carved wooden block on cloth, a hand block printing craft of Jaipur",
    },
    {
      sign: "Mojari",
      photo: "jp-mojari",
      alt: "Embroidered mojaris for sale on a stall by Jal Mahal in Jaipur",
    },
  ] satisfies (JaipurPhoto & { sign: string })[],
  offers: [
    {
      id: "websites",
      title: "Website design and development in Jaipur",
      text: [
        "Before coming to your shop, people look you up on the phone. They want to see your products, address and timings. A good website makes it easy for them to choose you.",
        "We plan the pages, write them, design them and build them. Already have a website on WordPress, Shopify or anything else? Send us the link. A few changes may be enough.",
      ],
      points: [
        "**Business websites** for shops, showrooms, clinics and factories",
        "**Landing pages** for one offer or one ad",
        "**Website redesign** if your current site could use a fresh look",
        "**Full handover:** you get the logins and a short note on how to update it",
      ],
      photo: "jp-bazaar",
      alt: "Pink shops and rooftops of Jaipur’s old city, seen from Hawa Mahal",
      inquiryService: "Website",
      cta: "Ask about a website",
    },
    {
      id: "ecommerce",
      title: "E-commerce websites and Amazon listings in Jaipur",
      text: [
        "Jaipur’s jewellery, block prints, razais and blue pottery sell all over India and abroad. Online, good photos and clear details help customers feel sure before they buy.",
        "We make online stores, and we improve listings on Amazon, Flipkart, Meesho and Etsy. We usually start with your best-selling products, and add the rest step by step.",
      ],
      points: [
        "**Online store** where people can see, choose and pay easily",
        "**Amazon and Flipkart listings:** title, photos, details and search words",
        "**Seller account check:** account health, prices and stock",
        "**Sponsored ads** for products that are ready to sell",
      ],
      photo: "jp-pottery",
      alt: "Hand-painted Jaipur blue pottery vase",
      inquiryService: "E-commerce / Marketplace",
      cta: "Ask about your store or listings",
    },
  ] satisfies LocalOffer[],
  moreTitle: "Then we help more people find you",
  moreText: "You can start with just one of these, and add the others whenever you’re ready.",
  more: [
    {
      title: "SEO services in Jaipur",
      text: "Someone types “silver jewellery wholesaler in Jaipur”. Does your name come up? We find out what your customers type, make a clear page for it, and help Google read your site better. [See how we do SEO](/services/seo).",
      photo: "jp-tripolia",
      alt: "Cycle rickshaws and cars outside the pink shops of Tripolia Bazaar, Jaipur",
    },
    {
      title: "Local SEO and Google Maps",
      text: "When people search “near me”, Google shows the map first. We help you set up your Google Business Profile, and keep your name, address and number the same on Justdial, IndiaMART and other sites. [See help for local businesses](/industries/local-business).",
      photo: "jp-street",
      alt: "Cycles and small shops on a street near Hawa Mahal, Jaipur",
    },
    {
      title: "Google Ads and Meta Ads",
      text: "Get enquiries from Google, Facebook and Instagram. The ad account stays in your name, and you can see how much each enquiry costs. [See how we run ads](/services/paid-marketing).",
      photo: "jp-stall",
      alt: "Colourful camel and elephant hangings and a red cloth bag at a market stall in Jaipur",
    },
    {
      title: "AI search (GEO)",
      text: "Jaipur built Jantar Mantar to get exact answers. Today people ask ChatGPT and Gemini. We check what they say about your business, and make your correct details easy to find. [See our GEO service](/services/GEO).",
      photo: "jp-jantar-mantar",
      alt: "Stone instruments at Jantar Mantar, the old observatory in Jaipur",
    },
  ] satisfies (JaipurPhoto & { title: string; text: string })[],
  priceTitle: "What does a website or digital marketing cost in Jaipur?",
  priceText:
    "Every business needs something a little different, so rates vary. Here’s what usually shapes our price, and what goes directly to others.",
  priceLabel: "Hisaab: what you pay for",
  priceHead: ["Work", "What changes our price", "What you pay to others"],
  prices: [
    [
      "**Business website**",
      "How many pages, who writes them, and whether it’s a new site or a redesign",
      "Domain, hosting and any paid tools",
    ],
    [
      "**Online store**",
      "How many products, payment and delivery setup, and photo editing",
      "Payment gateway and store platform charges",
    ],
    [
      "**Marketplace listings**",
      "How many products, and on how many marketplaces",
      "Marketplace fees and sponsored ads",
    ],
    [
      "**SEO**",
      "Size and condition of your site, and how much competition there is",
      "Usually nothing extra",
    ],
    [
      "**Google and Meta ads**",
      "How many campaigns, ads and pages to test",
      "Your ad budget, paid directly to Google or Meta",
    ],
  ],
  priceCta: "Ask for the cost in writing",
  areasTitle: "Which part of Jaipur are you in?",
  areasText:
    "The old city was planned in nine blocks. Here’s today’s Jaipur in nine blocks, and where we’d usually start. If your area isn’t listed, please write to us anyway. We work all over the city.",
  areas: [
    {
      name: "Johari Bazaar",
      trade: "Jewellery and gemstones",
      start: "Clear photos, with weight, purity and certificate details",
      href: "/services/ecommerce-marketplace-growth",
    },
    {
      name: "Bapu Bazaar and Nehru Bazaar",
      trade: "Mojaris, textiles and handicrafts",
      start: "An online store with proper sizes and photos",
      href: "/industries/ecommerce",
    },
    {
      name: "MI Road and C-Scheme",
      trade: "Showrooms, offices and restaurants",
      start: "A website that looks as good as your place",
      href: "/services/web-creation",
    },
    {
      name: "Raja Park",
      trade: "Boutiques, food and family shops",
      start: "Google Maps, photos and customer reviews",
      href: "/industries/local-business",
    },
    {
      name: "Vaishali Nagar",
      trade: "Cafes, salons, gyms and clinics",
      start: "Google Maps first, then ads for nearby people",
      href: "/industries/local-business",
    },
    {
      name: "Mansarovar and Gopalpura",
      trade: "Coaching, schools and clinics",
      start: "Pages on teachers, doctors, fees and timings",
      href: "/industries/professional-services",
    },
    {
      name: "Malviya Nagar and Tonk Road",
      trade: "Hospitals, hotels and showrooms",
      start: "Search ads, with a page for each service",
      href: "/services/paid-marketing",
    },
    {
      name: "Sanganer and Bagru",
      trade: "Block printing and handmade paper",
      start: "A catalogue for wholesale and export buyers",
      href: "/industries/manufacturing-b2b",
    },
    {
      name: "Sitapura and VKI",
      trade: "Factories and exporters",
      start: "Product pages with quantity, quality and delivery details",
      href: "/industries/manufacturing-b2b",
    },
  ],
  workTitle: "See our work on your phone",
  workText:
    "Feel free to open these and look around. Each one has a short note on what it is. [See all five projects](/work).",
  compareTitle: "How to choose a digital marketing company in Jaipur",
  compareText:
    "Choosing gets easier when you ask everyone the same questions. Here are six that can help, along with our answers.",
  compareHead: ["Ask any agency", "Our answer"],
  compare: [
    [
      "Who will I talk to?",
      "[M. Abubakar, our founder](/founder), from the first message to the last.",
    ],
    [
      "Can you bring me on the first page of Google?",
      "That’s what we work towards. The final position is up to Google, so [no agency can promise it](https://developers.google.com/search/docs/fundamentals/do-i-need-seo). We’ll keep you updated on the progress.",
    ],
    [
      "Can I see your work?",
      "Yes. [Five websites](/work), each marked as our own, a portfolio project, a redesign or a demo.",
    ],
    [
      "How much will I pay, and for what?",
      "We’ll share it in writing, so you can decide comfortably.",
    ],
    ["Whose name will the website and ad account be in?", "Yours. They stay with you, always."],
    [
      "What will you report to me?",
      "How much each enquiry or sale cost, what we changed, and what’s next.",
    ],
  ],
  founderTitle: "We’re in Jaipur too",
  founderText:
    "M. Abubakar started DigitalyMarket here. On Google you’ll find us as Digitaly Market. You can meet us in Jaipur, or finish everything on WhatsApp, phone and email, whether you’re in the city or anywhere else in Rajasthan. Read [his background](/founder).",
  faqTitle: "What people usually ask",
  faqs: [
    {
      question: "What does a digital marketing agency do?",
      answer:
        "It helps people find your business online and contact you. We do websites, online stores, marketplace listings, SEO, AI search, Google and Meta ads, and [tracking](/services/analytics-cro). You can start with just one.",
    },
    {
      question: "How much does a website cost in Jaipur?",
      answer:
        "It depends on the number of pages, the writing and whether you want to sell online. Tell us what you need. You’ll get the work and the cost in writing before anything starts.",
    },
    {
      question: "What are the monthly charges for digital marketing?",
      answer:
        "Our fee depends on which services you take and how much work is there. The ad budget is separate, and goes directly to Google or Meta. We usually suggest starting with a small test budget.",
    },
    {
      question: "Agency, consultant or freelancer: who is better?",
      answer:
        "Each can be a good choice. A freelancer often suits one small job, and a large agency suits very big work. We’re a consultancy: we understand your business, agree on a plan with you, and then do the work.",
    },
    {
      question: "Do you do Amazon account management in Jaipur?",
      answer:
        "We work on Amazon listings, photos, search words, sponsored ads and account checks. If you’d like someone to handle the account every day, please mention it in your message, and we’ll suggest what may suit you best.",
    },
    {
      question: "In how many days will my website come on Google?",
      answer:
        "It’s a little different for every website. It depends on your competition, your pages and how soon Google visits them. We’ll help Google find your site early and keep you updated along the way. If you’d like enquiries sooner, ads can run side by side.",
    },
    {
      question: "Can you put my shop on Google Maps?",
      answer:
        "Yes, we can help you make or correct your Google Business Profile. The verification is done by Google, and we’ll guide you through each step. Which shops appear in a search is also up to Google.",
    },
    {
      question: "Do you do social media posting or logo design?",
      answer:
        "At the moment, we focus on ads for Facebook and Instagram. For daily posting or a logo, a social media or branding agency may suit you better, and we’re happy to work alongside them.",
    },
    {
      question: "Can I write to you in Hindi?",
      answer: "Yes, of course. Hindi, English or a mix of both, whatever is comfortable for you.",
    },
  ] satisfies FaqItem[],
  endTitle: "Padharo. Tell us about your business",
  endText:
    "Two or three lines are enough, in Hindi or English. Your message goes to our founder, and you’ll get a reply.",
  endCta: "WhatsApp us",
  endCallCta: "Call",
  footerTitle: "Right here in Jaipur",
  footerText: "Want to meet? Drop us a message, and we’ll fix a time that suits you.",
};

interface PhotoCredit {
  photo: ImageName;
  title: string;
  by: string;
  source: string;
  license: string;
  licenseUrl: string;
}

/** Every Jaipur photo, with the credit its licence asks for. All are cropped and resized. */
export const photoCredits: PhotoCredit[] = [
  {
    photo: "jp-jewellery",
    title: "Jewellery shop in Jaipur",
    by: "Ninara",
    source: "https://commons.wikimedia.org/wiki/File:Jewellery_shop_in_Jaipur1.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    photo: "jp-block-print",
    title: "Hand block printing",
    by: "Ketayun, Katz",
    source: "https://commons.wikimedia.org/wiki/File:Anokhi_Hand_Block.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    photo: "jp-pottery",
    title: "Blue pottery vase",
    by: "Neek-Theri",
    source: "https://commons.wikimedia.org/wiki/File:Blue_Pottery_Designer_Vase.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    photo: "jp-tripolia",
    title: "Tripolia Bazaar",
    by: "Hans A. Rosbach",
    source: "https://commons.wikimedia.org/wiki/File:JaipurStreet20080213-8.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    photo: "jp-street",
    title: "Street near Hawa Mahal",
    by: "Hans A. Rosbach",
    source: "https://commons.wikimedia.org/wiki/File:JaipurStreet20080213-6.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    photo: "jp-stall",
    title: "The market place of Jaipur",
    by: "Ibrahim Rifath",
    source:
      "https://unsplash.com/photos/photo-of-red-crossbody-bag-hanging-beside-ornaments-LnA8uVJHCPs",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  {
    photo: "jp-jantar-mantar",
    title: "Jantar Mantar",
    by: "Jakub Hałun",
    source:
      "https://commons.wikimedia.org/wiki/File:20191218_Jantar_Mantar,_Jaipur_0906_8983_DxO.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    photo: "jp-mojari",
    title: "Mojari stall by Jal Mahal",
    by: "Sahil Kumar",
    source: "https://unsplash.com/photos/a-bunch-of-shoes-that-are-on-a-table-oAZZspQjqA8",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  {
    photo: "jp-bazaar",
    title: "Old city from Hawa Mahal",
    by: "Aditya Gunturu",
    source:
      "https://unsplash.com/photos/a-bustling-city-street-with-colorful-buildings-and-people-vU2bCyOr0-w",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
];
