import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_SERVICES } from "../src/lib/default-data";
import { guideFor, serviceDefaults } from "../src/lib/service-guide";
import { seoSchema } from "../src/lib/validations";
import { companyProfiles } from "../src/lib/profiles";
import { contactChannel } from "../src/lib/analytics";

test("every standard service has a unique guide with working cross-links", () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const service of DEFAULT_SERVICES) {
    const current = { ...service, previousSlugs: [] };
    const guide = guideFor(current);
    assert.ok(guide);
    assert.ok(guide.steps.length >= 3 && guide.faq.length >= 2);
    assert.ok(guide.related.length > 0);
    for (const slug of guide.related) {
      assert.notEqual(slug, service.slug);
      assert.ok(DEFAULT_SERVICES.some((item) => item.slug === slug));
    }
    const meta = serviceDefaults(current);
    titles.add(meta.title);
    descriptions.add(meta.description);
    assert.deepEqual(serviceDefaults({ ...current, slug: "renamed", previousSlugs: [service.slug] }), meta);
  }
  assert.equal(titles.size, DEFAULT_SERVICES.length);
  assert.equal(descriptions.size, DEFAULT_SERVICES.length);
});

test("empty overrides use defaults and malformed canonical URLs are rejected", () => {
  const form = { path: "/services", title: "IT-услуги в Алматы", description: "Поддержка компьютеров для дома и бизнеса в Алматы", canonicalUrl: " ", ogTitle: "" };
  const parsed = seoSchema.parse(form);
  assert.equal(parsed.canonicalUrl, null);
  assert.equal(parsed.ogTitle, null);
  assert.equal(seoSchema.safeParse({ ...form, canonicalUrl: "wrong" }).success, false);
});

test("only configured HTTPS profiles are displayed", () => {
  assert.deepEqual(companyProfiles(null), []);
  assert.deepEqual(companyProfiles({ googleMaps: "", twoGis: "http://example.org" }), []);
  assert.equal(companyProfiles({ twoGis: "https://2gis.kz/almaty" })[0].label, "2ГИС");
});

test("GA4 contact channel contains no address or phone number", () => {
  assert.equal(contactChannel(new URL("tel:+123")), "phone");
  assert.equal(contactChannel(new URL("https://wa.me/123?text=abc")), "whatsapp");
  assert.equal(contactChannel(new URL("https://t.me/example")), "telegram");
  assert.equal(contactChannel(new URL("https://example.org/wa.me")), undefined);
});
