import Link from "next/link";
import { Mail, BookOpen, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/siteConfig";
import { JOURNAL_LOGOS } from "@/data/partnerLogos";

export function Footer() {
  const quote = SITE_CONFIG.quranQuotes[0];

  return (
    <footer className="mt-20 border-t border-gold-400/30 bg-navy-950 text-slate-200">
      <div className="islamic-pattern mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/50 bg-navy-900 text-gold-400">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Fikih Nazar dalam Islam
                </p>
                <p className="text-xs tracking-wider text-gold-200/80 uppercase">
                  Peta Sumber Rujukan · Layanan Rujukan Islam
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-gold-400/25 bg-navy-900/70 p-5">
              <p className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                {quote.surah}
              </p>
              <p
                dir="rtl"
                className="font-arabic mt-3 text-right text-2xl leading-loose text-white"
              >
                {quote.arabic}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 italic">
                “{quote.translation}”
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="font-display text-sm font-semibold tracking-wider text-gold-200 uppercase">
              Navigasi Cepat
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-gold-200"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold tracking-wider text-gold-200 uppercase">
              Kontak Penyusun
            </h3>
            <p className="mt-4 text-sm font-medium text-white">
              {SITE_CONFIG.authorName}
            </p>
            <p className="mt-1 text-sm text-slate-300">{SITE_CONFIG.authorRole}</p>

            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold-400/40 bg-navy-900 px-3.5 py-2 text-sm text-gold-200 transition-colors hover:border-gold-400 hover:bg-gold-500/15"
            >
              <Mail className="h-4 w-4" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>

            <Link
              href="/kontak"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-300 hover:text-gold-200"
            >
              Kirim pertanyaan lewat formulir pustakawan
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Partner & Journal Logos (matching reference site) */}
        <div className="mt-10 border-t border-white/12 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {JOURNAL_LOGOS.map((logo) => (
              <a
                key={logo.id}
                href={logo.url}
                target="_blank"
                rel="noopener noreferrer"
                title={logo.name}
                className="flex h-14 w-28 items-center justify-center rounded-lg bg-white p-2 shadow-sm transition-transform hover:-translate-y-0.5 sm:h-15 sm:w-32"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-10 w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-white text-navy-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs font-semibold tracking-wider sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.copyrightName}
          </span>
          <span className="font-normal tracking-normal text-slate-600">
            Subject Guide Fikih Nazar dalam Islam · Disusun untuk Mata Kuliah Layanan Rujukan Islam
          </span>
        </div>
      </div>
    </footer>
  );
}
