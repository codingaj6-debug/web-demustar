# Folder `public`

File di sini disajikan apa adanya dari root situs (`/nama-file.jpg`).

## Foto hero

Hero beranda siap memakai foto asli DEMUSTAR, tetapi **foto belum diunggah**.
Sesuai PRD, kita tidak boleh memakai foto organisasi lain sebagai pengganti,
jadi selama belum ada foto hero memakai latar gradien netral.

Cara memasang foto hero:

1. Simpan foto asli DEMUSTAR di folder ini, misalnya `hero-demustar.jpg`.
2. Buka `src/lib/home-content.ts` dan isi `hero.image`:

   ```ts
   image: { src: "/hero-demustar.jpg", alt: "Foto pengurus DEMUSTAR" },
   ```

   (Bagian ini akan dipindahkan ke dashboard Pengaturan pada fase backend,
   sehingga pengurus bisa menggantinya tanpa menyentuh kode.)

Ukuran disarankan: minimal 1920×1080, format JPG/WebP, di bawah 500 KB agar
tetap ringan di HP. Komponen hero otomatis mengompres lewat `next/image`.
