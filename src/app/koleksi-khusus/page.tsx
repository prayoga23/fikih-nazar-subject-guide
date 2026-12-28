import type { Metadata } from "next";
import {
  Camera,
  CheckSquare,
  ExternalLink,
  Info,
  Landmark,
  MapPin,
  ScrollText,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Koleksi Khusus & Manuskrip Fikih",
  description:
    "Gambaran koleksi naskah kuno fikih di Perpustakaan Nasional RI (Khastara), cara mengaksesnya, dan slot dokumentasi foto kunjungan.",
};

const PHOTO_SLOTS = [
  {
    id: 1,
    title: "Tampak Depan Gedung / Pintu Layanan Koleksi",
    caption:
      "Slot foto 1: Masukkan foto saat tiba di gedung perpustakaan atau lobi layanan naskah kuno yang Anda kunjungi.",
    tip: "Pastikan pencahayaan cukup dan tidak mengganggu kenyamanan pemustaka lain.",
  },
  {
    id: 2,
    title: "Ruang Baca Koleksi Khusus / Layar Katalog OPAC",
    caption:
      "Slot foto 2: Dokumentasikan proses menelusuri katalog manuskrip atau tampilan portal Khastara Perpusnas.",
    tip: "Bisa berupa foto layar komputer pencarian dengan kata kunci \"fiqh\" atau \"fikih\".",
  },
  {
    id: 3,
    title: "Contoh Lembar Naskah / Kitab Lama Fikih",
    caption:
      "Slot foto 3: Sertakan tangkapan layar atau foto koleksi lama (sesuai izin petugas/aturan fotografi ruangan).",
    tip: "Catat kode naskah, aksara (Arab/Pegon/Jawi), dan nama petugas layanan yang membantu.",
  },
];

export default function KoleksiKhususPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 5 · Bobot 10%"
        breadcrumb="Koleksi Khusus"
        title="Koleksi Khusus: Naskah Kuno & Kitab Lama Fikih"
        arabicTitle="المخطوطات والكتب النادرة"
        description="Panduan mengenal dan mengakses koleksi manuskrip keagamaan serta kitab fikih klasik di Perpustakaan Nasional RI (melalui kunjungan langsung maupun repositori digital Khastara)."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Institution Profile */}
        <section className="paper-card overflow-hidden rounded-2xl">
          <div className="border-b border-parchment-dark bg-navy-900 px-6 py-6 text-white sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/40 bg-navy-800 text-gold-300">
                  <Landmark className="h-6 w-6" />
                </span>
                <div>
                  <span className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                    Lembaga Koleksi Acuan
                  </span>
                  <h2 className="font-display mt-0.5 text-2xl font-semibold text-white">
                    Perpustakaan Nasional RI — Koleksi Naskah Nusantara &amp; Khastara
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 text-gold-400" />
                    Jl. Medan Merdeka Selatan No. 11, Jakarta Pusat · Portal: khastara.perpusnas.go.id
                  </p>
                </div>
              </div>

              <a
                href="https://khastara.perpusnas.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Buka Khastara Perpusnas
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-navy-900">
                Gambaran Koleksi Fikih Klasik &amp; Manuskrip
              </h3>
              <p>
                Perpustakaan Nasional RI menyimpan ribuan naskah kuno Nusantara
                dan kitab cetak langka, termasuk khazanah keislaman di bidang
                fikih, tauhid, tafsir, hadis, dan tasawuf. Banyak manuskrip fikih
                ditulis dengan aksara Arab, Pegon, atau Jawi yang memuat salinan
                matan, terjemahan antarbaris (<em>makna gandul</em>), maupun
                ringkasan hukum ibadah mazhab Syafi&apos;i—tradisi utama tempat
                kajian sumpah dan nazar dipelajari di Nusantara.
              </p>
              <p>
                Melalui program digitalisasi <strong>Khastara</strong>{" "}
                (Khasanah Pustaka Nusantara), sebagian koleksi tersebut dapat
                dibaca secara daring tanpa harus menyentuh fisik naskah yang
                rapuh. Selain itu, Perpusnas juga menerbitkan hasil alih aksara
                dan alih bahasa untuk membantu mahasiswa yang belum terbiasa
                membaca aksara Pegon atau Jawi.
              </p>

              <div className="rounded-xl border border-gold-200 bg-gold-100/45 p-4 text-xs leading-relaxed text-navy-900 sm:text-[13px]">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <p>
                    <strong>Catatan keaslian tugas:</strong> Apabila Anda
                    mengunjungi perpustakaan lain (misalnya Perpustakaan Fakultas
                    Syariah, Perpustakaan UIN, atau Museum/Perpustakaan Pesantren),
                    sesuaikan nama lembaga, alamat, nomor panggil, dan foto di
                    halaman ini dengan kunjungan Anda sendiri.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-parchment-dark bg-parchment/70 p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-600 uppercase">
                <ScrollText className="h-4 w-4" />
                Cara Mengakses Koleksi
              </div>

              <div className="mt-4 space-y-5 text-sm">
                <div>
                  <h4 className="font-semibold text-navy-900">
                    A. Akses Daring (Khastara Perpusnas)
                  </h4>
                  <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    <li>1. Buka portal <strong>khastara.perpusnas.go.id</strong>.</li>
                    <li>2. Pilih menu <strong>Koleksi Digital → Naskah Kuno</strong>.</li>
                    <li>3. Ketik kata kunci <code>Fiqh</code>, <code>Fikih</code>, atau nama pengarang/daerah asal naskah.</li>
                    <li>4. Filter jenis bahan agar hasil berfokus pada manuskrip digital.</li>
                  </ol>
                </div>

                <div className="border-t border-parchment-dark pt-4">
                  <h4 className="font-semibold text-navy-900">
                    B. Akses Kunjungan Langsung
                  </h4>
                  <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    <li>1. Daftarkan kartu anggota Perpusnas terlebih dahulu (dapat secara daring).</li>
                    <li>2. Pesan nomor panggil naskah melalui layanan koleksi khusus sebelum datang.</li>
                    <li>3. Kunjungi Ruang Baca Koleksi Naskah Kuno dengan mematuhi tata tertib (tanpa pena tinta &amp; tanpa lampu kilat).</li>
                    <li>4. Untuk pertanyaan akses, hubungi email resmi layanan koleksi: <code>layanan_koleksi@mail.perpusnas.go.id</code>.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Documentation Slots */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
                Dokumentasi Kunjungan
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900">
                Ruang Foto Koleksi Khusus
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tambahkan minimal 3 foto asli hasil kunjungan Anda (letakkan di
                folder <code>public/images/</code>) untuk melengkapi penilaian
                komponen Koleksi Khusus (bobot 10%).
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PHOTO_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="paper-card flex flex-col overflow-hidden rounded-xl"
              >
                <div className="flex aspect-[4/3] flex-col items-center justify-center border-b border-dashed border-gold-400/60 bg-navy-50/70 p-6 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300 bg-white text-gold-600 shadow-xs">
                    <Camera className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-semibold tracking-wider text-navy-900 uppercase">
                    Slot Foto Kunjungan #{slot.id}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Siap diganti dengan foto asli Anda
                  </p>
                </div>
                <div className="flex-1 p-5">
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {slot.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {slot.caption}
                  </p>
                  <p className="mt-3 rounded bg-parchment px-2.5 py-2 text-[11px] text-slate-600">
                    <strong>Tips:</strong> {slot.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Checklist Uji Coba & Wawancara (sesuai instruksi rubrik) */}
        <section className="paper-card mt-12 rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
              <CheckSquare className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-navy-900">
                Daftar Periksa Lampiran Tugas (Wawancara &amp; Uji Coba)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Sesuai petunjuk Soal 1 pada lembar penugasan, siapkan dokumen
                pendukung berikut saat mengumpulkan tautan website ini:
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Rekaman dan ringkasan wawancara dengan beberapa calon pengguna serta satu pustakawan mengenai kesulitan mereka mencari rujukan fikih nazar.",
              "Foto asli kunjungan ke perpustakaan/ruang koleksi khusus yang dimasukkan pada tiga slot foto di atas.",
              "Catatan uji coba dari minimal 2 teman/pengguna setelah mencoba menjelajahi website ini (kemudahan navigasi, bagan, tautan PDF).",
              "Uraian perbaikan yang dilakukan berdasarkan masukan uji coba serta tangkapan layar (screenshot) sebelum dan sesudah diperbaiki.",
            ].map((item, i) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-parchment-dark bg-parchment/55 p-4 text-sm leading-relaxed text-slate-700"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-navy-950">
                  {i + 1}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
