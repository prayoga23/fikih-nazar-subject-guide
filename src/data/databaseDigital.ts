export interface DatabaseItem {
  id: string;
  name: string;
  arabicName?: string;
  url: string;
  shortSubtitle: string;
  logoSrc: string;
  logoAlt: string;
  logoBg?: string;
  iconSrc: string;
  accessType: "Gratis / Open Access" | "Gratis (Registrasi Opsional)";
  contentTypes: string[];
  description: string;
  whyRelevant: string;
  searchExample: {
    query: string;
    filterUsed: string;
    steps: string[];
    sampleResult: string;
  };
}

export const DATABASE_DIGITAL: DatabaseItem[] = [
  {
    id: "shamela",
    name: "Maktabah Syamilah",
    arabicName: "المكتبة الشاملة",
    url: "https://shamela.ws",
    shortSubtitle: "Teks Arab Digital & Kitab 4 Mazhab",
    logoSrc: "/images/logos/shamela-og.png",
    logoAlt: "Logo Maktabah Syamilah (المكتبة الشاملة)",
    logoBg: "#f6f0e6",
    iconSrc: "/images/logos/shamela-icon.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["Teks Arab Digital", "Kitab Fikih 4 Mazhab", "Tafsir & Hadis", "Syarah & Hasyiyah"],
    description:
      "Perpustakaan digital teks Arab terbesar yang menghimpun ribuan kitab turats Islam lengkap dengan penomoran halaman yang sesuai edisi cetak (muwafiq li al-mathbu').",
    whyRelevant:
      "Memungkinkan pencarian kata tepat di dalam ratusan kitab fikih sekaligus—sangat cepat untuk membandingkan bab al-nadhr dan kaffarah antar mazhab.",
    searchExample: {
      query: "كفارة نذر المعصية",
      filterUsed: "Kategori: الفقه الشافعي · الفقه الحنبلي · الفقه العام",
      steps: [
        "Buka shamela.ws lalu pilih ikon pencarian (البحث).",
        "Masukkan frasa \"كفارة نذر المعصية\" dengan tanda kutip atau pilih opsi pencarian exact phrase.",
        "Batasi cakupan pada kategori kitab fikih mazhab agar hasil tafsir/sastra tidak terlalu ramai.",
        "Buka salah satu hasil (misalnya al-Majmu' atau al-Mughni) lalu salin metadata jilid dan halaman sesuai cetakan.",
      ],
      sampleResult:
        "Ditemukan pembahasan langsung pada Mughni al-Muhtaj (book/1825), Fath al-Qarib (book/1814), dan Bidayat al-Mujtahid (book/1402) mengenai apakah nazar maksiat mewajibkan kafarat sumpah.",
    },
  },
  {
    id: "archive-org",
    name: "Internet Archive",
    arabicName: "أرشيف الإنترنت",
    url: "https://archive.org",
    shortSubtitle: "PDF Scan Cetakan Asli & Manuskrip",
    logoSrc: "/images/logos/internet-archive.png",
    logoAlt: "Logo Internet Archive",
    logoBg: "#ffffff",
    iconSrc: "/images/logos/internet-archive-icon.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["PDF Scan Cetakan Asli", "Manuskrip", "Buku Akademik", "Koleksi Waqfeya"],
    description:
      "Repositori nirlaba global yang menyimpan jutaan buku cetak hasil pindai (PDF) termasuk hampir seluruh kitab klasik fikih dari penerbit Dar al-Minhaj, Dar Ibn Hazm, Dar 'Alam al-Kutub, dan al-Halabi.",
    whyRelevant:
      "Menjadi tempat terbaik untuk memeriksa langsung halaman judul, nama penerbit, tahun cetak, serta mengunduh PDF kitab utuh sesuai kebutuhan sitasi ilmiah.",
    searchExample: {
      query: "فتح القريب المجيب دار المنهاج pdf",
      filterUsed: "Media Type: Texts · Language: Arabic",
      steps: [
        "Kunjungi archive.org dan ketik judul kitab + penerbit di kolom pencarian.",
        "Filter sebelah kiri: pilih Media Type = Texts dan Language = Arabic.",
        "Buka detail item (misalnya archive.org/details/20191110) lalu cek lembar judul pada pratinjau.",
        "Klik \"PDF\" pada menu Download Options di sisi kanan untuk menyimpan berkas.",
      ],
      sampleResult:
        "Muncul edisi pindai Fath al-Qarib terbitan Dar al-Minhaj, Hasyiyah al-Baijuri, al-Mughni tahqiq al-Turki, dan Bidayat al-Mujtahid lengkap dengan teks yang bisa diunduh.",
    },
  },
  {
    id: "khastara-perpusnas",
    name: "Khastara Perpusnas RI",
    arabicName: "خزانة التراث الأندونيسي",
    url: "https://khastara.perpusnas.go.id",
    shortSubtitle: "Naskah Kuno Nusantara (Perpusnas RI)",
    logoSrc: "/images/logos/opac-perpusnas.png",
    logoAlt: "Logo Perpustakaan Nasional RI — Khastara",
    logoBg: "#ffffff",
    iconSrc: "/images/logos/opac-perpusnas.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["Naskah Kuno Nusantara", "Kitab Langka", "Aksara Arab, Pegon, Jawi"],
    description:
      "Portal resmi Khasanah Pustaka Nusantara milik Perpustakaan Nasional Republik Indonesia yang mendigitalkan naskah kuno dan bahan pustaka langka dari seluruh Indonesia.",
    whyRelevant:
      "Penting untuk melacak jejak penerimaan dan pengajaran kitab fikih (seperti Matn Abi Syuja', Fath al-Qarib, dan teks fikih Melayu-Jawa) dalam tradisi manuskrip Nusantara.",
    searchExample: {
      query: "Fiqh OR Fikih",
      filterUsed: "Jenis Koleksi: Naskah Kuno",
      steps: [
        "Buka khastara.perpusnas.go.id lalu masuk ke menu Koleksi Digital.",
        "Pilih kategori Naskah Kuno untuk menyaring hanya manuskrip asli.",
        "Coba kata kunci \"Fiqh\", \"Fikih\", atau \"Nazar\" secara bergantian karena variasi ejaan katalog lama.",
        "Catat nomor panggil/kode naskah dan daerah asal untuk dicantumkan dalam daftar rujukan koleksi khusus.",
      ],
      sampleResult:
        "Menampilkan daftar digitalisasi naskah keagamaan Nusantara beraksara Arab, Pegon, dan Jawi yang memuat kajian fikih ibadah termasuk bab sumpah dan nazar.",
    },
  },
  {
    id: "sunnah-com",
    name: "Sunnah.com",
    arabicName: "موقع السنة",
    url: "https://sunnah.com",
    shortSubtitle: "Basis Data Hadis Primer & Nomor Baku",
    logoSrc: "/images/logos/sunnah-logo.png",
    logoAlt: "Logo Sunnah.com",
    logoBg: "#2c5e61",
    iconSrc: "/images/logos/sunnah-og.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["Hadis Primer", "Arab & Terjemahan Inggris", "Nomor Referensi Standar"],
    description:
      "Basis data hadis induk yang menyediakan Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, al-Tirmidzi, al-Nasa'i, Ibn Majah, dan Bulugh al-Maram lengkap dengan nomor hadis baku.",
    whyRelevant:
      "Mempermudah verifikasi teks Arab, perawi, nomor hadis, dan status kesahihan dalil-dalil nazar secara cepat dan akurat.",
    searchExample: {
      query: "vows OR النذر",
      filterUsed: "Collection: Sahih al-Bukhari → Book of Oaths and Vows (Kitab al-Ayman wa al-Nudhur)",
      steps: [
        "Buka sunnah.com/bukhari/83 untuk langsung membuka Kitab al-Ayman wa al-Nudhur.",
        "Gunakan fitur Search dengan kata kunci \"vow\" atau \"النذر\" untuk melintasi beberapa kitab hadis.",
        "Catat nomor hadis internasional (USC-MSA / Darussalam) dan bandingkan matan Arabnya.",
        "Gunakan rujukan silang ke Sahih Muslim untuk melengkapi kajian takhrij.",
      ],
      sampleResult:
        "Sahih al-Bukhari 6693 (larangan memulai nazar), 6696 (perintah memenuhi nazar taat dan larangan nazar maksiat), dan 6704 (kisah Abu Isra'il).",
    },
  },
  {
    id: "waqfeya",
    name: "Al-Maktabah al-Waqfiyyah",
    arabicName: "المكتبة الوقفية",
    url: "https://waqfeya.net",
    shortSubtitle: "Katalog PDF Terverifikasi & Tahqiq",
    logoSrc: "/images/logos/waqfeya.png",
    logoAlt: "Logo Al-Maktabah al-Waqfiyyah (المكتبة الوقفية)",
    logoBg: "#ffffff",
    iconSrc: "/images/logos/waqfeya.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["Katalog PDF Terverifikasi", "Metadata Tahqiq Lengkap", "Link Unduh Langsung"],
    description:
      "Katalog perpustakaan PDF kitab Islam terkurasi yang terkenal rapi karena mencantumkan informasi bibliografis lengkap: pentahqiq, penerbit, tahun terbit, jumlah jilid, dan ukuran berkas.",
    whyRelevant:
      "Membantu menghindari salah pilih edisi pindai yang buram atau tidak lengkap di internet sekaligus memastikan ketepatan sitasi daftar pustaka.",
    searchExample: {
      query: "المغني ابن قدامة",
      filterUsed: "Bagian: الفقه الحنبلي / الفقه العام",
      steps: [
        "Buka waqfeya.net dan ketik judul atau pengarang di kolom pencarian Arab.",
        "Pilih entri dengan label edisi tahqiq terpercaya (misal tahqiq al-Turki atau Dar al-Minhaj).",
        "Baca kartu bibliografi (بطاقة الكتاب) untuk mencatat kota terbit, tahun, dan pentahqiq.",
        "Gunakan tautan unduh PDF yang tersimpan pada peladen Archive.org.",
      ],
      sampleResult:
        "Menyediakan kartu bibliografi terperinci untuk al-Mughni (15 jilid, Dar 'Alam al-Kutub), Mughni al-Muhtaj, dan al-Mawsu'ah al-Fiqhiyyah al-Kuwaitiyyah.",
    },
  },
  {
    id: "turath-io",
    name: "Turath.io",
    arabicName: "منصة تراث",
    url: "https://app.turath.io",
    shortSubtitle: "Pembaca Kitab Klasik & Daftar Isi Cepat",
    logoSrc: "/images/logos/turath-icon.png",
    logoAlt: "Logo Turath.io (منصة تراث)",
    logoBg: "#ffffff",
    iconSrc: "/images/logos/turath-icon.png",
    accessType: "Gratis / Open Access",
    contentTypes: ["Pembaca Teks Arab Modern", "Daftar Isi Interaktif", "Pencarian Cepat"],
    description:
      "Antarmuka web modern untuk membaca dan mencari teks ribuan kitab klasik Islam dengan navigasi daftar isi bab yang sangat cepat, nyaman di ponsel maupun laptop.",
    whyRelevant:
      "Alternatif ringan saat Maktabah Syamilah padat atau ketika ingin melompat cepat dari satu kitab ke kitab lain untuk memeriksa definisi al-nadhr secara berdampingan.",
    searchExample: {
      query: "كتاب النذر",
      filterUsed: "Daftar Kitab: الفقه (Syafi'i, Hanafi, Maliki, Hanbali)",
      steps: [
        "Akses app.turath.io melalui peramban tanpa perlu mengunduh aplikasi.",
        "Ketik \"النذر\" pada kotak pencarian global atau cari nama kitab seperti \"منهاج الطالبين\".",
        "Buka panel daftar isi (الفهرس) di sisi kiri lalu pilih bab Kitab al-Nadhr.",
        "Salin teks disertai informasi otomatis jilid dan halaman.",
      ],
      sampleResult:
        "Menampilkan langsung daftar isi dan teks Kitab al-Nadhr pada Minhaj al-Talibin, al-Mughni, dan berbagai syarah fikih dengan tautan halaman yang dapat dibagikan.",
    },
  },
];
