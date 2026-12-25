import { strict as assert } from "node:assert";
import { test } from "node:test";
import { articleBySlug, articles } from "./articles";

const origin = "http://localhost:8080";
const publicOrigin = "https://digitalymarket.com";

test("all public sitemap pages have unique titles and descriptions and self-referencing social metadata", async () => {
  const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1] ?? "");
  assert.equal(urls.length, 33);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const url of urls) {
    const response = await fetch(`${origin}${new URL(url).pathname}`);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    const pageTitles = [...html.matchAll(/<title>([^<]+)<\/title>/g)];
    assert.equal(pageTitles.length, 1, url);
    const title = pageTitles[0]?.[1];
    assert.ok(title);
    assert.equal(titles.has(title), false, url);
    titles.add(title);
    const metas = [...html.matchAll(/<meta\s+[^>]*>/g)].map((match) => match[0]);
    const descriptionTags = metas.filter((tag) => /name="description"/.test(tag));
    assert.equal(descriptionTags.length, 1, url);
    const description = descriptionTags[0]?.match(/content="([^"]+)"/)?.[1];
    assert.ok(description);
    assert.equal(descriptions.has(description), false, url);
    descriptions.add(description);
    for (const property of ["og:title", "og:description", "og:type", "og:url", "og:image"]) {
      const tags = metas.filter((tag) => tag.includes(`property="${property}"`));
      assert.equal(tags.length, 1, `${url} ${property}`);
      assert.ok(tags[0]?.match(/content="[^"]+"/), `${url} ${property}`);
      if (property === "og:url") assert.ok(tags[0]?.includes(`content="${url}"`), url);
    }
  }
});

test("article authors and publishers resolve to the existing founder and business identities", async () => {
  for (const post of articles) {
    const html = await (await fetch(`${origin}/insights/${post.slug}`)).text();
    const graph = [
      ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    ].flatMap(
      (match) =>
        (
          JSON.parse(match[1] ?? "{}") as {
            "@graph": {
              "@type"?: string;
              author?: { "@id"?: string; url?: string };
              publisher?: { "@id"?: string };
              dateModified?: string;
            }[];
          }
        )["@graph"],
    );
    const article = graph.find((node) => node["@type"] === "BlogPosting");
    assert.ok(article, post.slug);
    assert.equal(article.author?.url, `${publicOrigin}/founder`);
    assert.equal(article.author?.["@id"], `${publicOrigin}/founder#person`);
    assert.equal(article.publisher?.["@id"], `${publicOrigin}/#organization`);
    assert.equal(article.dateModified, post.modified);
  }
});

test("related article destinations exist and never point to the article itself", () => {
  for (const post of articles) {
    assert.ok(post.related.length > 0, post.slug);
    for (const slug of post.related) {
      assert.ok(articleBySlug[slug], slug);
      assert.notEqual(slug, post.slug);
    }
  }
});
