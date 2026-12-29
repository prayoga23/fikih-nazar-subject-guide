import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TipsClient } from "@/components/TipsClient";

export const metadata: Metadata = {
  title: "Tips Menelusur & Kesalahan Katalog",
  description:
    "Strategi pencarian kitab fikih nazar, variasi ejaan judul dan pengarang, serta 7 contoh kesalahan katalog beserta koreksinya.",
};

export default function TipsMenelusurPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Bagian 6 · Tips Menelusur"
        breadcrumb="Tips Menelusur"
        title="Tips Menelusur & Evaluasi Katalog"
        arabicTitle="إرشادات البحث"
        description="Panduan praktis menyusun kata kunci Arab maupun Latin, menghadapi perbedaan transliterasi, serta mengenali tujuh pola kesalahan katalog yang sering muncul saat mencari kitab fikih nazar."
      />
      <TipsClient />
    </div>
  );
}
