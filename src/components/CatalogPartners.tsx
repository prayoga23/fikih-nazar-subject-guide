import { ExternalLink } from "lucide-react";
import { CATALOG_LOGOS, JOURNAL_LOGOS } from "@/data/partnerLogos";

export function CatalogPartnersSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
      {/* Katalog Pilihan */}
      <div className="paper-card rounded-2xl p-6 sm:p-8">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
            Katalog Pilihan
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-semibold text-navy-900 sm:text-3xl">
            Katalog Induk &amp; Manuskrip
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-muted">
            Tautan cepat menuju katalog nasional, katalog global, dan katalog
            induk manuskrip Islam untuk melacak keberadaan buku maupun naskah
            kuno fikih nazar.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {CATALOG_LOGOS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-between rounded-xl border border-parchment-dark bg-parchment/35 p-5 text-center transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-white hover:shadow-md"
            >
              <div className="flex h-24 w-full items-center justify-center rounded-lg bg-white p-3 ring-1 ring-parchment-dark/80">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="max-h-18 w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="mt-4">
                <p className="font-display inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-400/60 underline-offset-4 group-hover:text-gold-600">
                  <span>{item.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" />
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Basis Data Jurnal & Penerbit Akademik */}
      <div className="paper-card mt-6 rounded-2xl p-6 sm:p-8">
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
