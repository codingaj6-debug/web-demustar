import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import {
  about,
  aspirationCta,
  galleryPreview,
  latestActivities,
  latestNews,
  shortStructure,
  visionMission,
} from "@/lib/home-content";

function SectionHeading({
  id,
  eyebrow,
  title,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {eyebrow}
        </p>
        <h2
          id={id}
          className="text-balance mt-2 text-2xl font-semibold tracking-[-0.02em] text-sand sm:text-3xl"
        >
          {title}
        </h2>
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-gold"
        >
          {action.label}
          <ArrowRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <SectionHeading
          id="about-title"
          eyebrow="Profil Organisasi"
          title="Merawat tradisi, membuka ruang suara."
        />
      </Reveal>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal delay={0.05}>
          <p className="text-base leading-8 text-muted-foreground">
            {about.body}
          </p>
          <ul className="mt-6 space-y-3">
            {about.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-6">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass glass-sheen rounded-2xl p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Visi
            </h3>
            <p className="mt-3 text-sm leading-7 text-sand">
              {visionMission.vision}
            </p>
            <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Misi
            </h3>
            <ol className="mt-3 space-y-2.5">
              {visionMission.missions.map((mission, index) => (
                <li key={mission} className="flex gap-3 text-sm leading-6">
                  <span className="mt-0.5 font-mono text-xs text-gold/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-muted-foreground">{mission}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StructureSection() {
  return (
    <section aria-labelledby="structure-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="glass rounded-3xl px-6 py-12 sm:px-10 sm:py-14">
        <Reveal>
          <SectionHeading
            id="structure-title"
            eyebrow="Kepengurusan"
            title="Struktur singkat pengurus."
            action={{ label: "Lihat struktur lengkap", href: "/struktur" }}
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shortStructure.map((person, index) => (
            <Reveal as="li" key={`${person.division}-${index}`} delay={index * 0.06}>
              <article className="glass glass-sheen group h-full rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-gold/50">
                <div className="flex size-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-sm font-semibold text-gold">
                  {person.role.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-sand">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm text-gold">{person.role}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {person.division}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.1}>
          <p className="mt-6 text-xs text-muted-foreground/80">
            Nama dan foto pengurus masih placeholder sampai diisi admin.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function NewsSection() {
  return (
    <section aria-labelledby="news-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <SectionHeading
          id="news-title"
          eyebrow="Publikasi"
          title="Berita terbaru."
          action={{ label: "Semua berita", href: "/berita" }}
        />
      </Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {latestNews.map((article, index) => (
          <Reveal as="li" key={article.slug} delay={index * 0.07}>
            <article className="glass glass-sheen group h-full overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-gold/40">
              {/* Thumbnail placeholder */}
              <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy/60 to-surface/40">
                <div className="flex h-full items-center justify-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                  Thumbnail 16:10
                </div>
              </div>
              <div className="border-t border-white/10 p-5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full border border-gold/30 px-2 py-0.5 text-gold">
                    {article.category}
                  </span>
                  <time
                    dateTime={article.date}
                    className="text-muted-foreground"
                  >
                    {formatDate(article.date)}
                  </time>
                </div>
                <h3 className="mt-3 text-base font-semibold leading-6 text-sand">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="link-underline decoration-gold/60"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {article.excerpt}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

const statusStyles: Record<string, string> = {
  Mendatang: "border-gold/40 text-gold",
  Berlangsung: "border-emerald-400/40 text-emerald-300",
  Arsip: "border-border text-muted-foreground",
};

export function ActivitiesSection() {
  return (
    <section aria-labelledby="activities-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="glass rounded-3xl px-6 py-12 sm:px-10 sm:py-14">
        <Reveal>
          <SectionHeading
            id="activities-title"
            eyebrow="Agenda"
            title="Kegiatan terbaru."
            action={{ label: "Semua kegiatan", href: "/kegiatan" }}
          />
        </Reveal>
        <ul className="glass glass-sheen mt-8 divide-y divide-white/10 overflow-hidden rounded-2xl">
          {latestActivities.map((activity, index) => (
            <Reveal as="li" key={activity.slug} delay={index * 0.06}>
              <article className="group flex flex-col gap-3 p-5 transition-colors hover:bg-white/[0.06] sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-full border px-2 py-0.5 ${statusStyles[activity.status]}`}
                    >
                      {activity.status}
                    </span>
                    <time
                      dateTime={activity.date}
                      className="text-muted-foreground"
                    >
                      {formatDate(activity.date)}
                    </time>
                  </div>
                  <h3 className="mt-2 truncate text-sm font-semibold text-sand">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {activity.location}
                  </p>
                </div>
                <Link
                  href="/kegiatan"
                  aria-label={`Detail kegiatan: ${activity.title}`}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-glass-border bg-white/5 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm transition-colors group-hover:border-gold/50 group-hover:text-gold sm:self-auto"
                >
                  Detail
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AspirationCtaSection() {
  return (
    <section aria-labelledby="aspiration-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="glass-strong glass-sheen relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-64 rounded-full bg-gold/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 size-56 rounded-full border border-gold/20"
          />
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 size-32 rounded-full border border-gold/15"
          />
          <div className="relative max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Aspirasi Taruna
            </p>
            <h2
              id="aspiration-title"
              className="text-balance mt-2 text-2xl font-semibold tracking-[-0.02em] text-sand sm:text-3xl"
            >
              {aspirationCta.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {aspirationCta.body}
            </p>
            <Link
              href={aspirationCta.cta.href}
              className="group mt-7 inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-gold/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {aspirationCta.cta.label}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function GallerySection() {
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="glass rounded-3xl px-6 py-12 sm:px-10 sm:py-14">
        <Reveal>
          <SectionHeading
            id="gallery-title"
            eyebrow="Dokumentasi"
            title="Cuplikan galeri."
            action={{ label: "Buka galeri", href: "/galeri" }}
          />
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {galleryPreview.map((photo, index) => (
            <Reveal as="li" key={photo.id} delay={index * 0.06}>
              <Link
                href="/galeri"
                className="glass group block overflow-hidden rounded-2xl transition-all duration-200 hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-white/[0.07] to-transparent">
                  <div className="flex h-full items-center justify-center p-3 text-center text-[10px] uppercase leading-4 tracking-[0.14em] text-muted-foreground/60 transition-transform duration-300 group-hover:scale-105">
                    Foto dokumentasi
                    <br />
                    placeholder
                  </div>
                </div>
                <p className="truncate border-t border-white/10 px-3 py-2 text-xs text-muted-foreground">
                  {photo.caption}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
