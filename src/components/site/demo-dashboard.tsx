"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { workflowSteps } from "@/lib/flowmead-content";

type Pos = { x: number; y: number };

const HOME: Record<string, Pos> = {
  trigger: { x: 30, y: 175 },
  notify: { x: 330, y: 255 },
  validate: { x: 330, y: 70 },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function Dashboard() {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<Record<string, Pos>>(HOME);
  const [dragging, setDragging] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.8);
  const [published, setPublished] = useState(false);
  const [saveState, setSaveState] = useState<"saved" | "saving">("saved");
  const [hintVisible, setHintVisible] = useState(true);

  // Tilt mengikuti kursor, eased 8% per frame.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    function onMove(event: PointerEvent) {
      const rect = panel!.getBoundingClientRect();
      tx = ((event.clientX - rect.left) / rect.width - 0.5) * 9; // ±4.5°
      ty = -((event.clientY - rect.top) / rect.height - 0.5) * 8; // ±4°
    }

    function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      panel!.style.transform = `perspective(160rem) rotateY(${cx}deg) rotateX(${cy}deg)`;
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const startDrag = useCallback(
    (id: string, event: React.PointerEvent<HTMLDivElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const start = positions[id];
      const pointerStart = { x: event.clientX, y: event.clientY };
      const scale = zoom;

      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(id);
      setHintVisible(false);

      function onMove(moveEvent: PointerEvent) {
        const dx = (moveEvent.clientX - pointerStart.x) / scale;
        const dy = (moveEvent.clientY - pointerStart.y) / scale;
        setPositions((prev) => ({
          ...prev,
          [id]: {
            x: clamp(start.x + dx, 0, rect.width / scale - 180),
            y: clamp(start.y + dy, 0, rect.height / scale - 70),
          },
        }));
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        setDragging(null);
        setSaveState("saving");
        window.setTimeout(() => setSaveState("saved"), 700);
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [positions, zoom],
  );

  const trigger = positions.trigger;

  return (
    <div ref={panelRef} className="fm-dash">
      <aside className="fm-side">
        <div className="fm-side-brand">
          <span className="fm-side-disc">D</span>
          <span>DEMUSTAR</span>
        </div>
        <div className="fm-side-search">Cari… ⌘ F</div>
        <p className="fm-side-label">OVERVIEW</p>
        <nav className="fm-side-nav">
          {["Beranda", "Aspirasi", "Kredensial", "Templat"].map((item, i) => (
            <span key={item} className={cn("fm-side-item", i === 1 && "is-active")}>
              <span className="fm-side-dot" />
              {item}
            </span>
          ))}
        </nav>
      </aside>

      <div className="fm-main">
        <div className="fm-top">
          <p className="fm-crumbs">
            Proyek / Kemahasiswaan / <strong>Semua Alur</strong>
          </p>
          <div className="fm-top-actions">
            <span className="fm-round">💬</span>
            <span className="fm-round">🔔</span>
            <span className="fm-ai">Dapatkan Insight ✧</span>
            <span className="fm-avatar" />
          </div>
        </div>

        <div className="fm-canvas-outer">
          <div className="fm-titlebar">
            <span className="fm-back">← Alur Aspirasi Taruna</span>
            <span className="fm-tag">DRAF</span>
            <span className="fm-saved">
              {saveState === "saving" ? "⟳ Menyimpan…" : "⟳ Tersimpan"}
            </span>
            <span className="fm-spacer" />
            <span className="fm-avatars">
              <i />
              <i />
              <i />
            </span>
            <span className="fm-pill">Simpan</span>
            <button
              type="button"
              onClick={() => setPublished((v) => !v)}
              className={cn("fm-pill is-dark", published && "is-published")}
            >
              {published ? "Terbit ✓" : "Terbitkan"}
            </button>
          </div>

          <div className="fm-tools">
            <button
              type="button"
              aria-label="Reset tata letak"
              onClick={() => {
                setPositions(HOME);
                setZoom(0.8);
              }}
              className="fm-tool"
            >
              ↶
            </button>
            <button
              type="button"
              aria-label="Perkecil"
              onClick={() => setZoom((z) => clamp(z - 0.1, 0.6, 1.1))}
              className="fm-tool"
            >
              −
            </button>
            <span className="fm-zoom">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              aria-label="Perbesar"
              onClick={() => setZoom((z) => clamp(z + 0.1, 0.6, 1.1))}
              className="fm-tool"
            >
              +
            </button>
            {hintVisible && <span className="fm-hint">✥ Geser langkahnya</span>}
          </div>

          <div ref={canvasRef} className="fm-canvas">
            <svg className="fm-links" aria-hidden="true">
              {[positions.notify, positions.validate].map((pos, i) => {
                const x1 = trigger.x + 160;
                const y1 = trigger.y + 34;
                const x2 = pos.x;
                const y2 = pos.y + 24;
                const mid = (x1 + x2) / 2;
                return (
                  <path
                    key={i}
                    d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke="#E8853A"
                    strokeWidth="2"
                    className="fm-dash-line"
                  />
                );
              })}
            </svg>

            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: `scale(${zoom})`,
                transformOrigin: "0 0",
              }}
            >
              {workflowSteps.map((step) => {
                const pos = positions[step.id];
                return (
                  <div
                    key={step.id}
                    onPointerDown={(event) => startDrag(step.id, event)}
                    style={{ left: pos.x, top: pos.y }}
                    className={cn(
                      "fm-step",
                      step.tone === "lilac" && "is-lilac",
                      step.tone === "pill" && "is-pill",
                      dragging === step.id && "is-dragging",
                    )}
                  >
                    {step.tone === "pill" && <span className="fm-step-disc" />}
                    <span>
                      <span className="fm-kicker">{step.kicker} ⋮</span>
                      <span className="fm-label">{step.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
