import { Link } from "react-router-dom";
import { SUPPORT_CONTACT, YOUNEEK_HOME_URL, supportHref } from "@/lib/landing/launch";
import {
  PRIVACY_APP_PARAGRAPHS,
  PRIVACY_EFFECTIVE,
  PRIVACY_SCOPE,
  PRIVACY_WEBSITE_PARAGRAPHS,
} from "@/lib/landing/privacyPolicy";
import CopyrightLine from "@/components/landing/CopyrightLine";

export default function LandingPrivacy() {
  return (
    <div className="min-h-[100dvh] bg-black text-white">
      <header className="border-b border-white/10 px-4 py-4 md:px-8">
        <Link to="/" className="ynk-neon text-[11px] font-bold tracking-[0.32em]">
          YOUNEEK™
        </Link>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-10 md:px-8">
        <h1 className="text-4xl font-black">YouNeeK Pro Radar Privacy Policy</h1>
        <p className="mt-3 text-sm text-white/60">Effective {PRIVACY_EFFECTIVE}.</p>
        <p className="mt-4 text-sm leading-relaxed text-white/85">{PRIVACY_SCOPE}</p>

        <h2 className="mt-8 text-xl font-bold">The iOS and Android apps</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/85">
          {PRIVACY_APP_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <h2 className="mt-8 text-xl font-bold">This website</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/85">
          {PRIVACY_WEBSITE_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-white/85">
          Privacy questions:{" "}
          <a className="text-[#00ff9c] underline-offset-4 hover:underline" href={supportHref()}>
            {SUPPORT_CONTACT}
          </a>
        </p>
        <p className="mt-6 text-sm">
          <Link to="/" className="text-[#00ff9c] underline-offset-4 hover:underline">
            Back to YouNeeK Pro Radar
          </Link>
          <span className="mx-2 text-white/40" aria-hidden="true">
            ·
          </span>
          <Link to="/support" className="text-[#00ff9c] underline-offset-4 hover:underline">
            Support
          </Link>
          <span className="mx-2 text-white/40" aria-hidden="true">
            ·
          </span>
          <a href={YOUNEEK_HOME_URL} className="text-[#00ff9c] underline-offset-4 hover:underline">
            youneek.dev
          </a>
        </p>
      </main>
      <footer className="px-4 pb-8 text-center">
        <CopyrightLine />
      </footer>
    </div>
  );
}
