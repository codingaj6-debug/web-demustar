"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Compass } from "lucide-react";
import { hero, stats } from "@/lib/home-content";

function useCountUp(target: number, start: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = 900;
    const started = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - started) / total, 1);
      // ease-out so the number settles gently
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start]);

  // Before the number animates (or with reduced motion) show the final value,
  // so the stat is never blank and SSR markup stays identical.
  return start && value > 0 ? value : target;
}

function StatNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(value, visible);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
    </span>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const y = useSpring(rawY, { stiffness: 80, damping: 20, mass: 0.4 });

  // Note: `useReducedMotion()` is intentionally not used here. It returns `null`
  // during SSR and a boolean on the client, which changes the rendered markup and
  // breaks hydration. Reduced motion is honoured by MotionConfig (providers.tsx)
  // plus the `motion-reduce:` utilities below.
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/*
        Hero background. `hero.image` is filled by the admin through the dashboard
        (Settings → foto background hero). Until a real DEMUSTAR photo is uploaded
        we render a neutral navy/ink gradient instead of inventing an image.
        The dark overlay keeps the headline readable on every screen size, and the
        slow zoom-out runs once on load.
      */}
      <motion.div
        aria-hidden="true"
        style={{ y }}
        className="absolute inset-0 -z-10 motion-reduce:transform-none"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 motion-reduce:transform-none"
        >
          {hero.image ? (
            <Image
              src={hero.image.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-navy/45 via-transparent to-transparent" />
          )}
        </motion.div>

        {/* Subtle diagonal texture so the placeholder does not look empty. */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, #c9a227 0px, #c9a227 1px, transparent 1px, transparent 64px)",
          }}
        />

        {/* Light overlay only — the aurora field must stay visible through the
            glass panels, so the hero no longer paints an opaque backdrop. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/70 to-transparent" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="glass glass-sheen max-w-3xl rounded-3xl p-7 sm:p-10"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold backdrop-blur-sm"
          >
            <Compass className="size-3.5" aria-hidden="true" />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="text-balance mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-sand sm:text-5xl lg:text-6xl"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-gold/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {hero.primaryCta.label}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-glass-border bg-white/5 px-5 py-3 text-sm font-medium text-sand backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 text-xs text-muted-foreground/80"
          >
            {hero.image
              ? null
              : "Foto hero belum diunggah admin — sementara memakai latar netral."}
          </motion.p>
        </motion.div>

        <motion.dl
          initial="hidden"
          animate="show"
          variants={container}
          className="glass mt-8 grid grid-cols-2 gap-x-6 gap-y-8 rounded-2xl p-6 sm:mt-10 sm:p-8 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={item}>
              <dd className="text-3xl font-semibold text-gold sm:text-4xl">
                <StatNumber value={stat.value} />
                <span className="text-xl text-gold/70">+</span>
              </dd>
              <dt className="mt-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
                {stat.label}
              </dt>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
