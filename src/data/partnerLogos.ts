export interface PartnerLogo {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  src: string;
  alt: string;
}

export const CATALOG_LOGOS: PartnerLogo[] = [
  {
    id: "opac-perpusnas",
    name: "OPAC Perpustakaan Nasional",
    subtitle: "Katalog Daring Perpusnas RI",
    url: "https://opac.perpusnas.go.id/",
    src: "/images/logos/opac-perpusnas.png",
    alt: "Logo OPAC Perpustakaan Nasional RI",
  },
  {
    id: "worldcat",
    name: "WorldCat",
    subtitle: "Katalog Gabungan Perpustakaan Dunia",
    url: "https://search.worldcat.org/",
    src: "/images/logos/worldcat.png",
    alt: "Logo OCLC WorldCat",
  },
  {
    id: "fihrist",
    name: "Union Catalog of Islamic Manuscripts",
    subtitle: "Katalog Induk Manuskrip Islam (Fihrist)",
    url: "https://www.fihrist.org.uk/",
    src: "/images/logos/union-catalog-islamic-manuscripts.png",
    alt: "Logo Fihrist Union Catalog of Islamic Manuscripts",
  },
];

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
