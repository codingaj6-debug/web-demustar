/**
 * Konten halaman beranda gaya "Flowmead" untuk DEMUSTAR.
 * Semua teks placeholder yang tidak boleh dikarang ditandai jelas.
 */

export const nav = [
  { label: "Profil", href: "/struktur" },
  { label: "Berita", href: "/berita" },
  { label: "Kegiatan", href: "/kegiatan" },
  { label: "Galeri", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

export const heroCopy = {
  badge: "TERVERIFIKASI & TERDOKUMENTASI",
  titleLines: ["Satu suara,", "satu tujuan."],
  subtitle:
    "Setiap aspirasi taruna tercatat, dimoderasi, dan ditindaklanjuti. Setiap kegiatan terdokumentasi dan dapat dipertanggungjawabkan.",
  primary: { label: "Sampaikan Aspirasi", href: "/aspirasi" },
  secondary: { label: "Jelajahi Kegiatan", href: "/kegiatan" },
};

/** Logo "mitra" fiktif — sesuai PRD tidak memakai merek nyata. */
export const partners = [
  "Angkatan 60",
  "Angkatan 61",
  "Divisi Akademik",
  "Divisi Advokasi",
  "Media Kampus",
  "Alumni",
];

export type WorkflowStep = {
  id: string;
  kicker: string;
  label: string;
  tone: "lilac" | "pill" | "plain";
};

export const workflowSteps: WorkflowStep[] = [
  { id: "trigger", kicker: "Masuk", label: "Aspirasi taruna diterima", tone: "lilac" },
  { id: "notify", kicker: "", label: "Teruskan ke pengurus", tone: "pill" },
  { id: "validate", kicker: "Verifikasi", label: "Validasi isi aspirasi", tone: "plain" },
];

export type UseCase = {
  id: string;
  tag: string;
  title: string;
  body: string;
  scene: "orbit" | "steps" | "chart";
};

export const useCases: UseCase[] = [
  {
    id: "aspirasi",
    tag: "01",
    title: "Aspirasi Taruna",
    body: "Setiap masukan tercatat dengan nomor tiket, dimoderasi pengurus, dan dapat dipublikasikan secara anonim tanpa membocorkan identitas.",
    scene: "orbit",
  },
  {
    id: "kegiatan",
    tag: "02",
    title: "Kegiatan & Agenda",
    body: "Agenda mendatang, kegiatan berlangsung, dan arsip dokumentasi tersusun rapi dan dapat ditelusuri kapan saja.",
    scene: "steps",
  },
  {
    id: "publikasi",
    tag: "03",
    title: "Berita & Publikasi",
    body: "Berita resmi, pengumuman, dan prestasi taruna terbit dari satu dashboard dengan kategori dan pencarian.",
    scene: "chart",
  },
];

export const sectionCopy = {
  tag: "KEUNGGULAN",
  titleLines: ["Dibangun untuk", "setiap kebutuhan."],
  body: "DEMUSTAR menyatukan aspirasi, publikasi, dan dokumentasi dalam satu tempat yang jelas dan dapat diaudit.",
};
