import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PRIVACY_APP_PARAGRAPHS,
  PRIVACY_EFFECTIVE,
  PRIVACY_SCOPE,
  PRIVACY_WEBSITE_PARAGRAPHS,
} from "./privacyPolicy.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const page = readFileSync(join(root, "src/pages/LandingPrivacy.jsx"), "utf8");
const text = [PRIVACY_SCOPE, ...PRIVACY_APP_PARAGRAPHS, ...PRIVACY_WEBSITE_PARAGRAPHS].join(" ");

test("final policy covers iOS and Android, location rounding, push tokens, and contacts", () => {
  assert.equal(PRIVACY_EFFECTIVE, "December 10, 2026");
  assert.match(text, /iOS and Android/);
  assert.match(text, /rounded to roughly 11 kilometers/);
  assert.match(text, /Push notification tokens are stored solely to deliver Tornado, Severe Thunderstorm, and Flash Flood Warnings/);
  assert.match(text, /never uploaded to our servers/);
  assert.match(text, /no analytics, no tracking SDKs, and no third-party advertising/);
});

test("the page has no draft or publish-prep notes", () => {
  assert.doesNotMatch(page + text, /draft/i);
  assert.doesNotMatch(page + text, /Before you publish/i);
  assert.doesNotMatch(page + text, /Review it before/i);
  assert.match(page, /PRIVACY_APP_PARAGRAPHS/);
});
