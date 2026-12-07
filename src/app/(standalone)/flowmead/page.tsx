import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { GrassCanvas } from "@/components/site/grass-canvas";
import { Dashboard } from "@/components/site/demo-dashboard";
import { UseCaseCard } from "@/components/site/use-case-card";
import { heroCopy, nav, partners, sectionCopy, useCases } from "@/lib/flowmead-content";
import "./flowmead.css";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-geist" });
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: "Beranda",
  description: heroCopy.subtitle,
};

export default function FlowmeadPage() {
  return (
    <div className={`fm-root ${geist.variable} ${newsreader.variable}`}>
      {/* ---------------- HERO ---------------- */}
      <section className="fm-hero">
        <header className="fm-nav">
          <div className="fm-logo">
            <span className="fm-logo-disc" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3c4 4.5 6 7.6 6 10.2A6 6 0 0 1 6 13.2C6 10.6 8 7.5 12 3Z" fill="#142b4a" />
              </svg>
            </span>
            <span className="fm-logo-name">DEMUSTAR</span>
          </div>

          <nav className="fm-nav-links" aria-label="Navigasi utama">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="fm-nav-actions">
            <a className="fm-login" href="/masuk">
              Masuk
            </a>
            <a className="fm-cta" href={heroCopy.primary.href}>
              Mulai
            </a>
          </div>
        </header>

        <div className="fm-copy">
          <p className="fm-badge fm-rise">
            <span className="fm-badge-disc" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="#142b4a" />
                <path d="M3 13l9 5 9-5" stroke="#142b4a" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{heroCopy.badge}</span>
          </p>

          <h1 className="fm-h1 fm-rise">
            {heroCopy.titleLines[0]}
            <br />
            {heroCopy.titleLines[1]}
          </h1>

          <p className="fm-sub fm-rise">{heroCopy.subtitle}</p>

          <div className="fm-copy-actions fm-rise">
            <a className="fm-btn-black" href={heroCopy.primary.href}>
              {heroCopy.primary.label}
            </a>
            <a className="fm-tour" href={heroCopy.secondary.href}>
              <span aria-hidden="true">▷</span> {heroCopy.secondary.label}
            </a>
          </div>
        </div>

        {/* Dashboard di belakang rumput */}
        <div className="fm-dash-slot">
          <Dashboard />
        </div>

        {/* Rumput WebGL mengikuti kursor */}
        <GrassCanvas className="fm-grass" />

        {/* Logo mitra di atas rumput */}
        <div className="fm-logos" aria-hidden="true">
          <div className="fm-logos-track">
            {[...partners, ...partners].map((name, i) => (
              <span key={i}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- USE CASES ---------------- */}
      <section className="fm-cases">
        <p className="fm-tag">
          <span className="fm-tag-disc" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="#fff" />
              <path d="M3 13l9 5 9-5" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </span>
          <span>{sectionCopy.tag}</span>
        </p>

        <div className="fm-case-head">
          <h2 className="fm-h2">
            {sectionCopy.titleLines[0]}
            <br />
            {sectionCopy.titleLines[1]}
          </h2>
          <p>{sectionCopy.body}</p>
        </div>

        <div className="fm-grid">
          <div className="fm-row-1">
            {useCases.slice(0, 2).map((item) => (
              <UseCaseCard key={item.id} item={item} />
            ))}
          </div>
          {useCases.slice(2).map((item) => (
            <UseCaseCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
