// Final privacy policy text for youneekproradar.com/privacy (iOS app, Android app, and this website).
export const PRIVACY_EFFECTIVE = "December 10, 2026";

export const PRIVACY_SCOPE =
  "This policy covers the YouNeeK Pro Radar apps for iOS and Android and this website, youneekproradar.com.";

export const PRIVACY_APP_PARAGRAPHS = [
  "We use your device location to center the radar map, show your local weather and warnings, auto-select the nearest NOAA Weather Radio station, register your device for severe weather push alerts, and include coordinates in the optional sheltering text you choose to send. Your precise location stays on your phone. When you turn on alerts, only a location rounded to roughly 11 kilometers is sent to our server. Location is never sold or shared with advertisers.",
  "Push notification tokens are stored solely to deliver Tornado, Severe Thunderstorm, and Flash Flood Warnings and are deleted when you turn alerts off.",
  "Weather data comes from public NOAA and Open-Meteo endpoints plus Apple WeatherKit, with no API keys attached to your identity. Radar imagery is served through the Iowa Environmental Mesonet public tile service.",
  "Emergency contacts you choose remain on your phone and are never uploaded to our servers. The sheltering message is composed in your phone's own Messages app. You press Send yourself, so no outside service handles it.",
  "We use no analytics, no tracking SDKs, and no third-party advertising.",
];

export const PRIVACY_WEBSITE_PARAGRAPHS = [
  "youneekproradar.com can show a basic briefing: active warnings, current conditions, a short forecast, and a simple radar loop. If you allow location, that briefing uses it. If you do not, the page may use an approximate location from your network, or a city you search. No sample city is shown when neither is available.",
  "Those coordinates are sent to the National Weather Service, Open-Meteo, and Iowa Environmental Mesonet so the page can fetch alerts, the forecast, and radar tiles. An IP geolocation service may be used only to estimate a starting point. This site does not store your location on our servers, does not sell it, and does not create an account for you.",
  "This website does not show ads and does not include third-party tracking pixels.",
];
