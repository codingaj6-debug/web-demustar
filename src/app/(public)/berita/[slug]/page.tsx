import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { newsArchive } from "@/lib/home-content";

type Params = { slug: string };

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function findArticle(slug: string) {
  return newsArchive.find((article) => article.slug === slug);
}

export async function generateStaticParams() {
  return newsArchive.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return { title: "Berita tidak ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const related = newsArchive
    .filter(
      (item) => item.slug !== article.slug && item.category === article.category,
    )
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <Reveal>
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Semua berita
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-gold/30 px-2.5 py-1 text-gold">
            {article.category}
          </span>
          <time dateTime={article.date} className="text-muted-foreground">
            {formatDate(article.date)}
          </time>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            {article.readingTime} menit baca
          </span>
        </div>

        <h1 className="text-balance mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] text-sand sm:text-4xl">
          {article.title}
        </h1>

        {/* Hero image placeholder for the article */}
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border bg-gradient-to-br from-navy/60 to-surface">
          <div className="flex h-full items-center justify-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
            Foto berita (belum diunggah)
          </div>
        </div>

        <div className="mt-8 space-y-5 text-base leading-8 text-muted-foreground">
          <p className="text-lg leading-8 text-sand">{article.excerpt}</p>
          <p>
            Isi lengkap artikel ini akan diisi oleh pengurus melalui dashboard
            admin. Selama konten asli belum diterbitkan, halaman ini menampilkan
            teks contoh agar tata letak dan navigasi dapat diuji.
          </p>
          <p>
            Setiap artikel mendukung kategori, tanggal terbit, dan gambar
            thumbnail. Berita terkait ditampilkan di bagian bawah berdasarkan
            kategori yang sama.
          </p>
        </div>

        <p className="mt-8 rounded-lg border border-dashed px-4 py-3 text-xs leading-6 text-muted-foreground">
          Catatan: ini masih data contoh. Tidak ada berita resmi yang dikarang —
          konten asli ditambahkan pengurus lewat dashboard.
        </p>
      </Reveal>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-14 border-t pt-8">
          <Reveal>
            <h2
              id="related-title"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-gold"
            >
              Berita terkait
            </h2>
          </Reveal>
          <ul className="mt-5 space-y-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 0.05}>
                <Link
                  href={`/berita/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-lg border bg-card px-4 py-3 transition-colors hover:border-gold/40"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-sand group-hover:text-gold">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {formatDate(item.date)}
                    </span>
                  </span>
                  <ArrowLeft
                    className="size-4 shrink-0 rotate-180 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-gold"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
