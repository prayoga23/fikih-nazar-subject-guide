export interface SpellingVariant {
  concept: string;
  arabic: string;
  academicTranslit: string;
  indonesianVariants: string[];
  searchTip: string;
}

export const SPELLING_VARIANTS: SpellingVariant[] = [
  {
    concept: "Nazar (Istilah Utama)",
    arabic: "النذر / النذور",
    academicTranslit: "al-Nadhr / al-Nudhur",
    indonesianVariants: ["Nazar", "Nadzar", "Nadhar", "Nuzur"],
    searchTip:
      "Di OPAC kampus gunakan \"nazar OR nadzar\". Di database Arab gunakan bentuk tunggal \"النذر\" maupun jamak \"النذور\" karena judul bab kitab fikih sering memakai keduanya.",
  },
  {
    concept: "Kafarat (Tebusan)",
    arabic: "كفارة / كفارات",
    academicTranslit: "Kaffarah / Kaffarat",
    indonesianVariants: ["Kafarat", "Kafarah", "Kaffarah", "Kafarat sumpah"],
    searchTip:
      "Sebagian kitab tidak memisahkan kafarat nazar, melainkan merujuk ke \"كفارة اليمين\" (kafarat al-yamin / kafarat sumpah).",
  },
  {
    concept: "Sumpah & Nazar (Judul Bab)",
    arabic: "الأيمان والنذور",
    academicTranslit: "Al-Ayman wa al-Nudhur",
    indonesianVariants: ["Aiman wa nuzur", "Sumpah dan nazar", "Kitab al-Aiman"],
    searchTip:
      "Banyak kitab klasik (al-Hidayah, Bulugh al-Maram, Fath al-Qarib) menggabungkan nazar ke dalam Kitab al-Ayman.",
  },
  {
    concept: "Abu Syuja' / Matn al-Taqrib",
    arabic: "أبو شجاع / غاية الاختصار",
    academicTranslit: "Abu Shuja' / Matn al-Ghayah wa al-Taqrib",
    indonesianVariants: ["Abi Syuja", "Abu Syuja'", "Matan Taqrib", "Ghayah al-Ikhtisar"],
    searchTip:
      "Cari judul dengan kata kunci \"Taqrib\" atau \"Ghayah\" karena katalog sering menukar nama \"al-Taqrib\" dengan \"Ghayah al-Ikhtisar\".",
  },
  {
    concept: "Ibn Qudamah",
    arabic: "ابن قدامة المقدسي",
    academicTranslit: "Ibn Qudamah al-Maqdisi",
    indonesianVariants: ["Ibnu Qudamah", "Ibn Qudama", "Al-Muwaffaq"],
    searchTip:
      "Pada katalog luar negeri (WorldCat/Archive.org), gunakan \"Ibn Qudamah\" atau \"Ibn Qudāmah\" tanpa huruf 'u' setelah 'Ibn'.",
  },
  {
    concept: "Al-Baijuri / Al-Bajuri",
    arabic: "إبراهيم الباجوري / البيجوري",
    academicTranslit: "Ibrahim al-Bajuri / al-Bayjuri",
    indonesianVariants: ["Al-Baijuri", "Al-Bajuri", "Al-Bayjuri", "Bejuri"],
    searchTip:
      "Di Indonesia populer dieja \"Baijuri\", sedangkan pada banyak cetakan Timur Tengah dan Archive.org dieja \"الباجوري\" (al-Bajuri).",
  },
];

export interface CatalogError {
  id: number;
  category: string;
  foundAt: string;
  wrongEntry: string;
  correctEntry: string;
  explanation: string;
}

export const CATALOG_ERRORS: CatalogError[] = [
  {
    id: 1,
    category: "Tertukarnya Pengarang dan Pensyarah",
    foundAt: "Katalog repositori & blog PDF tidak resmi",
    wrongEntry: "Fath al-Qarib al-Mujib — Pengarang: Abu Syuja'",
    correctEntry: "Matan: Abu Syuja' (w. 593 H) · Pensyarah: Muhammad bin Qasim al-Ghazzi (w. 918 H)",
    explanation:
      "Kesalahan ini sangat sering terjadi pada kitab bersyarah. Akibatnya, pencarian berdasarkan nama pengarang al-Ghazzi gagal menemukan buku tersebut.",
  },
  {
    id: 2,
    category: "Nama Kitab Berbeda dari Judul Populer",
    foundAt: "OPAC & Archive.org",
    wrongEntry: "Hanya terindeks sebagai \"Al-Qawl al-Mukhtar\" tanpa rujukan silang",
    correctEntry: "Fath al-Qarib al-Mujib (judul lain: al-Qawl al-Mukhtar fi Syarh Ghayah al-Ikhtisar)",
    explanation:
      "Satu kitab turats kerap memiliki dua judul resmi. Tanpa menelusuri judul alternatif, peneliti bisa mengira kitab yang dicari belum tersedia.",
  },
  {
    id: 3,
    category: "Kesalahan Transliterasi Nama Nisbah",
    foundAt: "Katalog perpustakaan umum & Archive.org",
    wrongEntry: "Hashiyah al-Bayjuri dicatat hanya \"Al-Bejori\" atau \"Al-Bajori\"",
    correctEntry: "Hasyiyah al-Baijuri / al-Bajuri (Ibrahim bin Muhammad al-Bajuri)",
    explanation:
      "Pengindeksan tidak konsisten antara ejaan Mesir (الباجوري) dan tradisi Indonesia (البيجوري) membuat hasil pencarian terpecah di dua tajuk berbeda.",
  },
  {
    id: 4,
    category: "Tahun Terbit Hijriah Tercatat sebagai Masehi",
    foundAt: "Metadata unggahan mandiri Archive.org",
    wrongEntry: "Tahun terbit tercatat \"1426\" atau \"1430\" pada kolom Masehi",
    correctEntry: "1426 H / 2005 M (harus dicantumkan jelas kode H atau dikonversi ke M)",
    explanation:
      "Kesalahan ini sering menipu mahasiswa ketika mengurutkan edisi terbaru atau menulis bibliografi berformat APA/Chicago.",
  },
  {
    id: 5,
    category: "Penggabungan Judul Matan–Syarah–Hasyiyah tanpa Pemisah",
    foundAt: "OPAC perpustakaan fakultas / koleksi kitab kuning",
    wrongEntry: "Tajuk tunggal: \"Al-Syarh al-Kabir\" padahal berisi Hasyiyah al-Dusuqi",
    correctEntry: "Entri utama: Hasyiyah al-Dusuqi 'ala al-Syarh al-Kabir (beserta Mukhtasar Khalil)",
    explanation:
      "Karena halaman cetak kitab klasik menempatkan matan di atas, syarah di tengah, dan hasyiyah di pinggir, pengkatalog kadang hanya menyalin salah satu judul di sampul.",
  },
  {
    id: 6,
    category: "Kesalahan Penempatan Subjek / Nomor Panggil",
    foundAt: "Katalog rak lokal (DDC 297.x)",
    wrongEntry: "Kitab Fikih Nazar hanya diberi tajuk \"Sumpah\" atau \"Ibadah Umum\"",
    correctEntry: "Fikih Islam — Sumpah dan Nazar (al-Ayman wa al-Nudhur) — DDC 297.14 / 297.4",
    explanation:
      "Karena jarang ada katalog yang menambahkan tajuk subjek spesifik \"Nazar\", penelusur harus memperluas kata kunci ke \"Fikih Ibadah\", \"Ayman\", atau \"Muamalah/Jinayat\" sesuai sistematika kitab.",
  },
  {
    id: 7,
    category: "Salah Nama Pengarang karena Kesamaan Kunyah",
    foundAt: "Daftar pustaka mahasiswa & situs unduh gratis",
    wrongEntry: "Al-Mughni — Pengarang: Ibn al-Qayyim",
    correctEntry: "Al-Mughni — Pengarang: Muwaffaquddin Ibn Qudamah al-Maqdisi (w. 620 H)",
    explanation:
      "Sama-sama bermazhab Hanbali dan kerap disebut bersama, nama Ibn Qudamah sesekali tertukar dengan Ibn al-Qayyim (w. 751 H) pada unggahan non-resmi.",
  },
];

export const SEARCH_STRATEGIES = [
  {
    title: "1. Pakai Kata Kunci Bab, Bukan Hanya Tema Sempit",
    detail:
      "Dalam literatur fikih klasik, pembahasan nazar sering berada di dalam bab gabungan bernama \"Kitab al-Ayman wa al-Nudhur\". Mulailah dari istilah bab tersebut sebelum mempersempit ke \"kafarat nazar\".",
    example: "\"الأيمان والنذور\" OR \"كتاب النذر\"",
  },
  {
    title: "2. Gunakan Operator Boolean & Tanda Kutip",
    detail:
      "Padukan tanda kutip untuk mengunci frasa tetap, serta operator AND/OR di OPAC, Archive.org, maupun Google Scholar untuk menyaring hasil yang tidak relevan.",
    example: "(\"fikih nazar\" OR \"nadhr\") AND (\"kafarat\" OR \"kaffarah\")",
  },
  {
    title: "3. Manfaatkan Akar Kata Arab (Root Search)",
    detail:
      "Saat menelusuri teks Arab klasik, penulis bisa memakai bentuk lampau (نذر), pelaku (ناذر), objek (منذور به), atau jamak (نذور). Gunakan akar kata \"نذر\" atau pencarian parsial di Shamela.",
    example: "نذر · ناذر · منذور به · نذور",
  },
  {
    title: "4. Periksa Halaman Judul & Edisi Tahqiq",
    detail:
      "Selalu buka halaman awal PDF (bukan hanya membaca nama berkas) untuk memverifikasi pengarang asli, pentahqiq, penerbit, tahun Hijriah/Masehi, serta kelengkapan jilid.",
    example: "Utamakan cetakan tahqiq seperti Dar al-Minhaj, Dar 'Alam al-Kutub, Dar Ibn Hazm, atau Mu'assasah al-Risalah",
  },
];
