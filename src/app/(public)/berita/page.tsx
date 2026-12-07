import type { Metadata } from "next";
import { NewsList } from "@/components/site/news-list";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Kumpulan berita dan pengumuman resmi DEMUSTAR Politeknik Bumi AKPELNI.",
};

export default function BeritaPage() {
  return (
    <>
      {/* Page header */}
      <section className="border-b bg-card/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Publikasi
            </p>
            <h1 className="text-balance mt-3 text-3xl font-semibold tracking-[-0.03em] text-sand sm:text-4xl lg:text-5xl">
              Berita &amp; pengumuman
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Informasi resmi seputar kegiatan, prestasi, dan agenda organisasi.
              Seluruh berita dikelola pengurus melalui dashboard.
            </p>
            <p className="mt-4 text-xs text-muted-foreground/80">
              Semua artikel di bawah masih data contoh sampai admin menerbitkan
              berita asli.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Daftar berita" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <NewsList />
      </section>
    </>
  );
}
