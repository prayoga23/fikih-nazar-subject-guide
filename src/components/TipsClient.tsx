"use client";

import { useState } from "react";
import { AlertTriangle, Check, Copy, Search, Sparkles } from "lucide-react";
import {
  CATALOG_ERRORS,
  SEARCH_STRATEGIES,
  SPELLING_VARIANTS,
} from "@/data/tipsMenelusur";

const QUICK_QUERIES = [
  {
    label: "Nazar & Kafarat (OPAC Indonesia)",
    platform: "OPAC / Google Scholar",
    query: '("fikih nazar" OR "nadzar") AND ("kafarat" OR "kaffarah")',
  },
  {
    label: "Bab Sumpah & Nazar (Shamela)",
    platform: "Maktabah Syamilah",
    query: '"الأيمان والنذور" "كفارة النذر"',
  },
  {
    label: "PDF Fath al-Qarib (Archive.org)",
    platform: "Internet Archive",
    query: "فتح القريب المجيب دار المنهاج pdf",
  },
  {
    label: "Hasyiyah al-Baijuri (Semua Ejaan)",
    platform: "OPAC / WorldCat",
    query: '("al-Baijuri" OR "al-Bajuri" OR "al-Bayjuri") AND "Fath al-Qarib"',
  },
];

export function TipsClient() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Search Strategies */}
      <section>
        <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
          Strategi Penelusuran
        </span>
        <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900 sm:text-3xl">
          Empat Langkah Efektif Mencari Kitab Fikih Nazar
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {SEARCH_STRATEGIES.map((s) => (
            <div key={s.title} className="paper-card rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-navy-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {s.detail}
              </p>
              <div className="mt-4 rounded-lg border border-gold-200 bg-gold-100/45 px-3.5 py-2 text-xs font-medium text-navy-900">
                <span className="text-gold-600 font-semibold">Contoh: </span>
                <code dir="auto" className="font-mono">
                  {s.example}
                </code>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Query Copy Helper */}
      <section className="paper-card mt-10 overflow-hidden rounded-2xl border-gold-300/80">
        <div className="border-b border-parchment-dark bg-navy-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2 text-sm font-semibold text-gold-200">
            <Sparkles className="h-4 w-4" />
            Rumus Pencarian Siap Salin
          </div>
          <p className="mt-0.5 text-xs text-slate-300">
            Klik tombol salin untuk langsung mencoba contoh pencarian ini di OPAC,
            Archive.org, atau Maktabah Syamilah.
          </p>
        </div>
        <div className="grid gap-4 p-6 md:grid-cols-2">
          {QUICK_QUERIES.map((q, idx) => (
            <div
              key={q.label}
              className="flex flex-col justify-between rounded-xl border border-parchment-dark bg-parchment/55 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-navy-900">
                    {q.label}
                  </span>
                  <span className="rounded bg-navy-100 px-2 py-0.5 text-[10px] font-semibold text-navy-800">
                    {q.platform}
                  </span>
                </div>
                <code
                  dir="auto"
                  className="mt-2.5 block rounded-lg border border-parchment-dark bg-white px-3 py-2 font-mono text-xs text-navy-900"
                >
                  {q.query}
                </code>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(q.query, idx)}
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
              >
                {copiedIdx === idx ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-gold-300" />
                    Salin Query
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Spelling Variants Table */}
      <section className="mt-14">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-600 uppercase">
          <Search className="h-4 w-4" />
          Transliterasi &amp; Variasi Nama
        </div>
        <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900 sm:text-3xl">
          Variasi Ejaan Judul, Istilah, dan Nama Pengarang
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Satu istilah Arab sering ditulis berbeda pada katalog perpustakaan
          Indonesia, Timur Tengah, dan Eropa. Gunakan variasi berikut bila
          pencarian pertama tidak membuahkan hasil.
        </p>

        <div className="paper-card mt-6 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-parchment-dark bg-navy-50 text-xs font-semibold tracking-wider text-navy-900 uppercase">
              <tr>
                <th className="px-5 py-4">Konsep / Tokoh</th>
                <th className="px-5 py-4 text-right">Aksara Arab</th>
                <th className="px-5 py-4">Transliterasi Akademik</th>
                <th className="px-5 py-4">Variasi Populer / Lokal</th>
                <th className="px-5 py-4">Saran Pencarian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-dark">
              {SPELLING_VARIANTS.map((v) => (
                <tr key={v.concept} className="align-top hover:bg-parchment/40">
                  <td className="px-5 py-4 font-semibold text-navy-900">
                    {v.concept}
                  </td>
                  <td
                    dir="rtl"
                    className="font-arabic px-5 py-4 text-right text-lg text-navy-900"
                  >
                    {v.arabic}
                  </td>
                  <td className="px-5 py-4 text-slate-700 italic">
                    {v.academicTranslit}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {v.indonesianVariants.map((item) => (
                        <span
                          key={item}
                          className="rounded bg-gold-100/70 px-2 py-0.5 text-xs font-medium text-navy-900"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-slate-600">
                    {v.searchTip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7 Catalog Errors */}
      <section className="mt-14">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-700 uppercase">
          <AlertTriangle className="h-4 w-4" />
          Evaluasi Katalog (Minimal 5 · Disajikan {CATALOG_ERRORS.length})
        </div>
        <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900 sm:text-3xl">
          Tujuh Contoh Kesalahan Katalog yang Ditemukan &amp; Koreksinya
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Kesalahan pencatatan bibliografi kerap terjadi pada repositori digital
          dan katalog lama, terutama untuk kitab bersyarah. Kenali polanya agar
          sitasi tetap akurat.
        </p>

        <div className="mt-6 grid gap-5">
          {CATALOG_ERRORS.map((err) => (
            <article
              key={err.id}
              className="paper-card overflow-hidden rounded-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-parchment-dark bg-parchment/70 px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-navy-900 text-xs font-bold text-gold-200">
                    {err.id}
                  </span>
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {err.category}
                  </h3>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 border border-parchment-dark">
                  Lokasi: {err.foundAt}
                </span>
              </div>

              <div className="grid gap-4 p-5 md:grid-cols-2">
                <div className="rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-xs sm:text-[13px]">
                  <span className="block text-[11px] font-semibold tracking-wider text-red-700 uppercase">
                    Catatan Keliru
                  </span>
                  <p className="mt-1 font-medium text-red-950">
                    {err.wrongEntry}
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs sm:text-[13px]">
                  <span className="block text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                    Bentuk yang Benar
                  </span>
                  <p className="mt-1 font-medium text-emerald-950">
                    {err.correctEntry}
                  </p>
                </div>
              </div>

              <div className="border-t border-parchment-dark px-5 py-3 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                <strong className="text-navy-900">Dampak &amp; Solusi:</strong>{" "}
                {err.explanation}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
