import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  arabicTitle?: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  eyebrow,
  title,
  arabicTitle,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="islamic-pattern relative border-b border-gold-400/25 bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav
          className="mb-5 flex items-center gap-1.5 text-xs text-slate-300"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-gold-200">
            Beranda
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-medium text-gold-200">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-gold-200 uppercase">
              {eyebrow}
            </span>
            <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/95">
              {description}
            </p>
          </div>
          {arabicTitle && (
            <p
              dir="rtl"
              className="font-arabic shrink-0 text-right text-3xl text-gold-200/90 sm:text-4xl"
            >
              {arabicTitle}
            </p>
          )}
        </div>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-navy-900 via-gold-400 to-navy-900 opacity-80" />
    </section>
  );
}
