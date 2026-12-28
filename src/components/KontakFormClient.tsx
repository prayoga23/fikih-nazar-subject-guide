"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function KontakFormClient() {
  const [nama, setNama] = useState("");
  const [surel, setSurel] = useState("");
  const [topik, setTopik] = useState("Pencarian Kitab Inti / PDF");
  const [pesan, setPesan] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !surel.trim() || !pesan.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[Subject Guide Fikih Nazar] ${topik} - ${nama}`
  )}&body=${encodeURIComponent(
    `Nama: ${nama}\nSurel: ${surel}\nTopik: ${topik}\n\nPertanyaan:\n${pesan}`
  )}`;

  return (
    <div className="paper-card overflow-hidden rounded-2xl">
      <div className="border-b border-navy-800 bg-navy-900 px-6 py-5 text-white">
        <p className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
          Kontak Langsung
        </p>
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-white underline decoration-gold-400/70 underline-offset-4 hover:text-gold-200"
        >
          <Mail className="h-4 w-4 text-gold-300" />
          {SITE_CONFIG.contactEmail}
        </a>
        <p className="mt-1 text-xs text-slate-300">
          Kirim pertanyaan seputar penelusuran kitab fikih nazar, tautan PDF, atau
          saran perbaikan subject guide ini.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <h3 className="font-display mt-4 text-xl font-semibold text-navy-900">
            Terima kasih atas tanggapan Anda, {nama}.
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Ringkasan pertanyaan Anda sudah siap. Untuk mengirimnya langsung ke
            kotak masuk <strong>{SITE_CONFIG.contactEmail}</strong>, tekan tombol
            buka aplikasi email di bawah ini.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <Mail className="h-4 w-4 text-gold-300" />
              Buka &amp; Kirim via Email
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setNama("");
                setSurel("");
                setPesan("");
              }}
              className="rounded-lg border border-parchment-dark bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-parchment"
            >
              Tulis Pesan Baru
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
          <div>
            <label
              htmlFor="nama"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Nama <span className="font-normal text-slate-500">(wajib)</span>
            </label>
            <input
              id="nama"
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Ahmad Fauzi"
              className="w-full rounded-lg border border-parchment-dark bg-parchment/40 px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="surel"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Surel <span className="font-normal text-slate-500">(wajib)</span>
            </label>
            <input
              id="surel"
              type="email"
              required
              value={surel}
              onChange={(e) => setSurel(e.target.value)}
              placeholder="nama@domain.ac.id"
              className="w-full rounded-lg border border-parchment-dark bg-parchment/40 px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="topik"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Keperluan Pertanyaan
            </label>
            <select
              id="topik"
              value={topik}
              onChange={(e) => setTopik(e.target.value)}
              className="w-full rounded-lg border border-parchment-dark bg-parchment/40 px-4 py-2.5 text-sm text-ink focus:border-navy-800 focus:bg-white focus:outline-none"
            >
              <option>Pencarian Kitab Inti / PDF</option>
              <option>Akses Database Digital</option>
              <option>Informasi Koleksi Khusus &amp; Manuskrip</option>
              <option>Bantuan Sitasi &amp; Katalog</option>
              <option>Masukan / Koreksi Subject Guide</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="pesan"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Pesan <span className="font-normal text-slate-500">(wajib)</span>
            </label>
            <textarea
              id="pesan"
              required
              rows={5}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Tuliskan kitab, topik nazar, atau kendala penelusuran yang Anda hadapi..."
              className="w-full rounded-lg border border-parchment-dark bg-parchment/40 px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Send className="h-4 w-4 text-gold-300" />
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
