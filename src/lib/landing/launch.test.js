import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import {
  APP_DOWNLOAD_LABEL,
  APP_DOWNLOAD_URL,
  DATA_SOURCES_BODY,
  DATA_SOURCES_HEADING,
  EXAMPLE_SMS,
  FEATURES,
  HOW_POINTS,
  LAUNCH_NOTIFY_LABEL,
  LAUNCH_NOTIFY_SUBJECT,
  OFFLINE_BODY,
  OFFLINE_HEADING,
  ONE_TIME_PRICE,
  POSITIONING,
  SCREENSHOTS,
  SCREENSHOTS_HEADING,
  SHELTER_REVIEW_NOTE,
  SUBHEAD,
  SUPPORT_CONTACT,
  YOUNEEK_HOME_URL,
  appDownloadHref,
  appDownloadIsLive,
  launchNotifyHref,
  oneTimePriceLabel,
  supportHref,
} from "./launch.js";

test("store link stays empty, support email is published, and the one-time price is $9.99", () => {
  assert.equal(APP_DOWNLOAD_URL, "");
  assert.equal(APP_DOWNLOAD_LABEL, "Join TestFlight");
  assert.equal(appDownloadIsLive(), false);
  assert.equal(appDownloadHref(), "#waitlist");
  assert.equal(appDownloadHref("not a url"), "#waitlist");
  assert.equal(appDownloadIsLive("https://testflight.apple.com/join/example"), true);
  assert.equal(ONE_TIME_PRICE, "$9.99");
  assert.equal(oneTimePriceLabel(), "$9.99");
  assert.equal(oneTimePriceLabel("4.99"), "$4.99");
  assert.equal(oneTimePriceLabel("$4.99"), "$4.99");
  assert.equal(SUPPORT_CONTACT, "andrewgray@youneek.xyz");
  assert.equal(supportHref(), "mailto:andrewgray@youneek.xyz");
  assert.equal(supportHref("andrew@example.com"), "mailto:andrew@example.com");
  assert.equal(supportHref("https://youneek.dev/support"), "https://youneek.dev/support");
  assert.equal(YOUNEEK_HOME_URL, "https://youneek.dev");
});

test("homepage metadata uses the positioning line and skips generic weather-app wording", () => {
  const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8");
  assert.equal(POSITIONING, "Tactical NEXRAD radar + real NWS polygons + one-tap emergency shelter text. Ad-free. One-time purchase.");
  assert.equal(html.split(POSITIONING).length - 1, 3);
  assert.match(html, /property="og:description"/);
  assert.match(html, /name="twitter:description"/);
  assert.equal(/weather app/i.test(html), false);
});

test("launch copy matches the current radar app", () => {
  const published = JSON.stringify({ FEATURES, HOW_POINTS, SUBHEAD, SHELTER_REVIEW_NOTE });
  assert.match(SUBHEAD, /nearest NOAA Weather Radio station and frequency/);
  assert.match(SUBHEAD, /NEXRAD mosaics/);
  assert.match(published, /Iowa Mesonet base reflectivity, refreshed automatically/);
  assert.match(published, /Individual radar sites are in Layers/);
  assert.match(published, /Tornado, severe thunderstorm, flood, and winter/);
  assert.match(published, /last forecast and alerts stay available offline/);
  assert.match(SHELTER_REVIEW_NOTE, /tap Send/);
  assert.equal(/listen|stream|play the|in-app audio/i.test(published), false);
  assert.equal(published.includes("works offline for core"), false);
  assert.equal(published.includes("Making it rain"), false);
  assert.match(EXAMPLE_SMS, /maps\.google\.com/);
  assert.match(EXAMPLE_SMS, /37\.0000, -97\.0000/);
});

test("landing page is bare minimum: try the radar, get the app, privacy and support", () => {
  const page = readFileSync(new URL("../../pages/Landing.jsx", import.meta.url), "utf8");
  assert.match(page, /Try the live radar/);
  assert.match(page, /RADAR_APP_URL/);
  assert.match(page, /AppDownloadLink/);
  assert.match(page, /APP_ADDS_LINE/);
  assert.match(page, /href="\/privacy"/);
  assert.match(page, /href="\/support"/);
  assert.match(page, /launchNotifyHref/);
  assert.match(page, /SCREENSHOTS/);
  assert.match(page, /DATA_SOURCES_BODY/);
  assert.match(page, /OFFLINE_BODY/);
  for (const clutter of ["FeatureCards", "HowItWorks", "PricingBlock", "SafetySms", "NeonSigns", "WeatherDesk", "MapPreview", "useVisitorWeather"]) {
    assert.equal(page.includes(clutter), false, clutter);
  }
  const link = readFileSync(new URL("../../components/landing/AppDownloadLink.jsx", import.meta.url), "utf8");
  assert.match(link, /Coming soon/);
  assert.equal(link.includes("#waitlist"), false);
});

test("the site has only the minimal landing, privacy, support, and locked pages", () => {
  const app = readFileSync(new URL("../../App.jsx", import.meta.url), "utf8");
  for (const page of ["Forecast", "Hourly", "Daily", "Radio", "Globe", "Contacts", "Settings", "Radar\""]) {
    assert.equal(app.includes(`import("./pages/${page.replace('"', "")}")`), false, page);
  }
  assert.match(app, /<Route path="\/Radar" element={<RadarPreviewRedirect \/>} \/>/);
  assert.match(app, /LOCKED_PATHS = \["\/Forecast", "\/Hourly", "\/Daily", "\/Radio", "\/Globe", "\/Contacts", "\/Settings"\]/);
  assert.match(app, /window\.location\.replace\(RADAR_APP_URL\)/);
});

test("every youneekproradar.com page footer carries the trademark and copyright line", async () => {
  const { COPYRIGHT_LINE } = await import("./launch.js");
  assert.equal(COPYRIGHT_LINE, "YouNeeK™ · © 2026 Andrew Gray");
  for (const page of ["pages/Landing", "pages/LandingPrivacy", "pages/LandingSupport", "pages/LandingLocked", "lib/PageNotFound"]) {
    const source = readFileSync(new URL(`../../${page}.jsx`, import.meta.url), "utf8");
    assert.match(source, /<footer[\s\S]*<CopyrightLine[\s\S]*<\/footer>/, page);
  }
});

test("product names carry the trademark mark where they are prominent", () => {
  const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");
  const html = read("index.html");
  assert.match(html, /<title>YouNeeK™ Pro Radar™<\/title>/);
  assert.match(html, /og:title" content="YouNeeK™ Pro Radar™"/);
  assert.match(read("src/main.jsx"), /document\.title = "YouNeeK™ Pro Radar™"/);
  assert.equal(JSON.parse(read("public/manifest.json")).name, "YouNeeK™ Pro Radar™");
  assert.match(read("src/pages/Landing.jsx"), /YouNeeK™ Pro <span className="ynk-neon">Radar™<\/span>/);
  assert.match(read("src/pages/LandingSupport.jsx"), /Support · YouNeeK™ Pro Radar™/);
  assert.match(read("src/pages/LandingLocked.jsx"), /This is in the YouNeeK™ Pro Radar™ app/);
  for (const page of ["src/pages/LandingPrivacy.jsx", "src/pages/LandingSupport.jsx"]) assert.match(read(page), /YOUNEEK™/);
  assert.match(read("README.md"), /^# YouNeeK™ Pro Radar™/);
});

test("launch notify link is a mailto with no form or email storage", () => {
  assert.equal(LAUNCH_NOTIFY_LABEL, "Get notified at launch");
  assert.equal(LAUNCH_NOTIFY_SUBJECT, "ProRadar launch list");
  assert.equal(launchNotifyHref(), "mailto:andrewgray@youneek.xyz?subject=ProRadar%20launch%20list");
  assert.equal(launchNotifyHref("not-an-email"), "#waitlist");
  const page = readFileSync(new URL("../../pages/Landing.jsx", import.meta.url), "utf8");
  assert.match(page, /launchNotifyHref\(\)/);
  assert.equal(/<form[\s>]/i.test(page), false);
  assert.equal(/analytics|gtag|googletagmanager|facebook\.net|plausible|mixpanel|segment\./i.test(page), false);
});

test("data source copy matches the radar app and does not invent Level II", () => {
  assert.equal(DATA_SOURCES_HEADING, "Where the data comes from");
  assert.match(DATA_SOURCES_BODY, /NEXRAD Level III/);
  assert.match(DATA_SOURCES_BODY, /Iowa Mesonet/);
  assert.match(DATA_SOURCES_BODY, /national N0Q reflectivity mosaic/);
  assert.match(DATA_SOURCES_BODY, /N0U base velocity/);
  assert.match(DATA_SOURCES_BODY, /N0S storm-relative velocity/);
  assert.match(DATA_SOURCES_BODY, /RainViewer/);
  assert.match(DATA_SOURCES_BODY, /api\.weather\.gov/);
  assert.match(DATA_SOURCES_BODY, /\/api\/alerts/);
  assert.match(DATA_SOURCES_BODY, /every 5 minutes/);
  assert.match(DATA_SOURCES_BODY, /60 seconds/);
  assert.equal(/Level II\b/.test(DATA_SOURCES_BODY), false);
  assert.equal(/Level 2\b/.test(DATA_SOURCES_BODY), false);
});

test("offline copy matches real caching and SMS draft behavior", () => {
  assert.equal(OFFLINE_HEADING, "When the signal drops");
  assert.match(OFFLINE_BODY, /service worker/);
  assert.match(OFFLINE_BODY, /180 recently viewed radar and map tiles/);
  assert.match(OFFLINE_BODY, /last NWS alert set/);
  assert.match(OFFLINE_BODY, /last forecast/);
  assert.match(OFFLINE_BODY, /NOAA Weather Radio/);
  assert.match(OFFLINE_BODY, /does not play or stream the audio/);
  assert.match(OFFLINE_BODY, /Messages app/);
  assert.match(OFFLINE_BODY, /Nothing is sent until you tap Send/);
  assert.equal(/lightweight data mode/i.test(OFFLINE_BODY), false);
  assert.equal(/works fully offline/i.test(OFFLINE_BODY), false);
});

test("screenshot section uses compact webp frames with alt text", () => {
  assert.equal(SCREENSHOTS_HEADING, "See the app");
  assert.deepEqual(SCREENSHOTS.map((shot) => shot.id), ["radar", "velocity", "safety"]);
  assert.deepEqual(SCREENSHOTS.map((shot) => shot.src), [
    "/landing/radar-ui.webp",
    "/landing/velocity.webp",
    "/landing/im-safe.webp",
  ]);
  for (const shot of SCREENSHOTS) {
    assert.match(shot.alt, /YouNeeK™|I’m Safe|I Need Help/);
    assert.equal(shot.src.endsWith(".webp"), true);
    assert.equal(shot.width, 750);
    assert.equal(shot.height, 1334);
  }
  const page = readFileSync(new URL("../../pages/Landing.jsx", import.meta.url), "utf8");
  assert.match(page, /shot\.alt/);
  assert.match(page, /loading="lazy"/);
});

test("landing screenshot files are compact webp assets", () => {
  for (const shot of SCREENSHOTS) {
    const file = new URL(`../../../public${shot.src}`, import.meta.url);
    const stat = statSync(file);
    assert.ok(stat.size > 8_000, `${shot.id} too small`);
    assert.ok(stat.size < 150_000, `${shot.id} too large`);
  }
});
