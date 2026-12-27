import type { FaqItem } from "@/lib/rich-text";

/** Questions on the pages that have no data file of their own. Also used for FAQPage structured data. */
export const faqs = {
  services: [
    {
      question: "Can I start with something small?",
      answer:
        "Yes. A single page, a tracking check, or a handful of listings is a fine place to start.",
    },
    {
      question: "Do I have to sign up for all six?",
      answer:
        "No. Most problems need one or two. If the others can wait, we’ll say so in the plan.",
    },
    {
      question: "Can you work with our current team or agency?",
      answer:
        "Usually, yes. Tell us who looks after what, and we’ll agree on clear roles before we begin.",
    },
    {
      question: "Do you work outside India?",
      answer:
        "Yes. We’re based in Jaipur and work by email, so your location isn’t a problem. Tell us your time zone in your first note.",
    },
  ],
  founder: [
    {
      question: "Will I deal with him directly?",
      answer: "Yes. He’s your point of contact from the first message to the last.",
    },
    {
      question: "Is his personal site part of DigitalyMarket?",
      answer:
        "It sits on our domain, but it’s personal. This site covers the consultancy. His covers his own background and views.",
    },
    {
      question: "Where can I read what he writes?",
      answer: "His guides are in Insights. Shorter personal notes are on his own site.",
    },
  ],
  contact: [
    {
      question: "Do you take calls?",
      answer:
        "We start by email, so there’s a clear record for both of us. If a call would help later, we’ll arrange one by email.",
    },
    {
      question: "Can I visit you?",
      answer: "Our office is in Jaipur, India. Please write first, so someone’s there to meet you.",
    },
    {
      question: "What happens to my message?",
      answer: "We use it to reply to you. The details are on our [privacy page](/privacy).",
    },
    {
      question: "Are you hiring, or open to partnerships?",
      answer:
        "You’re welcome to write. Put “Hiring” or “Partnership” in your message, so it’s easy to spot.",
    },
  ],
  about: [
    {
      question: "Is it DigitalyMarket or Digitaly Market?",
      answer:
        "Both are us. We write DigitalyMarket as one word on this site. Our Google Business Profile and some directories show Digitaly Market as two words. It’s the same consultancy in Jaipur, led by M. Abubakar.",
    },
    {
      question: "What does DigitalyMarket do?",
      answer:
        "DigitalyMarket is a digital marketing consultancy. We work on websites, online stores and marketplaces, paid marketing, SEO, Generative Engine Optimization (GEO), and tracking.",
    },
    {
      question: "Is DigitalyMarket the same as “digital market” or “digital marketing”?",
      answer:
        "No. Search engines sometimes read our name as a typing mistake. DigitalyMarket is a business name, and our official website is digitalymarket.com.",
    },
  ],
  home: [
    {
      question: "Do I need to know which service I want?",
      answer:
        "No. Tell us what isn’t working, and we’ll suggest where to start. If you only need one thing, we’ll say so.",
    },
    {
      question: "Who will I be working with?",
      answer:
        "You’ll deal with M. Abubakar, our founder. When a project needs more hands, our team joins in, and Abubakar stays your point of contact. We’re based in India and work by email, so you can be anywhere.",
    },
    {
      question: "How much does it cost?",
      answer:
        "It depends on the work. Once we understand the problem, you’ll get a written scope and quote, so you can decide before anything starts.",
    },
    {
      question: "How long does a project take?",
      answer:
        "That depends on the size of the job and how quickly we can get content and access from you. Your plan will include an estimated timeline.",
    },
    {
      question: "Can you guarantee more sales or a #1 ranking?",
      answer:
        "No, and we’d be careful with anyone who does. Search engines, ad platforms, and buyers aren’t in our control. What we can do is explain our reasoning, do the work with care, and report what happened.",
    },
    {
      question: "Are the results on this site from your clients?",
      answer:
        "Not yet. The numbers come from roles Abubakar held before DigitalyMarket, and those companies were employers. Past results don’t guarantee future ones.",
    },
    {
      question: "Which platforms do you work with?",
      answer:
        "Amazon, Etsy, Flipkart, and Meesho for marketplaces. Google Ads and Meta Ads for paid marketing. Google Analytics 4, Tag Manager, and Search Console for tracking.",
    },
    {
      question: "Do you use AI in your work?",
      answer:
        "Yes. We’ve built recent sites with help from tools like ChatGPT, Codex, Claude, and Lovable. We’re still responsible for what we deliver.",
    },
    {
      question: "What should I write in the form?",
      answer:
        "A few lines are enough: what your business does, what isn’t working, and what you’ve already tried. Please leave out passwords and customer data. If you’d rather email, write to mohammad@digitalymarket.com.",
    },
  ],
} satisfies Record<string, FaqItem[]>;
