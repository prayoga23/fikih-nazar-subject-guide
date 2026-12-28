import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Database,
  FileSearch,
  Library,
  Mail,
  ScrollText,
  Users,
} from "lucide-react";
import { SEVEN_TOPICS, SITE_CONFIG } from "@/data/siteConfig";
import { KITAB_INTI } from "@/data/kitabInti";
import { SUMBER_RUJUKAN } from "@/data/sumberRujukan";
import { DATABASE_DIGITAL } from "@/data/databaseDigital";
import { CATALOG_ERRORS } from "@/data/tipsMenelusur";

const GUIDE_SECTIONS = [
  {
    href: "/kitab-inti",
    title: "Kitab Inti & Bagan Silsilah",
    desc: "19 kitab klasik dan kontemporer (4 mazhab, hadis, dan tafsir) beserta bagan hubungan matan, syarah, dan hasyiyah serta tautan PDF.",
    icon: BookOpen,
    badge: `${KITAB_INTI.length} Kitab · Ada PDF`,
  },
  {
    href: "/sumber-rujukan",
    title: "Sumber Rujukan",
    desc: "6 kamus biografi, bibliografi turats, ensiklopedia fikih, dan leksikon bahasa Arab lengkap dengan panduan cara memakainya.",
    icon: Library,
    badge: `${SUMBER_RUJUKAN.length} Karya Rujukan`,
  },
  {
    href: "/database",
    title: "Database & Perpustakaan Digital",
    desc: "6 portal digital (Syamilah, Archive.org, Khastara, Sunnah.com, Waqfeya, Turath.io) disertai contoh pencarian nyata.",
    icon: Database,
    badge: `${DATABASE_DIGITAL.length} Database`,
  },
  {
    href: "/koleksi-khusus",
    title: "Koleksi Khusus & Manuskrip",
    desc: "Gambaran koleksi naskah kuno fikih Nusantara di Perpustakaan Nasional RI (Khastara), cara akses, dan ruang dokumentasi foto kunjungan.",
    icon: ScrollText,
    badge: "Manuskrip & Foto",
  },
  {
    href: "/tips-menelusur",
    title: "Tips Menelusur & Katalog",
    desc: "Strategi pencarian efektif, tabel variasi ejaan judul/pengarang, dan 7 contoh kesalahan katalog beserta koreksinya.",
    icon: FileSearch,
    badge: `${CATALOG_ERRORS.length} Koreksi Katalog`,
  },
  {
    href: "/kontak",
    title: "Kontak Pustakawan",
    desc: "Informasi layanan referensi perpustakaan, surel penyusun (Putri Malva), serta formulir pertanyaan langsung.",
    icon: Mail,
    badge: "Tanya Pustakawan",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="islamic-pattern relative overflow-hidden border-b border-gold-400/30 bg-navy-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-22">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/45 bg-gold-500/15 px-3 py-1 font-semibold tracking-wider text-gold-200 uppercase">
                <Compass className="h-3.5 w-3.5" />
                Subject Guide · {SITE_CONFIG.courseName}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 py-1 text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-gold-300" />
                Diperbarui {SITE_CONFIG.lastUpdated}
              </span>
            </div>

            <h1 className="font-display mt-6 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              Fikih Nazar dalam Islam
            </h1>
            <p className="font-display mt-2 text-lg leading-snug text-gold-200 sm:text-xl">
              Peta Sumber Rujukan tentang Pengertian, Dasar Hukum, Macam-Macam,
              Syarat, Hukum, Tata Cara Memenuhi, dan Kafarat Nazar
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/90">
              {SITE_CONFIG.subtitle} Disusun oleh{" "}
              <strong className="font-semibold text-white">
                {SITE_CONFIG.authorName}
              </strong>{" "}
              untuk memudahkan pemustaka menelusuri kitab primer lintas mazhab,
              rantai matan–syarah–hasyiyah, karya rujukan, hingga manuskrip
              digital secara terstruktur.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/kitab-inti"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
              >
                Jelajahi 19 Kitab Inti
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/database"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Lihat Database & Cara Cari
              </Link>
            </div>
          </div>

          {/* Right Panel: Highlighted Quranic Verse & Metadata Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gold-400/35 bg-navy-950/80 p-6 shadow-xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                  Landasan Al-Qur&apos;an
                </span>
                <span className="text-xs text-slate-300">
                  {SITE_CONFIG.quranQuotes[1].surah}
                </span>
              </div>
              <p
                dir="rtl"
                className="font-arabic mt-5 text-right text-2xl leading-[2.1] text-white sm:text-[1.75rem]"
              >
                {SITE_CONFIG.quranQuotes[1].arabic}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 italic">
                “{SITE_CONFIG.quranQuotes[1].translation}”
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div className="rounded-xl bg-white/6 p-3.5">
                  <div className="font-display text-2xl font-semibold text-gold-200">
                    {KITAB_INTI.length}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">
                    Kitab Inti & PDF
                  </div>
                </div>
                <div className="rounded-xl bg-white/6 p-3.5">
                  <div className="font-display text-2xl font-semibold text-gold-200">
                    {SUMBER_RUJUKAN.length}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">
                    Kamus & Rujukan
                  </div>
                </div>
                <div className="rounded-xl bg-white/6 p-3.5">
                  <div className="font-display text-2xl font-semibold text-gold-200">
                    {DATABASE_DIGITAL.length}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">
                    Database Digital
                  </div>
                </div>
                <div className="rounded-xl bg-white/6 p-3.5">
                  <div className="font-display text-2xl font-semibold text-gold-200">
                    {CATALOG_ERRORS.length}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">
                    Contoh Koreksi Katalog
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-navy-900 via-gold-400 to-navy-900 opacity-85" />
      </section>

      {/* About / Scope / Target Audience */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="paper-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
              Tentang Panduan Ini
            </span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-navy-900">
              Ruang Lingkup Bidang Kajian
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Panduan rujukan tematik (<em>subject guide</em>) ini memetakan
              literatur Islam terpercaya yang mengkaji{" "}
              <strong>fikih nazar</strong>—mulai dari makna kebahasaan, dalil
              Al-Qur&apos;an dan hadis, pembagian jenis nazar, rukun dan syarat
              sahnya, hukum mengawali serta menunaikannya, tata cara pelaksanaan,
              hingga ketentuan kafarat saat nazar gagal ditunaikan atau menyangkut
              perkara maksiat.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Koleksi yang dipilih mewakili tradisi empat mazhab besar
              (Syafi&apos;i, Hanafi, Maliki, Hanbali), fikih perbandingan, hadis
              ahkam, dan tafsir ayat ahkam. Setiap kitab inti dilengkapi data
              pengarang, pensyarah, edisi cetak yang diperiksa, lokasi bab, dan
              tautan PDF dari arsip digital resmi agar dapat langsung diakses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-gold-200 bg-gold-100/50 px-4 py-3 text-xs text-navy-900">
              <div>
                <span className="font-semibold">Penyusun:</span>{" "}
                {SITE_CONFIG.authorName}
              </div>
              <span className="hidden text-gold-500 sm:inline">•</span>
              <div>
                <span className="font-semibold">Terakhir diperbarui:</span>{" "}
                {SITE_CONFIG.lastUpdated}
              </div>
              <span className="hidden text-gold-500 sm:inline">•</span>
              <div>
                <span className="font-semibold">Mata Kuliah:</span> Layanan
                Rujukan Islam
              </div>
            </div>
          </div>

          <div className="paper-card rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-100 text-navy-900">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-[11px] font-semibold tracking-wider text-gold-600 uppercase">
                  Sasaran Pengguna
                </span>
                <h2 className="font-display text-lg font-semibold text-navy-900">
                  Untuk Siapa Guide Ini Dibuat?
                </h2>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.audience.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 Subtopics Map */}
      <section className="border-y border-parchment-dark bg-white/75 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
                Peta Topik
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-semibold text-navy-900 sm:text-3xl">
                Tujuh Pokok Bahasan Fikih Nazar
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-muted">
                Gunakan peta tematik ini untuk langsung mengetahui kata kunci Arab
                dan kitab utama yang paling relevan dengan fokus pencarian Anda.
              </p>
            </div>
            <Link
              href="/kitab-inti"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
            >
              Buka katalog kitab inti
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SEVEN_TOPICS.map((topic, idx) => (
              <div
                key={topic.id}
                className={`paper-card flex flex-col justify-between rounded-xl p-5 transition-shadow hover:shadow-md ${
                  idx === 6 ? "md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-navy-900 text-xs font-semibold text-gold-200">
                      {topic.number}
                    </span>
                    <span
                      dir="rtl"
                      className="font-arabic text-lg text-gold-600"
                    >
                      {topic.arabic}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-lg font-semibold text-navy-900">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {topic.summary}
                  </p>
                </div>

                <div
                  className={`mt-4 border-t border-parchment-dark pt-3 ${
                    idx === 6 ? "lg:mt-0 lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6" : ""
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Kata kunci Arab
                  </p>
                  <p dir="rtl" className="font-arabic mt-1 text-right text-sm text-navy-800">
                    {topic.searchKeywords}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {topic.recommendedBooks.map((book) => (
                      <span
                        key={book}
                        className="rounded bg-navy-50 px-2 py-0.5 text-[11px] font-medium text-navy-800"
                      >
                        {book}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Navigation Directory */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
            Struktur Panduan
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-semibold text-navy-900 sm:text-3xl">
            Jelajahi Isi Subject Guide
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-muted">
            Setiap bagian disusun sebagai halaman tersendiri agar mudah ditelusuri
            baik oleh mahasiswa, dosen, maupun masyarakat umum.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="paper-card group flex flex-col justify-between rounded-xl p-6 transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold text-gold-600">
                      {section.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold text-navy-900 group-hover:text-navy-700">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {section.desc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                  Buka halaman
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quranic Verses Band */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {SITE_CONFIG.quranQuotes.map((q) => (
            <div
              key={q.surah}
              className="rounded-xl border border-gold-200 bg-white p-5"
            >
              <p className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
                {q.surah}
              </p>
              <p
                dir="rtl"
                className="font-arabic mt-3 text-right text-xl leading-[2] text-navy-900"
              >
                {q.arabic}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 italic">
                “{q.translation}”
              </p>
              <p className="mt-3 border-t border-parchment-dark pt-2.5 text-xs font-medium text-navy-800">
                {q.relevance}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
