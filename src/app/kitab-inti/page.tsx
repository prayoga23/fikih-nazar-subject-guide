import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { KitabIntiClient } from "@/components/KitabIntiClient";

export const metadata: Metadata = {
  title: "Kitab Inti & Bagan Matan-Syarah-Hasyiyah",
  description:
    "19 kitab inti fikih nazar lintas empat mazhab, hadis ahkam, dan tafsir ahkam beserta bagan hubungan matan, syarah, hasyiyah, dan tautan PDF.",
};

export default function KitabIntiPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 2 · Kitab Inti"
        breadcrumb="Kitab Inti"
        title="Kitab Inti Fikih Nazar & Bagan Silsilah"
        arabicTitle="أمهات الكتب في النذر"
        description="Himpunan 19 kitab primer dan sekunder dari mazhab Syafi'i, Hanafi, Maliki, Hanbali, fikih perbandingan, hadis ahkam, serta tafsir ahkam. Dilengkapi bagan hubungan matan–syarah–hasyiyah dan tautan unduh PDF."
      />
      <KitabIntiClient />
    </div>
  );
}
