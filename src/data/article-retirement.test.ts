import { strict as assert } from "node:assert";
import { test } from "node:test";
import { articles } from "./articles";
import { FOUNDER_PAGE_MODIFIED } from "./founder";

// Integration checks against the running preview; never target production.
const origin = "http://localhost:8080";
const restoredSlugs = [
  "what-is-digital-marketing",
  "what-is-ecommerce-marketing",
  "what-is-ecommerce-growth",
  "what-is-seo",
  "what-is-ecommerce-seo",
  "what-is-paid-marketing",
  "what-is-performance-marketing",
  "what-is-generative-engine-optimization",
  "how-does-digital-marketing-work",
];

test("all nine restored articles return HTTP 200", async () => {
  for (const path of restoredSlugs.map((slug) => `/insights/${slug}`)) {
    const response = await fetch(`${origin}${path}`, { redirect: "manual" });
    assert.equal(response.status, 200, path);
  }
});

test("the dedicated Insights overview is accessible", async () => {
  const response = await fetch(`${origin}/insights`, { redirect: "manual" });
  assert.equal(response.status, 200);
});

test("the public sitemap includes the Insights overview and all nine restored articles", async () => {
  const response = await fetch(`${origin}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.ok(xml.includes("<urlset"));
  assert.ok(xml.includes("https://digitalymarket.com/insights</loc>"));
  for (const slug of restoredSlugs) {
    assert.ok(xml.includes(`https://digitalymarket.com/insights/${slug}</loc>`), slug);
  }
  assert.ok(xml.includes("https://digitalymarket.com/services/web-creation</loc>"));
});

test("the retired inquiry address goes to the Contact page", async () => {
  const response = await fetch(`${origin}/start`, { redirect: "manual" });
  assert.equal(response.status, 301);
  assert.equal(new URL(response.headers.get("location") ?? "", origin).pathname, "/contact");
});

test("other spellings of a page's address go to its one canonical address", async () => {
  for (const [from, to] of [
    ["/services/geo", "/services/GEO"],
    ["/work/sensytalk", "/work/SensyTalk"],
    ["/services/ecommerce-growth", "/services/ecommerce-marketplace-growth"],
    ["/services/marketplace-optimization", "/services/ecommerce-marketplace-growth"],
  ] as const) {
    const response = await fetch(`${origin}${from}`, { redirect: "manual" });
    assert.equal(response.status, 301, from);
    assert.equal(new URL(response.headers.get("location") ?? "", origin).pathname, to);
  }
});

test("unknown articles still return HTTP 404", async () => {
  for (const path of [
    "/insights/not-a-real-article",
    "/services/nope",
    "/work/nope",
    "/industries/nope",
    "/nope",
  ]) {
    const response = await fetch(`${origin}${path}`, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /noindex/, path);
  }
});

test("sitemap uses page-specific article and founder dates and omits fallback dates elsewhere", async () => {
  const response = await fetch(`${origin}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1] ?? "");
  assert.equal(entries.length, 33);
  for (const entry of entries) {
    const article = articles.find((item) => entry.includes(`/insights/${item.slug}</loc>`));
    if (article) {
      assert.ok(entry.includes(`<lastmod>${article.modified}</lastmod>`), article.slug);
    } else if (entry.includes("https://digitalymarket.com/founder</loc>")) {
      assert.ok(entry.includes(`<lastmod>${FOUNDER_PAGE_MODIFIED}</lastmod>`), entry);
    } else {
      assert.equal(entry.includes("<lastmod>"), false, entry);
    }
  }
});

test("sitemap keeps the approved origin, unique reachable URLs, and canonical GEO casing", async () => {
  const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1] ?? "");
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes("https://digitalymarket.com/services/GEO"));
  assert.equal(urls.includes("https://digitalymarket.com/services/geo"), false);
  for (const url of urls) {
    assert.equal(new URL(url).origin, "https://digitalymarket.com");
    const response = await fetch(`${origin}${new URL(url).pathname}`, { redirect: "manual" });
    assert.equal(response.status, 200, url);
  }
});
