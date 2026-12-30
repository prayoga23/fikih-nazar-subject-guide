import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CATALOG_LOGOS, JOURNAL_LOGOS } from "@/data/partnerLogos";

interface CatalogPartnersSectionProps {
  showDatabaseGrid?: boolean;
}

export function CatalogPartnersSection({
  showDatabaseGrid = true,
}: CatalogPartnersSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
      {/* Katalog & Database Pilihan (disinkronkan dengan Menu Database) */}
      {showDatabaseGrid && (
        <div className="paper-card rounded-2xl p-6 sm:p-8">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
              Katalog &amp; Database Pilihan
            </span>
            <h2 className="font-display mt-1.5 text-2xl font-semibold text-navy-900 sm:text-3xl">
              Sumber Katalog &amp; Database Digital
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-muted">
              Tautan cepat menuju enam sumber katalog, teks kitab klasik, PDF
              terverifikasi, hadis, dan manuskrip Nusantara yang menjadi rujukan
              utama pada menu Database website ini.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATALOG_LOGOS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-between rounded-xl border border-parchment-dark bg-parchment/35 p-5 text-center transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-white hover:shadow-md"
              >
                <div
                  className="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg p-3 ring-1 ring-parchment-dark/80"
                  style={{ backgroundColor: item.bg ?? "#ffffff" }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`max-h-18 w-auto max-w-full object-contain ${
                      item.id === "shamela" ? "max-h-20 scale-105" : ""
                    } ${item.id === "sunnah-com" ? "px-2" : ""}`}
                    loading="lazy"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-400/60 underline-offset-4 group-hover:text-gold-600">
                    <span>{item.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </p>
                  {item.arabicName && (
                    <p
                      dir="rtl"
                      className="font-arabic mt-0.5 text-sm text-gold-600"
                    >
                      {item.arabicName}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/database"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
            >
              Lihat panduan &amp; contoh pencarian di menu Database
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Basis Data Jurnal & Penerbit Akademik */}
      <div
        className={`paper-card rounded-2xl p-6 sm:p-8 ${
          showDatabaseGrid ? "mt-6" : ""
        }`}
      >
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
            Indeks &amp; Jurnal Akademik
          </span>
          <h3 className="font-display mt-1 text-xl font-semibold text-navy-900 sm:text-2xl">
            Tautan Portal Jurnal &amp; Penerbit Terkemuka
          </h3>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {JOURNAL_LOGOS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`${item.name} — ${item.subtitle}`}
              className="group flex flex-col items-center justify-center rounded-xl border border-parchment-dark bg-white p-4 text-center transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md"
            >
              <div className="flex h-16 w-full items-center justify-center">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="max-h-14 w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 group-hover:text-gold-600">
                {item.name}
                <ExternalLink className="h-3 w-3 opacity-60" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
