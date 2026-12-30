import { DATABASE_DIGITAL } from "./databaseDigital";

export interface PartnerLogo {
  id: string;
  name: string;
  arabicName?: string;
  subtitle: string;
  url: string;
  src: string;
  alt: string;
  bg?: string;
}

export const CATALOG_LOGOS: PartnerLogo[] = DATABASE_DIGITAL.map((db) => ({
  id: db.id,
  name: db.name,
  arabicName: db.arabicName,
  subtitle: db.shortSubtitle,
  url: db.url,
  src: db.logoSrc,
  alt: db.logoAlt,
  bg: db.logoBg,
}));

export const JOURNAL_LOGOS: PartnerLogo[] = [
  {
    id: "jstor",
    name: "JSTOR",
    subtitle: "Arsip Jurnal Ilmiah",
    url: "https://www.jstor.org/",
    src: "/images/logos/jstor.png",
    alt: "Logo JSTOR",
  },
  {
    id: "sinta",
    name: "SINTA",
    subtitle: "Indeks Jurnal Kemdiktisaintek",
    url: "https://sinta.kemdiktisaintek.go.id/",
    src: "/images/logos/sinta.png",
    alt: "Logo SINTA Science and Technology Index",
  },
  {
    id: "ebsco",
    name: "EBSCO",
    subtitle: "Basis Data Akademik",
    url: "https://www.ebsco.com/",
    src: "/images/logos/ebsco.png",
    alt: "Logo EBSCO",
  },
  {
    id: "brill",
    name: "BRILL",
    subtitle: "Penerbit Kajian Islam & Timur Tengah",
    url: "https://brill.com/",
    src: "/images/logos/brill.png",
    alt: "Logo Brill",
  },
  {
    id: "project-muse",
    name: "Project MUSE",
    subtitle: "Jurnal & Buku Humaniora",
    url: "https://muse.jhu.edu/",
    src: "/images/logos/project-muse.png",
    alt: "Logo Project MUSE",
  },
];
