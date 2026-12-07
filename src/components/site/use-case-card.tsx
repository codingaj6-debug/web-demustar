"use client";

import { useRef, useState } from "react";
import type { UseCase } from "@/lib/flowmead-content";
import { OrbitScene } from "@/components/site/use-case-scenes";

const GRASS_BY_SCENE: Record<UseCase["scene"], string> = {
  orbit: "/flowmead/card-hill.webp",
  steps: "/flowmead/card-hill.webp",
  chart: "/flowmead/card-grass.webp",
};

export function UseCaseCard({ item }: { item: UseCase }) {
  const cardRef = useRef<HTMLElement>(null);
  const [shift, setShift] = useState(0);

  function onMove(event: React.PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    // Rumput bergeser maks 1.6rem melawan pointer.
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    setShift(-nx * 3.2);
  }

  const isChart = item.scene === "chart";

  return (
    <article
      ref={cardRef}
      className="fm-card"
      onPointerMove={onMove}
      onPointerLeave={() => setShift(0)}
    >
      <div
        className="fm-card-grass"
        style={{
          backgroundImage: `url(${GRASS_BY_SCENE[item.scene]})`,
          transform: `translateX(${shift}rem)`,
        }}
        aria-hidden="true"
      />
      <div className="fm-card-fade" aria-hidden="true" />

      <div
        className={
          isChart
            ? "fm-card-body is-bottom"
            : item.scene === "orbit"
              ? "fm-card-body is-center"
              : "fm-card-body"
        }
      >
        <h3 className="fm-card-title">{item.title}</h3>
        <p>{item.body}</p>
      </div>

      {item.scene === "orbit" && <OrbitScene />}
      {item.scene === "steps" && <StepsScene />}
      {item.scene === "chart" && <ChartScene />}
    </article>
  );
}

/* ---------- Scene 2: baris langkah ---------- */

const MINI_STEPS = [
  { kicker: "Masuk", label: "Aspirasi taruna diterima", chips: [] as string[] },
  { kicker: "Ekstrak", label: "Kumpulkan detail aspirasi", chips: ["nama", "unit", "jenis", "tanggal"] },
  { kicker: "Verifikasi", label: "Validasi isi aspirasi", chips: [] as string[] },
];

function StepsScene() {
  return (
    <div className="fm-steps-scene">
      {MINI_STEPS.map((step) => (
        <div className="fm-mini" key={step.label}>
          <span className="fm-mini-kicker">{step.kicker} ⋮</span>
          <span className="fm-mini-label">{step.label}</span>
          {step.chips.length > 0 && (
            <div className="fm-chips">
              {step.chips.map((chip) => (
                <span className="fm-chip" key={chip}>
                  {chip}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Scene 3: grafik ---------- */

const CURVE = "M0 150 C 60 138, 120 118, 200 96 S 320 54, 400 26";

function ChartScene() {
  const [hover, setHover] = useState<number | null>(null);
  const t = hover ?? 0.42;
  const leads = Math.round(38 + t * 222);
  const pct = Math.round(4 + t * 23);
  const x = t * 400;
  const y = 150 - t * 124;

  return (
    <div className="fm-chart-scene">
      <p className="fm-chart-label">Tren Keterlibatan Taruna</p>
      <div className="fm-chart-top">
        <span className="fm-chart-pct">+{pct}%</span>
        <span className="fm-chart-label">Kenaikan partisipasi</span>
      </div>

      <svg
        className="fm-chart-svg"
        viewBox="0 0 400 170"
        preserveAspectRatio="none"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setHover(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
        }}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label={`Grafik tren partisipasi, ${leads} aspirasi`}
      >
        <path d={`${CURVE} L 400 170 L 0 170 Z`} fill="rgba(255,255,255,0.1)" />
        <path d={CURVE} fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
        <line x1={x} y1={y} x2={x} y2={170} stroke="rgba(255,255,255,0.45)" strokeDasharray="4 4" />
        <circle cx={x} cy={y} r="9" fill="rgba(246,241,228,0.25)" />
        <circle cx={x} cy={y} r="4.5" fill="#f6f1e4" />
      </svg>

      <p className="fm-chart-label" style={{ marginTop: "0.8rem" }}>
        {leads} aspirasi tercatat
      </p>
    </div>
  );
}
