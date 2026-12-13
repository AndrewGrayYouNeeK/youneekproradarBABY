/**
 * App-launch switchboard for the landing page.
 * TODO(Andrew): fill APP_DOWNLOAD_URL before the App Store goes live.
 * Do not invent a TestFlight or App Store URL.
 */

/** TODO(Andrew): paste the TestFlight or App Store URL. Leave "" until it exists. */
export const APP_DOWNLOAD_URL = "";

/**
 * TODO(Andrew): keep "Join TestFlight" until APP_DOWNLOAD_URL is the App Store
 * link, then change this to "Get the App".
 */
export const APP_DOWNLOAD_LABEL = "Join TestFlight";

/** Andrew's one-time App Store price. The pricing section shows this amount. */
export const ONE_TIME_PRICE = "$9.99";

/** Public support email. The /support page and privacy page link to this with mailto. */
export const SUPPORT_CONTACT = "andrewgray@youneek.xyz";

/** Site title and social cards. Do not swap this for generic weather-app wording. */
export const POSITIONING =
  "Tactical NEXRAD radar + real NWS polygons + one-tap emergency shelter text. Ad-free. One-time purchase.";

export const YOUNEEK_HOME_URL = "https://youneek.dev";

export const HEADLINE = "Tactical radar. Live alerts. One-tap shelter.";

/**
 * NOAA Weather Radio finds the nearest NWS transmitter and shows its call sign
 * and frequency. The app does not play or stream the audio.
 */
export const SUBHEAD =
  "Live NEXRAD mosaics, NWS warning polygons, your nearest NOAA Weather Radio station and frequency, and one-tap “I’m Safe” and “I Need Help” buttons that open a text to your people with your location.";

export const PURCHASE_LINE = "Ad-free. One-time purchase.";

/** Minimal landing page copy. */
export const MINIMAL_TAGLINE = "Tactical radar. Live alerts. Free to try on the web.";

/** What the paid app adds on top of the free web preview. */
export const APP_ADDS_LINE =
  "The app adds velocity, tornado hooks, storm distance, rain-in-minutes, detailed alerts, NOAA Weather Radio, and one-tap I’m Safe / I Need Help texts. $9.99 once. No ads. No subscription.";

/** Shown under Get the App until APP_DOWNLOAD_URL is set. */
export const APP_COMING_SOON = "Coming soon to the App Store and Google Play";

export const LAUNCH_NOTIFY_LABEL = "Get notified at launch";
export const LAUNCH_NOTIFY_SUBJECT = "ProRadar launch list";

/** mailto waitlist only. No form and no email storage. */
export function launchNotifyHref(contact = SUPPORT_CONTACT, subject = LAUNCH_NOTIFY_SUBJECT) {
  const email = String(contact || "").trim();
  if (!email.includes("@") || email.includes(" ")) return "#waitlist";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Accurate to youneek-pro-radarYNK222 main.
 * Tiles: src/lib/radar/ridgeTiles.js (Iowa Mesonet N0Q/N0U/N0S).
 * Loops: src/lib/radar/rainviewer.js and src/components/radar/RadarDisplay.jsx.
 * Alerts: functions/api/alerts.js (api.weather.gov) polled every 5 minutes
 * from RadarDisplay.jsx. Live (non-loop) tiles also reload on that 5-minute
 * timer. Scan age updates every 60 seconds (RadarFrameStatus / productAge).
 * Product codes N0Q, N0U, and N0S are NEXRAD Level III products. The app
 * does not fetch NEXRAD Level II volume scans.
 */
export const DATA_SOURCES_HEADING = "Where the data comes from";
export const DATA_SOURCES_BODY =
  "Radar comes from NEXRAD Level III products served as tiles by Iowa Mesonet: a national N0Q reflectivity mosaic, plus single-site N0Q reflectivity, N0U base velocity, and N0S storm-relative velocity. Loops and future frames come from RainViewer. Warning polygons come from the National Weather Service at api.weather.gov, through the app’s /api/alerts endpoint. The live (non-loop) radar layer and the warning polygons each reload every 5 minutes. Scan age on the map updates every 60 seconds.";

/**
 * Accurate to public/sw.js, src/main.jsx, src/lib/offlineCache.js,
 * src/components/radar/RadarDisplay.jsx, src/hooks/useUnifiedWeather.js,
 * src/lib/nwr/loadStations.js, src/pages/Radio.jsx, and src/lib/safety/sms.js.
 * Does not claim a lightweight data mode or a full offline mosaic.
 */
export const OFFLINE_HEADING = "When the signal drops";
export const OFFLINE_BODY =
  "Once the app has loaded, a service worker keeps the app shell and up to 180 recently viewed radar and map tiles, and it can fall back to the last successful weather and alert responses if the network fails. The last NWS alert set and the last forecast are also saved on the device and can still be shown when a refresh fails. NOAA Weather Radio shows the nearest station and frequency from a listing that can be reused from the device; the app does not play or stream the audio. I’m Safe and I Need Help open a draft in your phone’s Messages app. Nothing is sent until you tap Send.";

export const SCREENSHOTS_HEADING = "See the app";
export const SCREENSHOTS = [
  {
    id: "radar",
    src: "/landing/radar-ui.webp",
    width: 750,
    height: 1334,
    alt: "YouNeeK™ Pro Radar™ reflectivity view of the Hurricane Harvey replay, with warning polygons over the Texas coast and a Hurricane Warning banner.",
    caption: "Hurricane Harvey replay, reflectivity with warning polygons",
  },
  {
    id: "velocity",
    src: "/landing/velocity.webp",
    width: 750,
    height: 1334,
    alt: "YouNeeK™ Pro Radar™ base velocity view of the eye of Hurricane Harvey from the KCRP N0U product during the replay.",
    caption: "Hurricane Harvey replay, base velocity around the eye",
  },
  {
    id: "safety",
    src: "/landing/im-safe.webp",
    width: 750,
    height: 1334,
    alt: "Help Me and I’m Sheltering buttons under a Hurricane Warning banner on the YouNeeK™ Pro Radar™ map during the Hurricane Harvey replay.",
    caption: "Help Me / I’m Sheltering during a hurricane warning",
  },
];

export const TITLE_LINE = "Tactical NEXRAD. Live alerts. One-tap shelter.";

export const NEON_LINE = "Designed for the people who actually watch the radar.";

export const SAFETY_HEADING = "When it counts, one tap is enough.";

export const SAFETY_BODY =
  "Set up your safety contacts the first time you open the app. Then tap “I’m Safe” or “I Need Help” and the app opens a text to them with your location and a map link. No typing. No searching for numbers. Just a clear signal of where you are.";

export const SAFETY_CLOSE = "Built for the moments when the sky turns serious.";

/** Supporting detail. Does not replace Andrew's safety paragraph. */
export const SHELTER_REVIEW_NOTE =
  "On iOS you review the draft and tap Send in Messages. Nothing is sent until you do. Contacts stay on your phone. The buttons show when a warning or watch covers your location.";

/** Fixed example. Not the visitor's location and not a sent message. */
export const EXAMPLE_SMS = [
  "I'm safe. Tornado Warning is in effect near Dallas, TX. Here's where I am:",
  "37.0000, -97.0000",
  "https://maps.google.com/?q=37.0000,-97.0000",
].join("\n");

/**
 * The default radar is the Iowa Mesonet national reflectivity mosaic.
 * It reloads on a five-minute timer. Single-site reflectivity and velocity
 * are chosen in Layers.
 */
export const FEATURES = [
  {
    id: "nexrad",
    title: "Live NEXRAD",
    body: "Iowa Mesonet base reflectivity, refreshed automatically. See what’s actually out there.",
  },
  {
    id: "alerts",
    title: "NWS Alerts",
    body: "Tornado, severe thunderstorm, flood, and winter warnings drawn as real polygons on the map.",
  },
  {
    id: "shelter",
    title: "I’m Safe / I Need Help",
    body: "One tap opens a text with your location and a map link for the people who need to know. You tap Send.",
  },
  {
    id: "purchase",
    title: "No ads. No subscription.",
    body: "Pay once. Keep it forever.",
  },
];

export const HOW_HEADING = "Radar when you need it. Safety when it matters.";

/**
 * How-it-works lines that match youneek-pro-radarYNK222 main.
 * Offline covers the app shell and the last forecast and alerts, not live radar tiles.
 */
export const HOW_POINTS = [
  "Live national mosaic, refreshed automatically. Individual radar sites are in Layers.",
  "Real NWS warning outlines, not just text alerts.",
  "Finds your nearest NOAA Weather Radio station and frequency.",
  "Location-aware. Once loaded, the app shell and the last forecast and alerts stay available offline.",
];

export const SCREEN_PLACEHOLDERS = [
  {
    id: "radar",
    title: "Radar",
    caption: "Placeholder screen. Replace with a phone screenshot of the national mosaic.",
  },
  {
    id: "alerts",
    title: "Alerts",
    caption: "Placeholder screen. Replace with a phone screenshot of NWS warning polygons.",
  },
  {
    id: "shelter",
    title: "Shelter",
    caption: "Placeholder screen. Replace with a phone screenshot of the shelter text flow.",
  },
];

export function appDownloadHref(url = APP_DOWNLOAD_URL) {
  const value = String(url || "").trim();
  if (!/^https?:\/\//i.test(value)) return "#waitlist";
  return value;
}

export function appDownloadIsLive(url = APP_DOWNLOAD_URL) {
  return appDownloadHref(url) !== "#waitlist";
}

export function oneTimePriceLabel(amount = ONE_TIME_PRICE) {
  const value = String(amount || "").trim();
  if (!value) return "";
  return value.startsWith("$") ? value : `$${value}`;
}

export function supportHref(contact = SUPPORT_CONTACT) {
  const value = String(contact || "").trim();
  if (!value) return "#support";
  if (/^https?:\/\//i.test(value)) return value;
  if (value.includes("@") && !value.includes(" ")) return `mailto:${value}`;
  return "#support";
}

export const COPYRIGHT_LINE = "YouNeeK™ · © 2026 Andrew Gray";
