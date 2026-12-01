import { strict as assert } from "node:assert";
import { test } from "node:test";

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
  for (const path of restoredSlugs.map(slug => `/insights/${slug}`)) {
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

test("unknown articles still return HTTP 404", async () => {
  const response = await fetch(`${origin}/insights/not-a-real-article`, { redirect: "manual" });
  assert.equal(response.status, 404);
});
