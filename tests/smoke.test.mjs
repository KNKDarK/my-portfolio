import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const htmlPath = ".next/server/app/index.html";
assert.ok(existsSync(htmlPath), "Run `npm run build` before `npm test`");
const html = readFileSync(htmlPath, "utf8");

const cssDir = ".next/static/chunks";
const cssFile = readdirSync(cssDir).find((file) => file.endsWith(".css"));
assert.ok(cssFile, "Expected a compiled CSS file in .next/static/chunks");
const css = readFileSync(join(cssDir, cssFile), "utf8");

test("dark theme is forced and does not depend on color scheme", () => {
  assert.match(css, /--background:\s*#020617/);
  assert.doesNotMatch(css, /prefers-color-scheme/);
  assert.match(css, /scroll-padding-top:\s*5rem/);
});

test("content remains visible without JS or with reduced motion", () => {
  assert.match(html, /<noscript><style>\.fade-in \{ opacity: 1 !important/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /scripting:\s*none/);
});

test("resume CTAs download the PDF rather than jumping to contact", () => {
  const resumeLinks = html.match(/<a\b[^>]*>\s*Resume\s*<\/a>/g) ?? [];
  assert.ok(resumeLinks.length >= 1, "Expected a Resume CTA");
  for (const link of resumeLinks) {
    assert.match(link, /href="\/knk_resume\.pdf"/);
    assert.match(link, /\bdownload\b/);
  }
  assert.ok(existsSync("public/knk_resume.pdf"));
  assert.equal(readFileSync("public/knk_resume.pdf").subarray(0, 4).toString(), "%PDF");
});

test("all in-page anchors resolve to an element id", () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(anchors.length >= 5);
  for (const anchor of anchors) {
    assert.ok(ids.has(anchor), `Missing target for #${anchor}`);
  }
});

test("no broken project link is rendered", () => {
  assert.doesNotMatch(html, /my_project-for-web/);
});

test("SEO and accessibility landmarks are present", () => {
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta name="twitter:card"/);
  assert.match(html, /<link rel="canonical"/);
  assert.match(html, /<main id="main-content">/);
  assert.match(html, /Skip to content/);
  assert.match(html, /<noscript>/);
});
