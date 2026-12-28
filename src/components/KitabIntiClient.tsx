"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileText,
  GitBranch,
  Search,
  Sparkles,
} from "lucide-react";
import {
  KITAB_INTI,
  RELATION_CHAINS,
  type KitabLevel,
  type MazhabCategory,
} from "@/data/kitabInti";

const MAZHAB_FILTERS: ("Semua" | MazhabCategory)[] = [
  "Semua",
  "Syafi'i",
  "Hanafi",
  "Maliki",
  "Hanbali",
  "Perbandingan",
  "Hadis",
  "Tafsir",
];

const LEVEL_FILTERS: ("Semua" | KitabLevel)[] = [
  "Semua",
  "Matan",
  "Syarah",
  "Hasyiyah",
  "Ensiklopedia / Perbandingan",
  "Hadis Ahkam",
  "Tafsir Ahkam",
];

function levelStyle(level: KitabLevel) {
  switch (level) {
    case "Matan":
      return "bg-navy-900 text-gold-200 border-navy-900";
    case "Syarah":
      return "bg-blue-50 text-navy-800 border-blue-200";
    case "Hasyiyah":
      return "bg-gold-100 text-gold-600 border-gold-300";
    case "Ensiklopedia / Perbandingan":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "Hadis Ahkam":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Tafsir Ahkam":
      return "bg-purple-50 text-purple-800 border-purple-200";
  }
}

export function KitabIntiClient() {
  const [activeChainId, setActiveChainId] = useState(RELATION_CHAINS[0].id);
  const [mazhabFilter, setMazhabFilter] = useState<"Semua" | MazhabCategory>("Semua");
  const [levelFilter, setLevelFilter] = useState<"Semua" | KitabLevel>("Semua");
  const [query, setQuery] = useState("");

  const activeChain = useMemo(
    () =>
      RELATION_CHAINS.find((c) => c.id === activeChainId) ?? RELATION_CHAINS[0],
    [activeChainId]
  );

  const filteredKitab = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KITAB_INTI.filter((item) => {
      if (mazhabFilter !== "Semua" && item.mazhab !== mazhabFilter) return false;
      if (levelFilter !== "Semua" && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.titleLatin.toLowerCase().includes(q) ||
        item.titleArabic.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        (item.commentator ?? "").toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.topicsCovered.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [mazhabFilter, levelFilter, query]);

  const jumpToKitab = (kitabId?: string) => {
    if (!kitabId) return;
    setMazhabFilter("Semua");
    setLevelFilter("Semua");
    setQuery("");
    setTimeout(() => {
      const el = document.getElementById(`kitab-${kitabId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-gold-500");
        setTimeout(() => el.classList.remove("ring-2", "ring-gold-500"), 2200);
      }
    }, 60);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Interactive Diagram: Matan -> Syarah -> Hasyiyah */}
      <section className="paper-card overflow-hidden rounded-2xl">
        <div className="border-b border-parchment-dark bg-navy-50/70 px-6 py-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                <GitBranch className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
                  Bagan Hubungan Matan, Syarah, dan Hasyiyah
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Pilih jalur mazhab untuk melihat bagaimana kitab ringkas (matan)
                  dikembangkan menjadi penjelasan (syarah) dan catatan pinggir
                  kritis (hasyiyah).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-navy-800">
              <span className="rounded border border-navy-900 bg-navy-900 px-2 py-0.5 text-gold-200">
                Matan
              </span>
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-navy-800">
                Syarah
              </span>
              <span className="rounded border border-gold-300 bg-gold-100 px-2 py-0.5 text-gold-600">
                Hasyiyah
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Pilih rantai mazhab">
            {RELATION_CHAINS.map((chain) => (
              <button
                key={chain.id}
                type="button"
                role="tab"
                aria-selected={activeChain.id === chain.id}
                onClick={() => setActiveChainId(chain.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeChain.id === chain.id
                    ? "bg-navy-900 text-gold-200 shadow-sm"
                    : "border border-parchment-dark bg-white text-slate-700 hover:border-gold-400 hover:text-navy-900"
                }`}
              >
                {chain.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="mb-6 rounded-xl border border-gold-200 bg-gold-100/45 px-4 py-3 text-sm text-navy-900">
            <strong className="font-semibold">{activeChain.mazhab}:</strong>{" "}
            {activeChain.summary}
          </p>

          {/* Main Chain Flow */}
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
            {activeChain.nodes.map((node, index) => (
              <div
                key={node.title}
                className="flex flex-1 flex-col items-stretch gap-3 lg:flex-row lg:items-center"
              >
                <div
                  className={`flex flex-1 flex-col justify-between rounded-xl border-2 p-5 transition-all ${
                    index === 0
                      ? "border-navy-900 bg-navy-900 text-white"
                      : index === 1
                      ? "border-navy-200 bg-navy-50 text-navy-950"
                      : "border-gold-400 bg-gold-100/50 text-navy-950"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          index === 0
                            ? "bg-gold-500 text-navy-950"
                            : index === 1
                            ? "bg-navy-900 text-white"
                            : "bg-gold-600 text-white"
                        }`}
                      >
                        {node.tier}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          index === 0 ? "text-gold-200" : "text-slate-600"
                        }`}
                      >
                        {node.year}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      className={`font-arabic mt-3 text-right text-xl ${
                        index === 0 ? "text-gold-200" : "text-navy-900"
                      }`}
                    >
                      {node.arabic}
                    </p>
                    <h3 className="font-display mt-1 text-base font-semibold">
                      {node.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        index === 0 ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      {node.author}
                    </p>
                    <p
                      className={`mt-2.5 text-xs leading-relaxed ${
                        index === 0 ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {node.note}
                    </p>
                  </div>

                  {node.kitabId && (
                    <button
                      type="button"
                      onClick={() => jumpToKitab(node.kitabId)}
                      className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline ${
                        index === 0 ? "text-gold-300" : "text-navy-900"
                      }`}
                    >
                      Lihat rincian & PDF kitab →
                    </button>
                  )}
                </div>

                {index < activeChain.nodes.length - 1 && (
                  <div className="flex shrink-0 items-center justify-center text-gold-600">
                    <ArrowDown className="h-5 w-5 lg:hidden" />
                    <ArrowRight className="hidden h-6 w-6 lg:block" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Parallel / Branch Node */}
          {activeChain.branches && activeChain.branches.length > 0 && (
            <div className="mt-5 border-t border-dashed border-gold-300 pt-5">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-600 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Jalur Syarah / Karya Paralel Terkait
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {activeChain.branches.map((br) => (
                  <div
                    key={br.title}
                    className="flex flex-col justify-between rounded-xl border border-gold-300 bg-white p-4 sm:flex-row sm:items-center sm:gap-5"
                  >
                    <div>
                      <span className="inline-flex rounded bg-navy-100 px-2 py-0.5 text-[11px] font-semibold text-navy-900">
                        {br.tier} · {br.year}
                      </span>
                      <h4 className="font-display mt-2 text-base font-semibold text-navy-900">
                        {br.title}
                      </h4>
                      <p className="text-xs text-slate-600">{br.author}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {br.note}
                      </p>
                    </div>
                    <div className="mt-3 shrink-0 sm:mt-0 sm:text-right">
                      <p
                        dir="rtl"
                        className="font-arabic text-lg text-navy-900"
                      >
                        {br.arabic}
                      </p>
                      {br.kitabId && (
                        <button
                          type="button"
                          onClick={() => jumpToKitab(br.kitabId)}
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
                        >
                          Buka kartu →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Search & Filters */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
              Katalog Lengkap
            </span>
            <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900 sm:text-3xl">
              Daftar {KITAB_INTI.length} Kitab Inti Fikih Nazar
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Setiap kartu memuat judul Latin &amp; Arab, pengarang, pensyarah,
              edisi yang diperiksa, uraian singkat 50–100 kata, dan tautan PDF
              dari Internet Archive.
            </p>
          </div>
          <div className="text-sm font-medium text-navy-900">
            Menampilkan <span className="font-semibold">{filteredKitab.length}</span> dari{" "}
            {KITAB_INTI.length} kitab
          </div>
        </div>

        <div className="paper-card mt-6 rounded-xl p-4 sm:p-5">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul (Latin/Arab), pengarang, atau topik (mis. kafarat)..."
                className="w-full rounded-lg border border-parchment-dark bg-parchment/50 py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-4">
              <select
                value={mazhabFilter}
                onChange={(e) =>
                  setMazhabFilter(e.target.value as "Semua" | MazhabCategory)
                }
                aria-label="Filter mazhab atau bidang"
                className="w-full rounded-lg border border-parchment-dark bg-parchment/50 px-3 py-2.5 text-sm text-ink focus:border-navy-800 focus:bg-white focus:outline-none"
              >
                {MAZHAB_FILTERS.map((m) => (
                  <option key={m} value={m}>
                    {m === "Semua" ? "Semua Mazhab / Bidang" : `Bidang: ${m}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={levelFilter}
                onChange={(e) =>
                  setLevelFilter(e.target.value as "Semua" | KitabLevel)
                }
                aria-label="Filter jenis kitab"
                className="w-full rounded-lg border border-parchment-dark bg-parchment/50 px-3 py-2.5 text-sm text-ink focus:border-navy-800 focus:bg-white focus:outline-none"
              >
                {LEVEL_FILTERS.map((l) => (
                  <option key={l} value={l}>
                    {l === "Semua" ? "Semua Jenis (Matan/Syarah/Hasyiyah)" : l}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Kitab Cards */}
        {filteredKitab.length === 0 ? (
          <div className="paper-card mt-8 rounded-xl p-10 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm font-medium text-navy-900">
              Tidak ada kitab yang cocok dengan filter saat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setMazhabFilter("Semua");
                setLevelFilter("Semua");
                setQuery("");
              }}
              className="mt-3 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Atur ulang filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredKitab.map((kitab, idx) => (
              <article
                key={kitab.id}
                id={`kitab-${kitab.id}`}
                className="paper-card flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-gold-400/80 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-parchment text-xs font-bold text-navy-900">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${levelStyle(
                          kitab.level
                        )}`}
                      >
                        {kitab.level}
                      </span>
                      <span className="rounded-full bg-parchment px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {kitab.mazhab}
                      </span>
                    </div>
                  </div>

                  <p
                    dir="rtl"
                    className="font-arabic mt-4 text-right text-2xl leading-relaxed text-navy-900"
                  >
                    {kitab.titleArabic}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-navy-900">
                    {kitab.titleLatin}
                  </h3>

                  <dl className="mt-4 space-y-1.5 rounded-xl bg-parchment/70 p-4 text-xs sm:text-[13px]">
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-2">
                      <dt className="font-semibold text-navy-900 sm:col-span-4">
                        Pengarang
                      </dt>
                      <dd className="text-slate-700 sm:col-span-8">
                        {kitab.author}{" "}
                        <span className="text-slate-500">({kitab.authorDeath})</span>
                      </dd>
                    </div>
                    {kitab.commentator && (
                      <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-2">
                        <dt className="font-semibold text-navy-900 sm:col-span-4">
                          Pensyarah / Hasyiyah
                        </dt>
                        <dd className="text-slate-700 sm:col-span-8">
                          {kitab.commentator}
                        </dd>
                      </div>
                    )}
                    {kitab.baseMatn && (
                      <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-2">
                        <dt className="font-semibold text-navy-900 sm:col-span-4">
                          Teks Induk
                        </dt>
                        <dd className="text-slate-700 sm:col-span-8">
                          {kitab.baseMatn}
                        </dd>
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-2">
                      <dt className="font-semibold text-navy-900 sm:col-span-4">
                        Edisi yang Dilihat
                      </dt>
                      <dd className="text-slate-700 sm:col-span-8">
                        {kitab.editionSeen}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-2">
                      <dt className="font-semibold text-navy-900 sm:col-span-4">
                        Lokasi Bab Nazar
                      </dt>
                      <dd className="font-medium text-gold-600 sm:col-span-8">
                        {kitab.chapterLocation}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    {kitab.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {kitab.topicsCovered.map((topic) => (
                      <span
                        key={topic}
                        className="rounded border border-navy-100 bg-navy-50 px-2 py-0.5 text-[11px] font-medium text-navy-800"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-parchment-dark pt-4">
                  <a
                    href={kitab.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-300" />
                    {kitab.pdfLabel}
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>
                  {kitab.shamelaUrl && (
                    <a
                      href={kitab.shamelaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gold-400 bg-gold-100/60 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:bg-gold-200/70"
                    >
                      Baca Teks (Shamela)
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
