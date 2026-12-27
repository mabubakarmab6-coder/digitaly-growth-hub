import { strict as assert } from "node:assert";
import { test } from "node:test";
import { jaipur } from "./jaipur";

const origin = "http://localhost:8080";
const text = async (path: string) => (await fetch(`${origin}${path}`)).text();
const phone = /77349[\s\u00a0]*05729|wa\.me/;
const phoneInText = /77349[\s\u00a0]05729/;
const oldPhone = /90572[\s\u00a0]*91663/;

test("only the Jaipur page shows the phone number, and nothing on the site links to that page", async () => {
  const sitemap = await text("/sitemap.xml");
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1] ?? "").pathname,
  );
  assert.ok(paths.includes(jaipur.path));
  for (const path of [...paths.filter((item) => item !== jaipur.path), "/llms.txt"]) {
    const page = await text(path);
    assert.equal(phone.test(page), false, `${path} shows the number`);
    assert.equal(page.includes(jaipur.path), false, `${path} links to the Jaipur page`);
  }
});

test("the Jaipur page links to the main site and shows the number only at its end", async () => {
  const html = await text(jaipur.path);
  assert.equal(oldPhone.test(html), false);
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  assert.ok(main.includes('href="/"') && main.includes('href="/services/GEO"'));
  assert.ok(main.search(phoneInText) > main.indexOf('id="call"'));
});
