# Fikih Nazar dalam Islam — Subject Guide (Layanan Rujukan Islam)

Website **Subject Guide** berbasis web untuk mata kuliah **Layanan Rujukan Islam (LRI)** yang disusun untuk **Putri Malva**.

**Judul lengkap:**
> Fikih Nazar dalam Islam: Peta Sumber Rujukan tentang Pengertian, Dasar Hukum, Macam-Macam, Syarat, Hukum, Tata Cara Memenuhi, dan Kafarat Nazar.

## Struktur Halaman

1. **Beranda (`/`)** — Ruang lingkup bidang kajian, sasaran pengguna, peta 7 pokok bahasan fikih nazar, katalog pilihan & portal jurnal (6 sumber menu Database: Maktabah Syamilah, Internet Archive, Khastara Perpusnas RI, Sunnah.com, Al-Maktabah al-Waqfiyyah, Turath.io — serta portal jurnal JSTOR, SINTA, EBSCO, BRILL, Project MUSE), serta ayat Al-Qur'an landasan nazar.
2. **Kitab Inti (`/kitab-inti`)** — Bagan interaktif hubungan **Matan → Syarah → Hasyiyah** lintas mazhab serta katalog **19 kitab inti** (Syafi'i, Hanafi, Maliki, Hanbali, Fikih Perbandingan, Hadis Ahkam, Tafsir Ahkam) lengkap dengan tautan unduh PDF (Archive.org) dan teks digital (Shamela.ws).
3. **Sumber Rujukan (`/sumber-rujukan`)** — **6 karya rujukan** (kamus biografi, bibliografi turats, ensiklopedia fikih, dan leksikon bahasa Arab) beserta langkah cara memakainya.
4. **Database (`/database`)** — **6 database dan perpustakaan digital** lengkap dengan contoh pencarian nyata.
5. **Koleksi Khusus (`/koleksi-khusus`)** — Panduan koleksi naskah kuno fikih (Perpustakaan Nasional RI / Khastara Perpusnas), ruang 3 slot foto dokumentasi kunjungan, dan daftar periksa lampiran tugas.
6. **Tips Menelusur (`/tips-menelusur`)** — Strategi pencarian, rumus query siap salin, tabel variasi ejaan judul/pengarang, dan **7 contoh kesalahan katalog** beserta koreksinya.
7. **Kontak (`/kontak`)** — Kontak penyusun (**Putri Malva**), informasi layanan referensi perpustakaan, dan formulir pertanyaan interaktif.

## Cara Menyesuaikan Sebelum Dikumpulkan

- **Ubah email, nama kontak, atau tanggal pembaruan:** edit satu file di [`src/data/siteConfig.ts`](src/data/siteConfig.ts).
- **Tambahkan foto kunjungan perpustakaan asli:** simpan gambar ke `public/images/` lalu tampilkan pada tiga slot foto di [`src/app/koleksi-khusus/page.tsx`](src/app/koleksi-khusus/page.tsx).
- **Sesuaikan nama/alamat/jam perpustakaan kampus** (setelah meminta izin pustakawan): edit di [`src/app/kontak/page.tsx`](src/app/kontak/page.tsx).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build & Deploy ke Vercel

Proyek ini menggunakan **Next.js (App Router) + TypeScript + Tailwind CSS**, siap langsung di-deploy ke Vercel:

1. Push repositori ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), impor repositori ini.
3. Klik **Deploy** (pengaturan default Next.js otomatis terdeteksi).

```bash
npm run build
```

---

© 2026 PUTRI MALVA
