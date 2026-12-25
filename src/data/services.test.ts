import { strict as assert } from "node:assert";
import { test } from "node:test";
import { services } from "./services";
import { SERVICE_OPTIONS } from "../lib/inquiry/config";

test("the six services keep their public addresses", () => {
  assert.deepEqual(
    services.map((service) => service.slug),
    [
      "web-creation",
      "ecommerce-marketplace-growth",
      "paid-marketing",
      "seo",
      "GEO",
      "analytics-cro",
    ],
  );
});

test("the inquiry form keeps its approved service choices, in order", () => {
  assert.deepEqual(
    [...SERVICE_OPTIONS],
    ["Website", "Paid Marketing", "GEO", "SEO", "E-commerce / Marketplace", "Not sure yet"],
  );
});

test("each service page selects a real form choice or none", () => {
  for (const service of services) {
    assert.ok(
      service.inquiryService === "" ||
        (SERVICE_OPTIONS as readonly string[]).includes(service.inquiryService),
      service.slug,
    );
  }
});
