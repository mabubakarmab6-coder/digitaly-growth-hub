import { strict as assert } from "node:assert";
import { test } from "node:test";
import { GEMS_GALLERY_LIVE_URL, projectBySlug, projects } from "./work";

test("Gems Gallery uses the approved Vercel hosting address and its existing path", () => {
  assert.equal(GEMS_GALLERY_LIVE_URL, "https://lapidary-lab-suite.vercel.app/");
  assert.equal(projectBySlug["gemstone-gallery"]?.live?.href, GEMS_GALLERY_LIVE_URL);
});

test("the five projects keep their approved order, and each leads to another", () => {
  assert.deepEqual(
    projects.map((item) => item.name),
    ["DigitalyMarket", "M. Abubakar", "Gems Gallery", "SensyTalk", "SehatCrunch"],
  );
  for (const item of projects)
    assert.ok(projectBySlug[item.next] && item.next !== item.slug, item.slug);
});
