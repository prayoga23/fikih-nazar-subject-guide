export type KitabLevel = "Matan" | "Syarah" | "Hasyiyah" | "Ensiklopedia / Perbandingan" | "Hadis Ahkam" | "Tafsir Ahkam";
export type MazhabCategory = "Syafi'i" | "Hanafi" | "Maliki" | "Hanbali" | "Perbandingan" | "Hadis" | "Tafsir";

export interface KitabItem {
  id: string;
  titleLatin: string;
  titleArabic: string;
  author: string;
  authorDeath: string;
  commentator?: string;
  baseMatn?: string;
  level: KitabLevel;
  mazhab: MazhabCategory;
  editionSeen: string;
  chapterLocation: string;
  topicsCovered: string[];
  description: string;
  wordCountNote?: number;
  pdfUrl: string;
  pdfLabel: string;
  shamelaUrl?: string;
}

export const KITAB_INTI: KitabItem[] = [
  {
    id: "matn-abi-syuja",
    titleLatin: "Matn al-Ghayah wa al-Taqrib (Matn Abi Syuja')",
    titleArabic: "متن الغاية والتقريب (مختصر أبي شجاع)",
    author: "Abu Syuja' Ahmad bin al-Husain al-Asfahani",
    authorDeath: "w. 593 H / 1197 M",
    level: "Matan",
    mazhab: "Syafi'i",
    editionSeen: "Tahqiq Majid al-Hamawi, Dar Ibn Hazm, Beirut (atau cetakan Dar al-Minhaj, Jeddah, 1 jilid).",
    chapterLocation: "Kitab al-Ayman wa al-Nudhur (Bab tentang Sumpah dan Nazar)",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Hukum", "Tata Cara"],
    description:
      "Ringkasan fikih mazhab Syafi'i yang sangat padat dan akrab di lingkungan pesantren Nusantara. Pada bagian akhir pembahasan sumpah, Abu Syuja' menguraikan kaidah dasar nazar secara lugas: kewajiban memenuhi nazar yang digantungkan pada perkara mubah atau ketaatan, tidak sahnya nazar bermaksiat, serta batasan nazar yang diperselisihkan. Karena redaksinya ringkas, kitab ini berfungsi sebagai pintu masuk sebelum pembaca beralih ke kitab syarah dan hasyiyah yang lebih rinci.",
    pdfUrl: "https://archive.org/details/Mhtasr-Abi.Sojaa",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Minhaj)",
  },
  {
    id: "fath-al-qarib",
    titleLatin: "Fath al-Qarib al-Mujib fi Syarh Alfaz al-Taqrib",
    titleArabic: "فتح القريب المجيب في شرح ألفاظ التقريب",
    author: "Abu Syuja' Ahmad bin al-Husain al-Asfahani (matan)",
    authorDeath: "w. 918 H / 1512 M (pensyarah)",
    commentator: "Muhammad bin Qasim al-Ghazzi (Ibn Qasim)",
    baseMatn: "Matn al-Ghayah wa al-Taqrib",
    level: "Syarah",
    mazhab: "Syafi'i",
    editionSeen: "Dar al-Minhaj, Jeddah (cetakan muhaqqaq, 1 jilid; tersedia juga edisi al-Halabi).",
    chapterLocation: "Kitab Ahkam al-Ayman wa al-Nudhur · Fashl fi al-Nadhr",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Tata Cara"],
    description:
      "Syarah paling populer atas Matn Abi Syuja' yang juga dikenal sebagai al-Qawl al-Mukhtar. Ibn Qasim al-Ghazzi memecah kalimat padat sang mu'allif lalu menjelaskan arti kebahasaan dan istilah nazar secara runtut. Ia membedakan nazar tabarrur dari nazar lujaj, memerinci syarat sah pelaku nazar, dan memberi contoh nyata seperti nazar bersedekah atau berpuasa saat seseorang sembuh dari sakit sehingga sangat ramah bagi pemula.",
    pdfUrl: "https://archive.org/details/20191110",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Minhaj)",
    shamelaUrl: "https://shamela.ws/book/1814",
  },
  {
    id: "kifayah-al-akhyar",
    titleLatin: "Kifayah al-Akhyar fi Hall Ghayah al-Ikhtisar",
    titleArabic: "كفاية الأخيار في حل غاية الاختصار",
    author: "Taqiyuddin Abu Bakr bin Muhammad al-Hisni",
    authorDeath: "w. 829 H / 1426 M",
    commentator: "Taqiyuddin al-Hisni (pensyarah)",
    baseMatn: "Matn al-Ghayah wa al-Taqrib",
    level: "Syarah",
    mazhab: "Syafi'i",
    editionSeen: "Tahqiq Abdullah bin Sumayt & Muhammad Syadi 'Arbasy, Dar al-Minhaj, Jeddah (1 jilid).",
    chapterLocation: "Kitab al-Ayman wa al-Nudhur · Fashl fi al-Nadhr",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Berbeda dari Fath al-Qarib yang mengutamakan ringkasan bahasa, Kifayah al-Akhyar memperkaya Matn Abi Syuja' dengan dalil Al-Qur'an, hadis, serta perbandingan ringkas dengan pendapat Imam al-Rafi'i dan al-Nawawi. Pada bab nazar, al-Hisni menegaskan hukum memulainya, memaparkan konsekuensi nazar meninggalkan sesuatu yang mubah, dan menjelaskan kewajiban kafarat sumpah bila seseorang melanggar nazar lujaj atau gagal menepatinya.",
    pdfUrl: "https://archive.org/details/20200206_20200206_1537",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Minhaj)",
  },
  {
    id: "hasyiyah-al-baijuri",
    titleLatin: "Hasyiyah al-Baijuri 'ala Syarh Ibn Qasim al-Ghazzi",
    titleArabic: "حاشية الباجوري على شرح ابن قاسم الغزي",
    author: "Ibrahim bin Muhammad al-Baijuri",
    authorDeath: "w. 1277 H / 1860 M",
    commentator: "Ibrahim al-Baijuri (penyusun hasyiyah)",
    baseMatn: "Fath al-Qarib al-Mujib (syarah atas Matn Abi Syuja')",
    level: "Hasyiyah",
    mazhab: "Syafi'i",
    editionSeen: "Dar al-Minhaj, Jeddah (cetakan lengkap; pembanding edisi Mustafa al-Babi al-Halabi, 2 jilid).",
    chapterLocation: "Juz 2 · Kitab al-Ayman wa al-Nudhur (Fashl fi al-Nadhr)",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Hasyiyah tingkat lanjut yang memberi catatan pinggir mendalam atas redaksi Fath al-Qarib. Syekh al-Baijuri menguji ketepatan lafaz nazar, mengulas perbedaan niat sharih dan kinayah, serta menghadirkan persoalan praktis seperti nazar salat di masjid tertentu atau nazar yang diucapkan secara tidak sadar. Bagi peneliti yang sudah memahami matan dan syarah, kitab ini membantu menangkap nuansa qaul mu'tamad dalam mazhab Syafi'i.",
    pdfUrl: "https://archive.org/details/7ashyat-Bagory",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Minhaj)",
  },
  {
    id: "minhaj-al-talibin",
    titleLatin: "Minhaj al-Talibin wa 'Umdah al-Muftin",
    titleArabic: "منهاج الطالبين وعمدة المفتين",
    author: "Abu Zakariyya Yahya bin Syaraf al-Nawawi",
    authorDeath: "w. 676 H / 1277 M",
    baseMatn: "Ringkasan dari al-Muharrar karya al-Rafi'i (w. 623 H)",
    level: "Matan",
    mazhab: "Syafi'i",
    editionSeen: "Dar al-Minhaj, Jeddah (cetakan tahqiq, 1 jilid).",
    chapterLocation: "Kitab al-Nadhr (bab tersendiri setelah Kitab al-Ayman)",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Matan otoritatif mazhab Syafi'i yang menjadi acuan utama mufti dan ratusan karya syarah sesudahnya. Menariknya, al-Nawawi menempatkan al-Nadhr sebagai bab tersendiri dengan klasifikasi rapi antara nazar lujaj, nazar tabarrur, dan nazar yang tidak memenuhi syarat ibadah. Setiap istilah hukum (seperti al-azhar, al-mashhur, dan al-sahih) membantu pembaca melacak mana pendapat yang terkuat dalam tradisi Syafi'iyyah.",
    pdfUrl: "https://archive.org/details/20211010_20211010_1309",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Minhaj)",
  },
  {
    id: "mughni-al-muhtaj",
    titleLatin: "Mughni al-Muhtaj ila Ma'rifah Ma'ani Alfaz al-Minhaj",
    titleArabic: "مغني المحتاج إلى معرفة معاني ألفاظ المنهاج",
    author: "Muhammad bin Ahmad al-Khatib al-Syarbini",
    authorDeath: "w. 977 H / 1570 M",
    commentator: "Al-Khatib al-Syarbini (pensyarah)",
    baseMatn: "Minhaj al-Talibin (Imam al-Nawawi)",
    level: "Syarah",
    mazhab: "Syafi'i",
    editionSeen: "Dar al-Ma'rifah, Beirut (edisi PDF Archive.org; acuan juga Dar al-Kutub al-'Ilmiyyah, 6 jilid).",
    chapterLocation: "Kitab al-Nadhr (biasanya pada jilid 4 atau 6 tergantung edisi)",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Syarah Minhaj al-Talibin yang sangat seimbang antara kejelasan bahasa dan ketelitian dalil. Al-Khatib al-Syarbini membentangkan landasan ayat dan hadis untuk setiap kalimat Imam al-Nawawi, membahas syarat sah mandzur bih secara detail, serta menguraikan kasus nazar harta, puasa, haji, dan i'tikaf. Gaya pemaparannya yang sistematis menjadikan kitab ini rujukan utama mahasiswa syariah ketika menyusun tinjauan fikih Syafi'i.",
    pdfUrl: "https://archive.org/details/Pdf4797",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Ma'rifah)",
    shamelaUrl: "https://shamela.ws/book/1825",
  },
  {
    id: "al-majmu",
    titleLatin: "Al-Majmu' Syarh al-Muhadzdzab",
    titleArabic: "المجموع شرح المهذب",
    author: "Abu Zakariyya Yahya bin Syaraf al-Nawawi (syarah)",
    authorDeath: "w. 676 H / 1277 M",
    commentator: "Al-Nawawi (dilanjutkan al-Subki & al-Muthi'i)",
    baseMatn: "Al-Muhadzdzab karya Abu Ishaq al-Syirazi (w. 476 H)",
    level: "Syarah",
    mazhab: "Syafi'i",
    editionSeen: "Maktabah al-Irsyad / Dar al-Fikr (edisi lengkap berjilid di Archive.org).",
    chapterLocation: "Juz 8–9 · Kitab al-Ayman wa al-Nudhur",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Ensiklopedia syarah atas al-Muhadzdzab yang memadukan fikih, takhrij hadis, dan perbandingan lintas mazhab. Dalam pembahasan nazar, al-Nawawi tidak hanya mengulas posisi mazhab Syafi'i, tetapi juga memaparkan argumen sahabat, tabi'in, Hanafiyah, Malikiyah, dan Hanabilah beserta kekuatan sanad hadisnya. Kitab ini sangat cocok dijadikan rujukan puncak saat peneliti hendak menguji perbedaan pendapat mengenai kafarat nazar.",
    pdfUrl: "https://archive.org/details/magm23",
    pdfLabel: "Unduh PDF (Archive.org · Berjilid)",
  },
  {
    id: "al-hidayah",
    titleLatin: "Al-Hidayah fi Syarh Bidayat al-Mubtadi",
    titleArabic: "الهداية في شرح بداية المبتدي",
    author: "Burhanuddin 'Ali bin Abi Bakr al-Marghinani",
    authorDeath: "w. 593 H / 1197 M",
    commentator: "Burhanuddin al-Marghinani (pensyarah atas matannya sendiri)",
    baseMatn: "Bidayat al-Mubtadi (al-Marghinani)",
    level: "Syarah",
    mazhab: "Hanafi",
    editionSeen: "Tahqiq Dr. Sa'id Bakdasy (edisi Archive.org; pembanding edisi berhasyiyah al-Laknawi).",
    chapterLocation: "Kitab al-Ayman · Bab al-Nadhr wa al-Yamin bi al-Ma'shiyah",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Kafarat"],
    description:
      "Salah satu kitab rujukan paling berpengaruh dalam mazhab Hanafi yang menguraikan alasan rasional dan dalil setiap hukum. Pada pembahasan nazar dalam Kitab al-Ayman, al-Marghinani menegaskan syarat-syarat sahnya nazar dalam pandangan Hanafiyah, misalnya keharusan adanya jenis ibadah wajib yang sepadan (jinsuhu fardh). Ia juga mengulas perbedaan nazar bersyarat dengan sumpah serta konsekuensi hukum nazar yang mustahil dijalankan.",
    pdfUrl: "https://archive.org/details/hidaya-bkdash",
    pdfLabel: "Unduh PDF (Archive.org · Tahqiq Bakdasy)",
  },
  {
    id: "radd-al-muhtar",
    titleLatin: "Radd al-Muhtar 'ala al-Durr al-Mukhtar (Hasyiyah Ibn 'Abidin)",
    titleArabic: "رد المحتار على الدر المختار (حاشية ابن عابدين)",
    author: "Muhammad Amin bin 'Umar Ibn 'Abidin",
    authorDeath: "w. 1252 H / 1836 M",
    commentator: "Ibn 'Abidin (hasyiyah atas al-Durr al-Mukhtar karya al-Haskafi)",
    baseMatn: "Tanwir al-Absar (al-Tumurtasyi) → al-Durr al-Mukhtar (al-Haskafi)",
    level: "Hasyiyah",
    mazhab: "Hanafi",
    editionSeen: "Tahqiq 'Adil Ahmad 'Abd al-Mawjud & 'Ali Muhammad Mu'awwad, Dar 'Alam al-Kutub, Riyadh.",
    chapterLocation: "Kitab al-Ayman · Fashl fi al-Nadhr",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Puncak tradisi hasyiyah dalam mazhab Hanafi yang menjadi pegangan fatwa hingga masa modern. Ibn 'Abidin mengurai persoalan nazar dengan sangat rinci, mulai dari lafaz kebiasaan masyarakat ('urf) yang terhitung nazar, ketentuan nazar bersedekah dengan syarat waktu atau tempat tertentu, hingga pembahasan kafarat ketika nazar tidak terlaksana. Rantai komentarnya menunjukkan bagaimana hukum Islam klasik berdialog dengan praktik sosial umat.",
    pdfUrl: "https://archive.org/details/HashyatIbnAbidin",
    pdfLabel: "Unduh PDF (Archive.org · Dar 'Alam al-Kutub)",
  },
  {
    id: "badai-al-sanai",
    titleLatin: "Bada'i' al-Sana'i' fi Tartib al-Syara'i'",
    titleArabic: "بدائع الصنائع في ترتيب الشرائع",
    author: "'Alauddin Abu Bakr bin Mas'ud al-Kasani",
    authorDeath: "w. 587 H / 1191 M",
    commentator: "Al-Kasani (pengembangan sistematis atas Tuhfat al-Fuqaha')",
    baseMatn: "Tuhfat al-Fuqaha' karya al-Samarqandi (w. 539 H)",
    level: "Syarah",
    mazhab: "Hanafi",
    editionSeen: "Dar al-Kutub al-'Ilmiyyah, Beirut (edisi berjilid, tersedia di Archive.org).",
    chapterLocation: "Juz 5 · Kitab al-Nadhr (bab tersendiri dengan susunan rukun & syarat)",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Dikenal karena sistematikanya yang modern jauh melampaui zamannya, al-Kasani memisahkan Kitab al-Nadhr ke dalam pasal rukun, syarat sah, hukum, dan tata cara pelaksanaan. Setiap subtopik ditopang dalil Al-Qur'an, sunnah, dan penalaran qiyas yang jernih. Bagi mahasiswa yang kebingungan mencari definisi, rukun, dan pembagian nazar menurut mazhab Hanafi, kitab ini sangat memudahkan karena strukturnya rapi dan runtut.",
    pdfUrl: "https://archive.org/details/jamia_7",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Kutub al-'Ilmiyyah)",
  },
  {
    id: "al-risalah-qayrawani",
    titleLatin: "Al-Risalah",
    titleArabic: "الرسالة",
    author: "'Abdullah bin Abi Zayd al-Qayrawani",
    authorDeath: "w. 386 H / 996 M",
    level: "Matan",
    mazhab: "Maliki",
    editionSeen: "Tahqiq & komentar Ahmad Mustafa Qasim al-Tahtawi (tersedia di Archive.org, 1 jilid).",
    chapterLocation: "Bab fi al-Yamin wa al-Nudhur wa al-Kaffarat",
    topicsCovered: ["Pengertian", "Macam-Macam", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Teks dasar mazhab Maliki karya tokoh yang dijuluki Malik al-Shaghir. Meski singkat, al-Risalah langsung merangkum pokok-pokok penting nazar: kewajiban memenuhi nazar kebaikan, keharaman nazar maksiat disertai kewajiban bertaubat tanpa kafarat atau menurut rincian mazhab, serta tata cara nazar berjalan kaki menuju Baitullah. Gaya tulisnya sederhana sehingga tepat sebagai pengantar awal tradisi fikih Malikiyah.",
    pdfUrl: "https://archive.org/details/RissalatIbnAbuZeid",
    pdfLabel: "Unduh PDF (Archive.org · al-Tahtawi)",
  },
  {
    id: "mukhtasar-khalil",
    titleLatin: "Mukhtasar Khalil",
    titleArabic: "مختصر خليل",
    author: "Khalil bin Ishaq al-Jundi",
    authorDeath: "w. 776 H / 1374 M",
    level: "Matan",
    mazhab: "Maliki",
    editionSeen: "Tahqiq al-Tahir Ahmad al-Zawi (edisi Archive.org, 1 jilid).",
    chapterLocation: "Bab al-Yamin wa al-Nadhr",
    topicsCovered: ["Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Matan ringkas yang menjadi tulang punggung kajian mazhab Maliki muta'akhkhirin dan melahirkan puluhan syarah besar. Karena sifatnya yang sangat padat, satu kalimat pendek dalam bab nazar dapat memuat beberapa cabang masalah, seperti status nazar yang digantungkan pada kedatangan seseorang, nazar kurban, dan ketentuan kafarat jika seseorang melanggar nazar mubah. Kitab ini idealnya dibaca berdampingan dengan syarah atau hasyiyahnya.",
    pdfUrl: "https://archive.org/details/MUKHTASER.KHLEL.TAHKEQ.AZAWY",
    pdfLabel: "Unduh PDF (Archive.org · Tahqiq al-Zawi)",
  },
  {
    id: "hasyiyah-al-dusuqi",
    titleLatin: "Hasyiyah al-Dusuqi 'ala al-Syarh al-Kabir",
    titleArabic: "حاشية الدسوقي على الشرح الكبير",
    author: "Syamsuddin Muhammad bin Ahmad al-Dusuqi",
    authorDeath: "w. 1230 H / 1815 M",
    commentator: "Al-Dusuqi (hasyiyah atas al-Syarh al-Kabir karya al-Dardir, w. 1201 H)",
    baseMatn: "Mukhtasar Khalil → al-Syarh al-Kabir (al-Dardir)",
    level: "Hasyiyah",
    mazhab: "Maliki",
    editionSeen: "Matba'ah Mustafa al-Babi al-Halabi, Kairo (4 jilid, arsip PDF/ZIP Archive.org).",
    chapterLocation: "Juz 2 · Bab al-Yamin wa al-Nadhr",
    topicsCovered: ["Pengertian", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Kombinasi tiga lapis teks sekaligus—matan Khalil, syarah al-Dardir, dan hasyiyah al-Dusuqi—yang menjadi rujukan fatwa utama mazhab Maliki. Al-Dusuqi mengurai maksud istilah padat dalam Mukhtasar Khalil, menengahi perbedaan pendapat antar pensyarah, serta menjelaskan bentuk nazar yang berlaku dalam praktik ibadah masyarakat. Penjelasannya mengenai nazar puasa berturut-turut dan nazar harta amat bernilai bagi kajian komparatif.",
    pdfUrl: "https://archive.org/details/14546",
    pdfLabel: "Unduh PDF (Archive.org · al-Halabi)",
  },
  {
    id: "al-mughni",
    titleLatin: "Al-Mughni",
    titleArabic: "المغني",
    author: "Muwaffaquddin 'Abdullah bin Ahmad Ibn Qudamah al-Maqdisi",
    authorDeath: "w. 620 H / 1223 M",
    commentator: "Ibn Qudamah (pensyarah)",
    baseMatn: "Mukhtasar al-Khiraqi karya Abu al-Qasim al-Khiraqi (w. 334 H)",
    level: "Syarah",
    mazhab: "Hanbali",
    editionSeen: "Tahqiq Dr. 'Abdullah bin 'Abd al-Muhsin al-Turki & 'Abd al-Fattah al-Hulw, Dar 'Alam al-Kutub, Riyadh.",
    chapterLocation: "Juz 13 · Kitab al-Nudhur",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Karya monumental yang sejatinya adalah syarah atas Mukhtasar al-Khiraqi namun tumbuh menjadi ensiklopedia fikih perbandingan lintas mazhab. Dalam Kitab al-Nudhur, Ibn Qudamah membahas setiap persoalan nazar—mulai dari hukum makruhnya memulai nazar, nazar maksiat yang wajib diberi kafarat menurut Hanabilah, hingga nazar atas nama orang yang sudah meninggal—disertai penimbangan dalil yang adil terhadap pendapat mazhab lain.",
    pdfUrl: "https://archive.org/details/matnawi",
    pdfLabel: "Unduh PDF (Archive.org · Tahqiq al-Turki)",
  },
  {
    id: "bidayat-al-mujtahid",
    titleLatin: "Bidayat al-Mujtahid wa Nihayat al-Muqtasid",
    titleArabic: "بداية المجتهد ونهاية المقتصد",
    author: "Abu al-Walid Muhammad bin Ahmad Ibn Rusyd al-Hafid",
    authorDeath: "w. 595 H / 1198 M",
    level: "Ensiklopedia / Perbandingan",
    mazhab: "Perbandingan",
    editionSeen: "Dar Ibn Hazm, Beirut (1 jilid; tersedia juga edisi Dar al-Ma'rifah).",
    chapterLocation: "Kitab al-Nudhur (setelah Kitab al-Ayman)",
    topicsCovered: ["Dasar Hukum", "Macam-Macam", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Rujukan klasik utama untuk kajian fikih perbandingan (fiqh muqaran). Ibn Rusyd tidak sekadar mendaftar perbedaan pendapat imam mazhab mengenai nazar, melainkan menggali akar penyebab ikhtilaf mereka, misalnya perbedaan cara memadukan hadis perintah memenuhi nazar dengan hadis larangan bernazar, serta perdebatan wajib atau tidaknya kafarat bagi nazar maksiat. Ulasannya tajam, ringkas, dan melatih nalar kritis mahasiswa.",
    pdfUrl: "https://archive.org/details/20200817_20200817_0152",
    pdfLabel: "Unduh PDF (Archive.org · Dar Ibn Hazm)",
    shamelaUrl: "https://shamela.ws/book/1402",
  },
  {
    id: "al-fiqh-al-islami",
    titleLatin: "Al-Fiqh al-Islami wa Adillatuhu",
    titleArabic: "الفقه الإسلامي وأدلته",
    author: "Prof. Dr. Wahbah al-Zuhaili",
    authorDeath: "w. 1436 H / 2015 M",
    level: "Ensiklopedia / Perbandingan",
    mazhab: "Perbandingan",
    editionSeen: "Dar al-Fikr, Damaskus (edisi lengkap berjilid di Archive.org).",
    chapterLocation: "Juz 3 / 4 · Al-Ayman wa al-Nudhur (al-Mabhath al-Tsani: al-Nadhr)",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Syarat", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Ensiklopedia fikih kontemporer yang menyusun materi dengan format modern: definisi bahasa dan istilah, dasar hukum, hikmah, rukun, syarat, macam-macam, hukum pelaksanaan, serta kafarat nazar secara berurutan. Al-Zuhaili juga menyajikan perbandingan empat mazhab secara sejajar disertai catatan kaki lengkap ke kitab-kitab induk. Sangat ideal sebagai peta jalan awal sebelum peneliti menukik ke teks turats abad pertengahan.",
    pdfUrl: "https://archive.org/details/alberkhair_gmail_201711",
    pdfLabel: "Unduh PDF (Archive.org · Lengkap)",
  },
  {
    id: "bulugh-al-maram",
    titleLatin: "Bulugh al-Maram min Adillat al-Ahkam",
    titleArabic: "بلوغ المرام من أدلة الأحكام",
    author: "Al-Hafiz Ahmad bin 'Ali Ibn Hajar al-'Asqalani",
    authorDeath: "w. 852 H / 1449 M",
    level: "Hadis Ahkam",
    mazhab: "Hadis",
    editionSeen: "Tahqiq 'Abd al-Muhsin al-Qasim (matan rapi di Archive.org, 1 jilid).",
    chapterLocation: "Kitab al-Ayman wa al-Nudhur · Bab al-Nadhr",
    topicsCovered: ["Dasar Hukum", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Kumpulan hadis hukum pilihan yang tersusun sesuai sistematika bab fikih. Dalam bab nazar, Ibn Hajar menghimpun hadis-hadis kunci seperti larangan bernazar dari Ibn 'Umar, perintah memenuhi nazar ketaatan dari 'Aisyah, kisah Abu Isra'il yang bernazar berdiri di terik matahari, hingga riwayat kafarat nazar dari 'Uqbah bin 'Amir. Setiap hadis dilengkapi keterangan sumber periwayatan dan derajat kesahihannya secara singkat.",
    pdfUrl: "https://archive.org/details/bulughul-maram-alqasim-matn",
    pdfLabel: "Unduh PDF (Archive.org · Tahqiq al-Qasim)",
  },
  {
    id: "subul-al-salam",
    titleLatin: "Subul al-Salam Syarh Bulugh al-Maram",
    titleArabic: "سبل السلام شرح بلوغ المرام من أدلة الأحكام",
    author: "Muhammad bin Isma'il al-Shan'ani",
    authorDeath: "w. 1182 H / 1768 M",
    commentator: "Al-Shan'ani (pensyarah Bulugh al-Maram)",
    baseMatn: "Bulugh al-Maram (Ibn Hajar al-'Asqalani)",
    level: "Syarah",
    mazhab: "Hadis",
    editionSeen: "Tahqiq Muhammad Subhi Hasan Hallaq, Dar Ibn al-Jawzi (arsip PDF di Archive.org).",
    chapterLocation: "Kitab al-Ayman wa al-Nudhur · Bab al-Nadhr",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Macam-Macam", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Syarah paling terkenal atas Bulugh al-Maram yang meringkas al-Badr al-Tamam karya al-Maghribi. Al-Shan'ani menjelaskan kosa kata sulit, meneliti kualitas sanad, lalu memetik faedah fikih dari setiap hadis nazar—termasuk pembahasan tajam apakah nazar bermaksiat wajib ditebus dengan kafarat sumpah atau tidak. Kitab ini menjembatani pembaca antara teks hadis primer dan perdebatan fikih lintas mazhab.",
    pdfUrl: "https://archive.org/details/a1019n",
    pdfLabel: "Unduh PDF (Archive.org · Tahqiq Hallaq)",
  },
  {
    id: "tafsir-al-qurtubi",
    titleLatin: "Al-Jami' li Ahkam al-Qur'an (Tafsir al-Qurtubi)",
    titleArabic: "الجامع لأحكام القرآن (تفسير القرطبي)",
    author: "Abu 'Abdillah Muhammad bin Ahmad al-Qurtubi",
    authorDeath: "w. 671 H / 1273 M",
    level: "Tafsir Ahkam",
    mazhab: "Tafsir",
    editionSeen: "Dar al-Kutub al-Misriyyah (edisi satu berkas terindeks di Archive.org).",
    chapterLocation: "Tafsir QS. Al-Baqarah: 270, Al-Ma'idah: 89, Al-Hajj: 29, dan Al-Insan: 7",
    topicsCovered: ["Pengertian", "Dasar Hukum", "Hukum", "Tata Cara", "Kafarat"],
    description:
      "Kitab tafsir bercorak fikih yang menjadi rujukan utama dalam menelaah ayat-ayat hukum tentang nazar dan kafarat. Saat menafsirkan QS. Al-Baqarah: 270, Al-Hajj: 29, dan Al-Insan: 7, al-Qurtubi menguraikan makna kebahasaan al-nadhr, sabab nuzul, serta hukum fikih turunannya lintas mazhab. Uraian QS. Al-Ma'idah: 89 melengkapi kajian pembaca dengan ketentuan teknis kafarat sumpah yang sering diqiyaskan ke kafarat nazar.",
    pdfUrl: "https://archive.org/details/QortpyOneFile",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Kutub al-Misriyyah)",
  },
];

export interface RelationChain {
  id: string;
  label: string;
  mazhab: string;
  summary: string;
  nodes: {
    tier: "Matan / Sumber Awal" | "Syarah" | "Hasyiyah";
    title: string;
    arabic: string;
    author: string;
    year: string;
    note: string;
    kitabId?: string;
  }[];
  branches?: {
    fromTierIndex: number;
    title: string;
    arabic: string;
    author: string;
    year: string;
    tier: "Syarah" | "Hasyiyah";
    note: string;
    kitabId?: string;
  }[];
}

export const RELATION_CHAINS: RelationChain[] = [
  {
    id: "syafii-taqrib",
    label: "Syafi'i (Jalur Taqrib)",
    mazhab: "Mazhab Syafi'i",
    summary:
      "Rantai klasik paling populer di pesantren Indonesia: berawal dari ringkasan Abu Syuja', disyarah al-Ghazzi dan al-Hisni, lalu diberi catatan pinggir oleh al-Baijuri.",
    nodes: [
      {
        tier: "Matan / Sumber Awal",
        title: "Matn al-Ghayah wa al-Taqrib",
        arabic: "متن الغاية والتقريب",
        author: "Abu Syuja' al-Asfahani",
        year: "w. 593 H",
        note: "Teks inti yang sangat ringkas",
        kitabId: "matn-abi-syuja",
      },
      {
        tier: "Syarah",
        title: "Fath al-Qarib al-Mujib",
        arabic: "فتح القريب المجيب",
        author: "Ibn Qasim al-Ghazzi",
        year: "w. 918 H",
        note: "Uraian kata demi kata & contoh dasar nazar",
        kitabId: "fath-al-qarib",
      },
      {
        tier: "Hasyiyah",
        title: "Hasyiyah al-Baijuri",
        arabic: "حاشية الباجوري",
        author: "Ibrahim al-Baijuri",
        year: "w. 1277 H",
        note: "Catatan pinggir kritis & rincian furu' nazar",
        kitabId: "hasyiyah-al-baijuri",
      },
    ],
    branches: [
      {
        fromTierIndex: 0,
        tier: "Syarah",
        title: "Kifayah al-Akhyar",
        arabic: "كفاية الأخيار",
        author: "Taqiyuddin al-Hisni",
        year: "w. 829 H",
        note: "Syarah paralel yang menambahkan dalil hadis & ikhtilaf",
        kitabId: "kifayah-al-akhyar",
      },
    ],
  },
  {
    id: "syafii-minhaj",
    label: "Syafi'i (Jalur Minhaj & Muhadzdzab)",
    mazhab: "Mazhab Syafi'i",
    summary:
      "Jalur rujukan fatwa tinggi mazhab Syafi'i yang bersumber dari karya Imam al-Nawawi (w. 676 H), baik berupa matan Minhaj al-Talibin maupun syarah ensiklopedis al-Majmu'.",
    nodes: [
      {
        tier: "Matan / Sumber Awal",
        title: "Al-Muharrar",
        arabic: "المحرر",
        author: "Abu al-Qasim al-Rafi'i",
        year: "w. 623 H",
        note: "Sumber induk yang diringkas al-Nawawi",
      },
      {
        tier: "Syarah",
        title: "Minhaj al-Talibin (Matan Induk Baru)",
        arabic: "منهاج الطالبين",
        author: "Imam al-Nawawi",
        year: "w. 676 H",
        note: "Menjadi matan baku yang mensyarah & meringkas al-Muharrar",
        kitabId: "minhaj-al-talibin",
      },
      {
        tier: "Hasyiyah",
        title: "Mughni al-Muhtaj (Syarah Minhaj)",
        arabic: "مغني المحتاج",
        author: "Al-Khatib al-Syarbini",
        year: "w. 977 H",
        note: "Syarah komprehensif disertai dalil & rincian Kitab al-Nadhr",
        kitabId: "mughni-al-muhtaj",
      },
    ],
    branches: [
      {
        fromTierIndex: 0,
        tier: "Syarah",
        title: "Al-Majmu' Syarh al-Muhadzdzab",
        arabic: "المجموع شرح المهذب",
        author: "Imam al-Nawawi (matan: al-Syirazi, w. 476 H)",
        year: "w. 676 H",
        note: "Jalur paralel: mensyarah al-Muhadzdzab secara perbandingan lintas mazhab",
        kitabId: "al-majmu",
      },
    ],
  },
  {
    id: "hanafi",
    label: "Hanafi",
    mazhab: "Mazhab Hanafi",
    summary:
      "Dua rantai kuat mazhab Hanafi: jalur Tanwir al-Absar hingga Hasyiyah Ibn 'Abidin, serta jalur Bidayat al-Mubtadi dan Tuhfat al-Fuqaha'.",
    nodes: [
      {
        tier: "Matan / Sumber Awal",
        title: "Tanwir al-Absar",
        arabic: "تنوير الأبصار",
        author: "Syamsuddin al-Tumurtasyi",
        year: "w. 1004 H",
        note: "Matan muta'akhkhirin mazhab Hanafi",
      },
      {
        tier: "Syarah",
        title: "Al-Durr al-Mukhtar",
        arabic: "الدر المختار",
        author: "'Alauddin al-Haskafi",
        year: "w. 1088 H",
        note: "Syarah ringkas penuh kaidah fatwa",
      },
      {
        tier: "Hasyiyah",
        title: "Radd al-Muhtar (Hasyiyah Ibn 'Abidin)",
        arabic: "رد المحتار على الدر المختار",
        author: "Ibn 'Abidin",
        year: "w. 1252 H",
        note: "Rujukan fatwa final Hanafiyah tentang nazar & 'urf",
        kitabId: "radd-al-muhtar",
      },
    ],
    branches: [
      {
        fromTierIndex: 1,
        tier: "Syarah",
        title: "Al-Hidayah (Syarah Bidayat al-Mubtadi)",
        arabic: "الهداية شرح بداية المبتدي",
        author: "Burhanuddin al-Marghinani",
        year: "w. 593 H",
        note: "Jalur klasik lain bersama Bada'i' al-Sana'i' (al-Kasani, w. 587 H)",
        kitabId: "al-hidayah",
      },
    ],
  },
  {
    id: "maliki",
    label: "Maliki",
    mazhab: "Mazhab Maliki",
    summary:
      "Perkembangan literatur Maliki dari matan awal al-Risalah hingga puncak kodifikasi Mukhtasar Khalil yang disyarah al-Dardir dan diberi hasyiyah al-Dusuqi.",
    nodes: [
      {
        tier: "Matan / Sumber Awal",
        title: "Mukhtasar Khalil",
        arabic: "مختصر خليل",
        author: "Khalil bin Ishaq al-Jundi",
        year: "w. 776 H",
        note: "Matan padat pengikat pendapat masyhur Malikiyah",
        kitabId: "mukhtasar-khalil",
      },
      {
        tier: "Syarah",
        title: "Al-Syarh al-Kabir",
        arabic: "الشرح الكبير",
        author: "Ahmad bin Muhammad al-Dardir",
        year: "w. 1201 H",
        note: "Membuka makna padat kalimat Mukhtasar Khalil",
      },
      {
        tier: "Hasyiyah",
        title: "Hasyiyah al-Dusuqi",
        arabic: "حاشية الدسوقي",
        author: "Muhammad bin Ahmad al-Dusuqi",
        year: "w. 1230 H",
        note: "Koreksi, catatan kritis, dan rincian hukum nazar Maliki",
        kitabId: "hasyiyah-al-dusuqi",
      },
    ],
    branches: [
      {
        fromTierIndex: 0,
        tier: "Syarah",
        title: "Al-Risalah (Matan Dasar Sebelumnya)",
        arabic: "الرسالة",
        author: "Ibn Abi Zayd al-Qayrawani",
        year: "w. 386 H",
        note: "Matan pengantar lebih awal untuk mempelajari pokok nazar Maliki",
        kitabId: "al-risalah-qayrawani",
      },
    ],
  },
  {
    id: "hanbali-hadis",
    label: "Hanbali & Hadis Ahkam",
    mazhab: "Hanbali & Hadis",
    summary:
      "Rantai teks primer Hanbali (al-Khiraqi ke al-Mughni) serta rantai utama hadis hukum (Bulugh al-Maram ke Subul al-Salam) sebagai sumber dalil nazar.",
    nodes: [
      {
        tier: "Matan / Sumber Awal",
        title: "Mukhtasar al-Khiraqi",
        arabic: "مختصر الخرقي",
        author: "Abu al-Qasim al-Khiraqi",
        year: "w. 334 H",
        note: "Matan tertua dan tersohor mazhab Hanbali",
      },
      {
        tier: "Syarah",
        title: "Al-Mughni",
        arabic: "المغني",
        author: "Ibn Qudamah al-Maqdisi",
        year: "w. 620 H",
        note: "Syarah perbandingan lintas mazhab (Kitab al-Nudhur)",
        kitabId: "al-mughni",
      },
    ],
    branches: [
      {
        fromTierIndex: 0,
        tier: "Syarah",
        title: "Bulugh al-Maram → Subul al-Salam",
        arabic: "بلوغ المرام ← سبل السلام",
        author: "Ibn Hajar (w. 852 H) → al-Shan'ani (w. 1182 H)",
        year: "Hadis Ahkam",
        note: "Rantai syarah hadis hukum khusus dalil & kafarat nazar",
        kitabId: "subul-al-salam",
      },
    ],
  },
];
