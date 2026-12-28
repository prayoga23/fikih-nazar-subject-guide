export const SITE_CONFIG = {
  shortTitle: "Fikih Nazar",
  fullTitle:
    "Fikih Nazar dalam Islam: Peta Sumber Rujukan tentang Pengertian, Dasar Hukum, Macam-Macam, Syarat, Hukum, Tata Cara Memenuhi, dan Kafarat Nazar",
  subtitle:
    "Subject Guide Layanan Rujukan Islam untuk menelusuri literatur primer, syarah, hasyiyah, ensiklopedia, dan koleksi digital kajian nazar secara sistematis.",
  authorName: "Putri Malva",
  authorRole: "Penyusun Subject Guide · Mata Kuliah Layanan Rujukan Islam",
  copyrightName: "PUTRI MALVA",
  copyrightYear: "2026",
  contactEmail: "putri.malva@gmail.com",
  libraryNote:
    "Ganti alamat surel dan nomor layanan perpustakaan di bawah ini setelah mendapat izin resmi dari pustakawan setempat.",
  lastUpdated: "28 Desember 2026",
  courseName: "Layanan Rujukan Islam (LRI)",
  audience: [
    "Mahasiswa Ilmu Perpustakaan & Informasi serta Fakultas Syariah",
    "Dosen dan peneliti kajian fikih ibadah lintas mazhab",
    "Santri dan pengkaji kitab kuning (turats Islam)",
    "Masyarakat umum yang mencari rujukan terpercaya soal nazar dan kafarat",
  ],
  quranQuotes: [
    {
      surah: "QS. Al-Insan · Ayat 7",
      arabic: "يُوفُونَ بِالنَّذْرِ وَيَخَافُونَ يَوْمًا كَانَ شَرُّهُ مُسْتَطِيرًا",
      translation:
        "Mereka memenuhi nazar dan takut akan suatu hari yang azabnya merata di mana-mana.",
      relevance: "Dasar pujian syariat bagi orang yang menunaikan nazar kebaikan.",
    },
    {
      surah: "QS. Al-Hajj · Ayat 29",
      arabic: "ثُمَّ لْيَقْضُوا تَفَثَهُمْ وَلْيُوفُوا نُذُورَهُمْ وَلْيَطَّوَّفُوا بِالْبَيْتِ الْعَتِيقِ",
      translation:
        "Kemudian, hendaklah mereka menghilangkan kotoran yang ada pada badan mereka, menyempurnakan nazar-nazar mereka, dan melakukan tawaf di sekeliling rumah tua (Baitullah).",
      relevance: "Perintah tegas menyempurnakan nazar yang telah diikrarkan.",
    },
    {
      surah: "QS. Al-Baqarah · Ayat 270",
      arabic: "وَمَا أَنفَقْتُم مِّن نَّفَقَةٍ أَوْ نَذَرْتُم مِّن نَّذْرٍ فَإِنَّ اللَّهَ يَعْلَمُهُ ۗ وَمَا لِلظَّالِمِينَ مِنْ أَنصَارٍ",
      translation:
        "Apa pun infak yang kamu berikan atau nazar yang kamu janjikan, sesungguhnya Allah mengetahuinya. Bagi orang-orang zalim tidak ada seorang penolong pun.",
      relevance: "Penegasan pertanggungjawaban moral dan hukum atas setiap ikrar nazar.",
    },
  ],
};

export const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/kitab-inti", label: "Kitab Inti" },
  { href: "/sumber-rujukan", label: "Sumber Rujukan" },
  { href: "/database", label: "Database" },
  { href: "/koleksi-khusus", label: "Koleksi Khusus" },
  { href: "/tips-menelusur", label: "Tips Menelusur" },
  { href: "/kontak", label: "Kontak" },
];

export const SEVEN_TOPICS = [
  {
    id: "pengertian",
    number: "01",
    title: "Pengertian Nazar",
    arabic: "تعريف النذر",
    summary:
      "Secara bahasa bermakna janji atau peringatan (al-wa'd bi khayr aw syarr). Secara istilah fikih, mewajibkan atas diri sendiri suatu perbuatan ibadah (qurbah) yang semula tidak wajib menurut syariat.",
    searchKeywords: "تعريف النذر لغة واصطلاحا",
    recommendedBooks: ["Al-Fiqh al-Islami wa Adillatuhu", "Lisan al-Arab", "Al-Mughni"],
  },
  {
    id: "dasar-hukum",
    number: "02",
    title: "Dasar Hukum",
    arabic: "أدلة النذر",
    summary:
      "Berpijak pada Al-Qur'an (QS. Al-Baqarah: 270, Al-Hajj: 29, Al-Insan: 7) serta hadis sahih riwayat al-Bukhari dan Muslim dalam Kitab al-Ayman wa al-Nudhur mengenai kewajiban taat dan larangan bermaksiat.",
    searchKeywords: "أدلة مشروعية النذر من الكتاب والسنة",
    recommendedBooks: ["Al-Jami' li Ahkam al-Qur'an", "Bulugh al-Maram", "Subul al-Salam"],
  },
  {
    id: "macam-macam",
    number: "03",
    title: "Macam-Macam Nazar",
    arabic: "أنواع النذر",
    summary:
      "Meliputi nazar mutlak (tanpa syarat) dan nazar mu'allaq (bersyarat), serta pembagian menurut objeknya: nazar taat/tabarrur, nazar lujaj wa ghadhab (amarah), nazar maksiat, dan nazar mubah.",
    searchKeywords: "نذر التبرر نذر اللجاج نذر المطلق والمعلق",
    recommendedBooks: ["Al-Majmu' Syarh al-Muhadzdzab", "Bada'i' al-Sana'i'", "Al-Mughni"],
  },
  {
    id: "syarat",
    number: "04",
    title: "Syarat Nazar",
    arabic: "شروط النذر",
    summary:
      "Rukun dan syarat mencakup orang yang bernazar (nadzir: berakal, baligh, mukhtar), lafaz ikrar (shighah yang tegas), serta perbuatan yang dinazarkan (mandzur bih: berupa ibadah yang mampu dilakukan).",
    searchKeywords: "شروط الناذر والمنذور به وصيغة النذر",
    recommendedBooks: ["Mughni al-Muhtaj", "Hasyiyah al-Baijuri", "Radd al-Muhtar"],
  },
  {
    id: "hukum",
    number: "05",
    title: "Hukum Nazar",
    arabic: "حكم النذر",
    summary:
      "Mayoritas ulama menilai mengawali nazar hukumnya makruh (sebagian mengharamkan nazar mu'allaq) berdasarkan hadis bahwa nazar tidak menolak takdir. Namun jika sudah terucap, nazar taat wajib dipenuhi.",
    searchKeywords: "حكم ابتداء النذر وحكم الوفاء بالنذر",
    recommendedBooks: ["Bidayat al-Mujtahid", "Subul al-Salam", "Al-Hidayah"],
  },
  {
    id: "tata-cara",
    number: "06",
    title: "Tata Cara Memenuhi",
    arabic: "كيفية الوفاء بالنذر",
    summary:
      "Menjelaskan waktu pelaksanaan, penggantian tempat (misalnya nazar salat di Masjidil Haram/Aqsa), ketidakmampuan melaksanakan akibat uzur syar'i, hingga nazar bagi orang yang telah wafat.",
    searchKeywords: "الوفاء بالنذر تعجيل النذر النذر عن الميت",
    recommendedBooks: ["Fath al-Qarib", "Kifayah al-Akhyar", "Hasyiyah al-Dusuqi"],
  },
  {
    id: "kafarat",
    number: "07",
    title: "Kafarat Nazar",
    arabic: "كفارة النذر",
    summary:
      "Jika nazar melanggar aturan (nazar maksiat/tidak mampu) atau berupa nazar lujaj, tebusannya mengikuti kafarat sumpah (QS. Al-Ma'idah: 89): memberi makan 10 orang miskin, memberi pakaian, memerdekakan budak, atau berpuasa 3 hari.",
    searchKeywords: "كفارة النذر كفارة اليمين",
    recommendedBooks: ["Al-Mughni", "Minhaj al-Talibin", "Al-Fiqh al-Islami wa Adillatuhu"],
  },
];
