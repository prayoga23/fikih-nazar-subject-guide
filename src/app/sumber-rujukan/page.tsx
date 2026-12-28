import type { Metadata } from "next";
import { BookMarked, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SUMBER_RUJUKAN } from "@/data/sumberRujukan";

export const metadata: Metadata = {
  title: "Sumber Rujukan & Kamus Biografi",
  description:
    "6 kamus biografi, bibliografi turats, ensiklopedia fikih, dan leksikon bahasa Arab untuk meneliti fikih nazar beserta cara memakainya.",
};

export default function SumberRujukanPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 3 · Sumber Rujukan"
        breadcrumb="Sumber Rujukan"
        title="Kamus Biografi, Bibliografi & Karya Rujukan"
        arabicTitle="المراجع والتراجم"
        description="Enam karya rujukan induk—meliputi kamus biografi ulama, bibliografi silsilah kitab, ensiklopedia fikih lintas mazhab, dan kamus bahasa Arab—lengkap dengan langkah praktis memakainya dalam riset fikih nazar."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-xl border border-gold-200 bg-gold-100/45 p-5 text-sm text-navy-900">
          <strong className="font-semibold">Mengapa sumber rujukan penting?</strong>{" "}
          Sebelum mengutip kitab fikih nazar, peneliti perlu memverifikasi identitas
          pengarang dan tahun wafatnya melalui kamus biografi, memastikan rantai
          matan–syarah lewat bibliografi turats, serta menguji arti akar kata{" "}
          <span dir="rtl" className="font-arabic text-base font-bold">
            نذر
          </span>{" "}
          dan{" "}
          <span dir="rtl" className="font-arabic text-base font-bold">
            كفارة
          </span>{" "}
          dalam kamus induk bahasa Arab.
        </div>

        <div className="space-y-6">
          {SUMBER_RUJUKAN.map((ref, idx) => (
            <article
              key={ref.id}
              className="paper-card overflow-hidden rounded-2xl transition-shadow hover:shadow-md"
            >
              <div className="grid lg:grid-cols-12">
                <div className="border-b border-parchment-dark bg-navy-50/55 p-6 lg:col-span-5 lg:border-r lg:border-b-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-navy-900 text-xs font-bold text-gold-200">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-gold-300 bg-gold-100 px-2.5 py-0.5 text-[11px] font-semibold text-gold-600">
                      {ref.category}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    className="font-arabic mt-4 text-right text-2xl text-navy-900"
                  >
                    {ref.titleArabic}
                  </p>
                  <h2 className="font-display mt-1 text-xl font-semibold text-navy-900">
                    {ref.titleLatin}
                  </h2>

                  <dl className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    <div>
                      <dt className="font-semibold text-navy-900">Penyusun</dt>
                      <dd>{ref.author}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy-900">Edisi Acuan</dt>
                      <dd>{ref.edition}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy-900">Kegunaan Utama</dt>
                      <dd>{ref.purpose}</dd>
                    </div>
                  </dl>

                  <a
                    href={ref.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-300" />
                    {ref.pdfLabel}
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>
                </div>

                <div className="flex flex-col justify-between p-6 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-600 uppercase">
                      <BookMarked className="h-4 w-4" />
                      Cara Memakai untuk Tema Fikih Nazar
                    </div>
                    <ol className="mt-4 space-y-2.5">
                      {ref.howToUse.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-100 text-[11px] font-bold text-navy-900">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      Contoh Entri yang Ditemukan
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-emerald-950/90">
                      {ref.exampleEntry}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
