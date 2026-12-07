"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Clock, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { newsArchive, newsCategories, type NewsItem } from "@/lib/home-content";

const PAGE_SIZE = 6;
const ALL = "Semua";
const tabs = [ALL, ...newsCategories] as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function NewsCard({ article }: { article: NewsItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)]">
      {/* Thumbnail placeholder — replaced by the uploaded image on the detail page. */}
      <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy/60 to-surface">
        <div className="flex h-full items-center justify-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
          Thumbnail 16:10
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-gold/30 px-2 py-0.5 text-gold">
            {article.category}
          </span>
          <time dateTime={article.date} className="text-muted-foreground">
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
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
          {article.excerpt}
        </p>
        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground/80">
          <Clock className="size-3.5" aria-hidden="true" />
          {article.readingTime} menit baca
        </p>
      </div>
    </article>
  );
}

export function NewsList() {
  const [activeTab, setActiveTab] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Changing the filter must return to page 1, so the visitor never lands on a
  // page that no longer exists. Done in the handlers (not an effect) to avoid a
  // cascading re-render.
  function selectTab(tab: string) {
    setActiveTab(tab);
    setPage(1);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return newsArchive.filter((article) => {
      const matchesTab = activeTab === ALL || article.category === activeTab;
      const matchesQuery =
        needle.length === 0 ||
        article.title.toLowerCase().includes(needle) ||
        article.excerpt.toLowerCase().includes(needle);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function goToPage(next: number) {
    setPage(next);
    // Scroll back to the top of the list for a calm reading transition.
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      {/* Category tabs with a sliding gold indicator. */}
      <div
        role="tablist"
        aria-label="Kategori berita"
        className="flex flex-wrap gap-1.5 border-b pb-3"
      >
        {tabs.map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              ref={(node) => {
                tabRefs.current[tab] = node;
              }}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => selectTab(tab)}
              className={cn(
                "relative rounded-md px-3.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected
                  ? "text-gold"
                  : "text-muted-foreground hover:text-sand",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="news-tab-indicator"
                  className="absolute inset-0 rounded-md border border-gold/40 bg-gold/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-xs">
          <span className="sr-only">Cari berita</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Cari berita…"
            className="h-10 w-full rounded-md border bg-card pr-3 pl-9 text-sm text-sand placeholder:text-muted-foreground/70 focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </label>
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {filtered.length} berita ditemukan
        </p>
      </div>

      <div ref={listRef} className="scroll-mt-24">
        {visible.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed p-10 text-center">
            <p className="text-sm font-medium text-sand">
              Tidak ada berita yang cocok.
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Coba kata kunci lain atau pilih kategori {ALL.toLowerCase()}.
            </p>
            <button
              type="button"
              onClick={() => {
                selectTab(ALL);
                updateQuery("");
              }}
              className="mt-4 rounded-md border border-gold/40 px-3.5 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold/10"
            >
              Atur ulang filter
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.ul
              key={`${activeTab}-${currentPage}-${query}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((article) => (
                <li key={article.slug}>
                  <NewsCard article={article} />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        )}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Navigasi halaman berita"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs text-muted-foreground transition-colors enabled:hover:border-gold/50 enabled:hover:text-gold disabled:opacity-40"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Sebelumnya
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (number) => (
              <button
                key={number}
                type="button"
                onClick={() => goToPage(number)}
                aria-current={number === currentPage ? "page" : undefined}
                className={cn(
                  "size-9 rounded-md border text-xs transition-colors",
                  number === currentPage
                    ? "border-gold/50 bg-gold/10 font-semibold text-gold"
                    : "text-muted-foreground hover:border-gold/40 hover:text-gold",
                )}
              >
                {number}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs text-muted-foreground transition-colors enabled:hover:border-gold/50 enabled:hover:text-gold disabled:opacity-40"
          >
            Berikutnya
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
