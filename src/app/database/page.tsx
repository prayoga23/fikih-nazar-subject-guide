import type { Metadata } from "next";
import { ExternalLink, SearchCheck, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DATABASE_DIGITAL } from "@/data/databaseDigital";
import { CatalogPartnersSection } from "@/components/CatalogPartners";

export const metadata: Metadata = {
  title: "Database & Perpustakaan Digital",
  description:
    "6 database dan perpustakaan digital Islam (Maktabah Syamilah, Archive.org, Khastara, Sunnah.com, Waqfeya, Turath.io) beserta contoh pencarian fikih nazar.",
};

export default function DatabasePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 4 · Database Digital"
        breadcrumb="Database"
        title="Database & Perpustakaan Digital"
        arabicTitle="المكتبات الرقمية"
        description="Enam basis data dan perpustakaan digital terpercaya untuk menelusuri teks Arab, PDF edisi tahqiq, hadis hukum, hingga manuskrip fikih Nusantara—lengkap dengan contoh pencarian langsung."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6">
          {DATABASE_DIGITAL.map((db, idx) => (
            <article
              key={db.id}
              id={`db-${db.id}`}
              className="paper-card overflow-hidden rounded-2xl transition-shadow hover:shadow-md"
            >
              <div className="border-b border-parchment-dark bg-navy-900 px-6 py-5 text-white sm:flex sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold-400/40 bg-white p-1.5 shadow-sm">
                    <img
                      src={db.iconSrc}
                      alt={db.logoAlt}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-gold-300">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-xl font-semibold text-white">
                        {db.name}
                      </h2>
                      {db.arabicName && (
                        <span
                          dir="rtl"
                          className="font-arabic text-lg text-gold-200"
                        >
                          ({db.arabicName})
                        </span>
                      )}
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                      {db.accessType} · {db.url.replace("https://", "")}
                    </p>
                  </div>
                </div>

                <a
                  href={db.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-400 sm:mt-0"
                >
                  Kunjungi Database
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-slate-700">
                    {db.description}
                  </p>
                  <p className="mt-3 rounded-lg border border-parchment-dark bg-parchment/70 p-3.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    <strong className="font-semibold text-navy-900">
                      Relevansi untuk Fikih Nazar:
                    </strong>{" "}
                    {db.whyRelevant}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {db.contentTypes.map((type) => (
                      <span
                        key={type}
                        className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-semibold text-navy-800"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-gold-200 bg-gold-100/35 p-5 lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-600 uppercase">
                    <SearchCheck className="h-4 w-4" />
                    Contoh Pencarian Nyata
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-navy-900">
                      Kata kunci:
                    </span>
                    <code
                      dir="auto"
                      className="rounded border border-gold-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-navy-900"
                    >
                      {db.searchExample.query}
                    </code>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    <strong className="text-navy-900">Filter:</strong>{" "}
                    {db.searchExample.filterUsed}
                  </p>

                  <ol className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    {db.searchExample.steps.map((step, i) => (
                      <li key={step} className="flex gap-2">
                        <span className="font-semibold text-navy-900">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-4 rounded-lg border border-emerald-200 bg-white/90 p-3 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    <strong className="font-semibold text-emerald-900">
                      Contoh hasil ditemukan:
                    </strong>{" "}
                    {db.searchExample.sampleResult}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="-mt-12">
        <CatalogPartnersSection showDatabaseGrid={false} />
      </div>
    </div>
  );
}
