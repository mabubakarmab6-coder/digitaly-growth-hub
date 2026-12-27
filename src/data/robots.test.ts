import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const robots = readFileSync("public/robots.txt", "utf8");
const groups = robots.split(/\n\s*\n/).map((block) => ({
  agents: [...block.matchAll(/^User-agent:\s*(.+)$/gm)].map((match) => match[1]),
  rules: block.split("\n").filter((line) => /^(Allow|Disallow):/.test(line)),
}));
const allowedAgents = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "Twitterbot",
  "facebookexternalhit",
  "LinkedInBot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Amazonbot",
  "Amzn-SearchBot",
  "Amzn-User",
  "DuckAssistBot",
  "MistralAI-User",
  "meta-externalfetcher",
];

test("recognized search, social, and AI agents may crawl public content", () => {
  for (const agent of allowedAgents) {
    const matches = groups.filter((group) => group.agents.includes(agent));
    assert.equal(matches.length, 1, agent);
    assert.ok(matches[0]?.rules.includes("Allow: /"), agent);
    assert.equal(matches[0]?.rules.includes("Disallow: /"), false, agent);
  }
});

test("unrecognized crawlers are denied by default", () => {
  const fallback = groups.filter((group) => group.agents.includes("*"));
  assert.equal(fallback.length, 1);
  assert.deepEqual(fallback[0]?.rules, ["Disallow: /"]);
});

test("all allowed crawlers exclude internal endpoints", () => {
  for (const agent of allowedAgents) {
    const group = groups.find((entry) => entry.agents.includes(agent));
    for (const path of ["/api/", "/_serverFn/", "/lovable/"]) {
      assert.ok(group?.rules.includes(`Disallow: ${path}`), `${agent}: ${path}`);
    }
  }
});

test("served robots.txt matches the policy and keeps the public sitemap", async () => {
  assert.equal((robots.match(/^Sitemap:/gm) ?? []).length, 1);
  assert.ok(robots.includes("Sitemap: https://digitalymarket.com/sitemap.xml"));
  const response = await fetch("http://localhost:8080/robots.txt");
  assert.equal(response.status, 200);
  assert.ok(response.headers.get("content-type")?.includes("text/plain"));
  assert.equal(await response.text(), robots);
});
