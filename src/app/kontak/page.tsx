import type { Metadata } from "next";
import { Clock, Info, Library, Mail, MapPin, User } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { KontakFormClient } from "@/components/KontakFormClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Kontak Pustakawan",
  description:
    "Hubungi penyusun subject guide Putri Malva atau layanan rujukan perpustakaan melalui surel dan formulir pertanyaan.",
};

export default function KontakPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 7 · Kontak & Layanan"
        breadcrumb="Kontak"
        title="Kontak Pustakawan & Penyusun Guide"
        arabicTitle="تواصل معنا"
        description="Gunakan halaman ini untuk mengajukan pertanyaan penelusuran kitab fikih nazar, melaporkan tautan PDF yang bermasalah, atau terhubung dengan layanan rujukan perpustakaan."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Info Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="paper-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-600 uppercase">
                    Penyusun Subject Guide
                  </span>
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    {SITE_CONFIG.authorName}
                  </h2>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                {SITE_CONFIG.authorRole}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="mt-4 flex items-center gap-2 rounded-lg border border-gold-300 bg-gold-100/50 px-4 py-2.5 text-sm font-medium text-navy-900 hover:bg-gold-100"
              >
                <Mail className="h-4 w-4 text-gold-600" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>

            <div className="paper-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
                  <Library className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-gold-600 uppercase">
                    Layanan Rujukan Perpustakaan
                  </span>
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    Informasi Layanan Referensi
                  </h2>
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-navy-900">
                      Meja Layanan Referensi &amp; Koleksi Islam
                    </p>
                    <p className="text-xs text-slate-600">
                      [Isi nama perpustakaan kampus Anda / Perpustakaan Nasional RI]
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-navy-900">Jam Layanan</p>
                    <p className="text-xs text-slate-600">
                      Senin – Jumat, 08.00 – 16.00 WIB (sesuaikan setelah konfirmasi)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-navy-900">
                      Surel Resmi Layanan Koleksi Perpusnas
                    </p>
                    <p className="text-xs text-slate-600">
                      layanan_koleksi@mail.perpusnas.go.id
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-gold-200 bg-gold-100/45 p-3.5 text-xs leading-relaxed text-navy-900">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <p>{SITE_CONFIG.libraryNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <KontakFormClient />
          </div>
        </div>
      </div>
    </div>
  );
}
