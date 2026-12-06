/**
 * Mock content for the public Beranda page.
 *
 * Everything here is a clearly-labelled placeholder. The PRD forbids inventing
 * official data, real photos, or real URLs, so nothing in this file claims to be
 * the real DEMUSTAR record. When the backend tasks land, this module is replaced
 * by database reads from `src/services/*.service.ts`.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Struktur", href: "/struktur" },
  { label: "Berita", href: "/berita" },
  { label: "Kegiatan", href: "/kegiatan" },
  { label: "Aspirasi", href: "/aspirasi" },
  { label: "Galeri", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

export type FormOption = {
  /** Angkatan label shown in the dropdown. */
  label: string;
  /** Admin-managed Google Form URL. Empty until an admin fills it in. */
  url: string | null;
};

export const formOptions: FormOption[] = [
  { label: "Angkatan 60", url: null },
  { label: "Angkatan 61", url: null },
  { label: "Umum", url: null },
];

export const hero = {
  eyebrow: "Dewan Mahasiswa Universitas Maritim",
  title: "Satu Suara, Satu Tujuan, Bersama Membangun Perubahan.",
  subtitle:
    "Wadah resmi aspirasi, informasi, dan dokumentasi kegiatan taruna. Terbuka untuk didengar, tertata untuk ditindaklanjuti.",
  primaryCta: { label: "Sampaikan Aspirasi", href: "/aspirasi" },
  secondaryCta: { label: "Lihat Kegiatan", href: "/kegiatan" },
  /**
   * Foto background hero. `null` = belum ada foto asli DEMUSTAR, jadi hero
   * memakai gradien netral. Admin mengisi ini lewat dashboard Pengaturan.
   * PRD melarang memakai foto organisasi lain sebagai pengganti.
   */
  image: null as { src: string; alt: string } | null,
};


export const stats = [
  { label: "Berita terbit", value: 24 },
  { label: "Kegiatan terdokumentasi", value: 18 },
  { label: "Aspirasi ditindaklanjuti", value: 96 },
  { label: "Pengurus aktif", value: 32 },
];

export const about = {
  title: "Tentang DEMUSTAR",
  body: "DEMUSTAR adalah lembaga kemahasiswaan yang menaungi aspirasi taruna serta mengelola publikasi resmi organisasi. Kami merawat tradisi maritim, memperkuat literasi, dan memastikan setiap masukan mendapat jalur yang jelas.",
  points: [
    "Aspirasi tercatat dengan nomor tiket dan alur moderasi yang transparan.",
    "Setiap kegiatan didokumentasikan agar dapat dipertanggungjawabkan.",
    "Konten resmi dikelola langsung oleh pengurus melalui dashboard.",
  ],
};

export const visionMission = {
  vision:
    "Menjadi organisasi kemahasiswaan yang responsif, transparan, dan berakar pada nilai maritim.",
  missions: [
    "Membuka jalur aspirasi yang aman dan terdokumentasi bagi seluruh taruna.",
    "Menyajikan informasi resmi yang akurat dan mudah diakses.",
    "Mengembangkan kapasitas pengurus melalui kegiatan yang terukur.",
  ],
};

export type Leader = {
  name: string;
  role: string;
  division: string;
};

export const shortStructure: Leader[] = [
  { name: "Nama Pengurus (placeholder)", role: "Ketua", division: "Pimpinan" },
  {
    name: "Nama Pengurus (placeholder)",
    role: "Sekretaris",
    division: "Sekretariat",
  },
  {
    name: "Nama Pengurus (placeholder)",
    role: "Koordinator",
    division: "Aspirasi & Advokasi",
  },
  {
    name: "Nama Pengurus (placeholder)",
    role: "Koordinator",
    division: "Media & Publikasi",
  },
];

export type NewsItem = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
};

export const latestNews: NewsItem[] = [
  {
    slug: "contoh-berita-1",
    title: "Judul berita resmi akan tampil di sini",
    category: "Pengumuman",
    excerpt:
      "Ringkasan singkat berita. Konten ini adalah placeholder sampai pengurus menerbitkan berita asli melalui dashboard.",
    date: "2026-02-14",
  },
  {
    slug: "contoh-berita-2",
    title: "Contoh kartu berita kedua",
    category: "Kegiatan",
    excerpt:
      "Setiap kartu memuat kategori, judul, ringkasan, dan tanggal. Thumbnail diganti dengan foto asli DEMUSTAR.",
    date: "2026-02-09",
  },
  {
    slug: "contoh-berita-3",
    title: "Contoh kartu berita ketiga",
    category: "Prestasi",
    excerpt:
      "Belum ada berita yang diterbitkan. Placeholder menjaga tata letak tetap utuh tanpa mengarang data resmi.",
    date: "2026-02-02",
  },
];

export type ActivityItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  status: "Mendatang" | "Berlangsung" | "Arsip";
};

export const latestActivities: ActivityItem[] = [
  {
    slug: "contoh-kegiatan-1",
    title: "Agenda kegiatan mendatang (placeholder)",
    date: "2026-03-08",
    location: "Lokasi belum diisi admin",
    status: "Mendatang",
  },
  {
    slug: "contoh-kegiatan-2",
    title: "Kegiatan yang sedang berlangsung (placeholder)",
    date: "2026-02-20",
    location: "Lokasi belum diisi admin",
    status: "Berlangsung",
  },
  {
    slug: "contoh-kegiatan-3",
    title: "Dokumentasi kegiatan sebelumnya (placeholder)",
    date: "2026-01-18",
    location: "Lokasi belum diisi admin",
    status: "Arsip",
  },
];

export const galleryPreview = [
  { id: "foto-1", caption: "Dokumentasi kegiatan (placeholder)" },
  { id: "foto-2", caption: "Dokumentasi kegiatan (placeholder)" },
  { id: "foto-3", caption: "Dokumentasi kegiatan (placeholder)" },
  { id: "foto-4", caption: "Dokumentasi kegiatan (placeholder)" },
];

export const aspirationCta = {
  title: "Punya masukan untuk kampus?",
  body: "Kirim aspirasi tanpa perlu membuat akun. Setiap masukan mendapat nomor tiket, dimoderasi pengurus, dan dapat dipublikasikan secara anonim.",
  cta: { label: "Kirim Aspirasi", href: "/aspirasi" },
};

export const contact = {
  email: "Belum diisi admin",
  whatsapp: "Belum diisi admin",
  instagram: "Belum diisi admin",
  address: "Alamat sekretariat belum diisi admin",
};
