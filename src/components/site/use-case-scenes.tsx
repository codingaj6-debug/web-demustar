"use client";

import { useEffect, useRef } from "react";

/**
 * Mainan fisika dua cakram yang dihubungkan rod kaku 12.3rem.
 *
 * Ceiling (sengaja): fisika sederhana — pegas ke posisi rumah + tarikan kursor
 * dalam radius 20rem, rod dijaga panjang tetap dengan satu iterasi koreksi.
 * Tidak ada tabrakan atau redaman sudut. Cukup untuk efek mainan.
 */

const ROD = 123; // px pada skala kartu
const HOME_A = { x: 130, y: 78 };
const HOME_B = { x: 300, y: 190 };
const ATTRACT = 200; // px
const SPRING = 0.04;
const DAMP = 0.9;

type Body = { x: number; y: number; vx: number; vy: number };

export function OrbitScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);
  const rodRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const a: Body = { ...HOME_A, vx: 0, vy: 0 };
    const b: Body = { ...HOME_B, vx: 0, vy: 0 };
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let held: Body | null = null;

    function apply(body: Body, home: { x: number; y: number }) {
      body.vx += (home.x - body.x) * SPRING;
      body.vy += (home.y - body.y) * SPRING;

      if (pointer.active) {
        const dx = pointer.x - body.x;
        const dy = pointer.y - body.y;
        const dist = Math.hypot(dx, dy);
        if (dist < ATTRACT && dist > 1) {
          const pull = (1 - dist / ATTRACT) * 1.6;
          body.vx += (dx / dist) * pull;
          body.vy += (dy / dist) * pull;
        }
      }

      body.vx *= DAMP;
      body.vy *= DAMP;
      body.x += body.vx;
      body.y += body.vy;
    }

    function tick() {
      raf = requestAnimationFrame(tick);
      if (held) {
        held.x = pointer.x;
        held.y = pointer.y;
        held.vx = 0;
        held.vy = 0;
      } else {
        apply(a, HOME_A);
        apply(b, HOME_B);
      }

      // Jaga jarak rod tetap.
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const diff = (dist - ROD) / dist / 2;
      a.x += dx * diff;
      a.y += dy * diff;
      b.x -= dx * diff;
      b.y -= dy * diff;

      if (aRef.current) aRef.current.style.transform = `translate(${a.x}px, ${a.y}px)`;
      if (bRef.current) bRef.current.style.transform = `translate(${b.x}px, ${b.y}px)`;
      if (rodRef.current) {
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        rodRef.current.style.width = `${dist}px`;
        rodRef.current.style.transform = `translate(${a.x + 48}px, ${a.y + 48}px) rotate(${angle}deg)`;
      }
    }

    function onMove(event: PointerEvent) {
      const rect = wrap!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function onLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    function grab(body: Body) {
      return (event: PointerEvent) => {
        event.preventDefault();
        held = body;
        (event.target as HTMLElement).setPointerCapture(event.pointerId);
      };
    }

    function release() {
      held = null;
    }

    const aEl = aRef.current;
    const bEl = bRef.current;
    const handlers: Array<[HTMLElement, string, EventListener]> = [];
    if (aEl) handlers.push([aEl, "pointerdown", grab(a) as EventListener]);
    if (bEl) handlers.push([bEl, "pointerdown", grab(b) as EventListener]);

    wrap.addEventListener("pointermove", onMove as EventListener);
    wrap.addEventListener("pointerleave", onLeave);
    handlers.forEach(([el, type, fn]) => el.addEventListener(type, fn));
    window.addEventListener("pointerup", release);

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove as EventListener);
      wrap.removeEventListener("pointerleave", onLeave);
      handlers.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
      window.removeEventListener("pointerup", release);
    };
  }, []);

  return (
    <div className="fm-orbit" ref={wrapRef}>
      <div className="fm-rod" ref={rodRef} aria-hidden="true" />
      <div
        className="fm-orbit-disc"
        ref={aRef}
        style={{ width: "9.6rem", height: "9.6rem", touchAction: "none" }}
        aria-hidden="true"
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="7" width="18" height="13" rx="2" stroke="#0b0b0f" strokeWidth="1.8" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke="#0b0b0f" strokeWidth="1.8" />
        </svg>
      </div>
      <div
        className="fm-orbit-disc"
        ref={bRef}
        style={{ width: "7.4rem", height: "7.4rem", touchAction: "none" }}
        aria-hidden="true"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8" stroke="#0b0b0f" strokeWidth="1.8" />
          <path d="M14.5 9.2c-.6-.8-1.6-1.2-2.6-1.2-1.4 0-2.4.7-2.4 1.8 0 1.2 1.2 1.6 2.6 1.9 1.5.3 2.7.8 2.7 2.1 0 1.2-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.8-1.3" stroke="#0b0b0f" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
