export interface ReferenceWork {
  id: string;
  category: "Kamus Biografi" | "Bibliografi Turats" | "Ensiklopedia Fikih" | "Kamus Bahasa Arab";
  titleLatin: string;
  titleArabic: string;
  author: string;
  edition: string;
  purpose: string;
  howToUse: string[];
  exampleEntry: string;
  pdfUrl: string;
  pdfLabel: string;
}

export const SUMBER_RUJUKAN: ReferenceWork[] = [
  {
    id: "siyar-alam",
    category: "Kamus Biografi",
    titleLatin: "Siyar A'lam al-Nubala'",
    titleArabic: "سير أعلام النبلاء",
    author: "Syamsuddin Muhammad bin Ahmad al-Dzahabi (w. 748 H / 1348 M)",
    edition: "Tahqiq Syu'aib al-Arna'ut dkk., Mu'assasah al-Risalah, Beirut (1417 H / 1996 M, 25 jilid).",
    purpose:
      "Memverifikasi biografi, sanad keilmuan, tahun wafat, dan otoritas para imam mazhab serta perawi hadis nazar (seperti al-Syafi'i, al-Nawawi, Ibn Qudamah, dan 'Uqbah bin 'Amir).",
    howToUse: [
      "Tentukan nama kunyah atau nisbah tokoh (misalnya: al-Nawawi / Yahya bin Syaraf) dan perkiraan abad wafatnya.",
      "Buka jilid indeks (Faharis al-Tarajim) atau gunakan penelusuran digital berdasarkan thabaqah (generasi ulama).",
      "Periksa bagian tarjamah untuk memastikan tahun wafat, guru, murid, serta karya-karyanya di bidang fikih.",
      "Catat data jilid dan halaman agar kutipan biografis dapat diverifikasi ulang oleh pembaca lain.",
    ],
    exampleEntry:
      "Entri \"الموفق ابن قدامة\" (al-Muwaffaq Ibn Qudamah) — membantu memastikan latar keilmuan pengarang al-Mughni sebelum mengutip pendapat Hanabilah tentang kafarat nazar maksiat.",
    pdfUrl: "https://archive.org/details/saanz",
    pdfLabel: "Unduh PDF (Archive.org · Mu'assasah al-Risalah)",
  },
  {
    id: "al-alam-zirikli",
    category: "Kamus Biografi",
    titleLatin: "Al-A'lam: Qamus Tarajim li Asyhar al-Rijal wa al-Nisa'",
    titleArabic: "الأعلام للزركلي",
    author: "Khairuddin al-Zirikli (w. 1396 H / 1976 M)",
    edition: "Dar al-'Ilm li al-Malayin, Beirut (8 jilid).",
    purpose:
      "Kamus biografi ringkas dan modern untuk melacak identitas pengarang, pensyarah, hingga ulama muta'akhkhirin (seperti al-Baijuri, Ibn 'Abidin, dan al-Dusuqi) beserta daftar karyanya.",
    howToUse: [
      "Cari berdasarkan nama panggilan yang paling populer (al-syuhrah), bukan selalu nama depan 'Muhammad' atau 'Ahmad'.",
      "Amati susunan alfabetis huruf pertama nama belakang/nisbah (misal huruf Ba' untuk الباجوري).",
      "Perhatikan tanda tahun lahir-wafat dalam format Hijriah sekaligus Masehi agar tidak terjadi kekeliruan penanggalan di katalog.",
      "Gunakan daftar catatan kaki di bawah entri untuk melompat ke sumber biografi klasik yang lebih panjang.",
    ],
    exampleEntry:
      "Entri \"الباجوري (إبراهيم بن محمد)\" — menyajikan tahun wafat 1277 H / 1860 M, jabatan sebagai Syaikh al-Azhar, dan keterangan karyanya Hasyiyah 'ala Syarh Ibn Qasim.",
    pdfUrl: "https://archive.org/details/alam6",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-'Ilm li al-Malayin)",
  },
  {
    id: "mujam-al-muallifin",
    category: "Kamus Biografi",
    titleLatin: "Mu'jam al-Mu'allifin: Tarajim Musannifi al-Kutub al-'Arabiyyah",
    titleArabic: "معجم المؤلفين: تراجم مصنفي الكتب العربية",
    author: "'Umar Rida Kahhalah (w. 1408 H / 1987 M)",
    edition: "Mu'assasah al-Risalah, Beirut (4 jilid, 1993 M).",
    purpose:
      "Sangat berguna bagi pustakawan dan mahasiswa LRI untuk membedakan pengarang yang memiliki nama mirip serta memastikan siapa penulis matan, syarah, atau hasyiyah tertentu.",
    howToUse: [
      "Siapkan nama lengkap pengarang dalam aksara Arab tanpa awalan gelar seperti 'al-Imam' atau 'al-Syaikh'.",
      "Telusuri sesuai urutan abjad nama asli (al-ism al-awal), berbeda dengan al-A'lam yang memakai syuhrah pada beberapa entri.",
      "Bandingkan tahun wafat dan daftar kitab yang disebutkan dengan lembar judul buku fisik/PDF yang sedang diteliti.",
      "Gunakan rujukan silang (lihat pula) untuk menemukan variasi nama lain atau gelar laqab pengarang.",
    ],
    exampleEntry:
      "Entri \"محمد بن قاسم الغزي\" — mengonfirmasi bahwa penulis Fath al-Qarib wafat tahun 918 H sehingga mustahil tertukar dengan pensyarah Matn Abi Syuja' lainnya.",
    pdfUrl: "https://archive.org/details/03_20210614_202106",
    pdfLabel: "Unduh PDF (Archive.org · Mu'assasah al-Risalah)",
  },
  {
    id: "kashf-al-zunun",
    category: "Bibliografi Turats",
    titleLatin: "Kashf al-Zunun 'an Asami al-Kutub wa al-Funun",
    titleArabic: "كشف الظنون عن أسامي الكتب والفنون",
    author: "Mustafa bin 'Abdillah (Haji Khalifah / Katib Çelebi, w. 1067 H / 1657 M)",
    edition: "Tahqiq Basysyar 'Awwad Ma'ruf & Ekmeleddin Ihsanoglu, Mu'assasah al-Furqan li al-Turats al-Islami.",
    purpose:
      "Bibliografi induk literatur Islam klasik untuk melacak silsilah lengkap matan, syarah, mukhtasar, dan hasyiyah—sangat krusial saat menyusun bagan hubungan kitab fikih nazar.",
    howToUse: [
      "Telusuri berdasarkan judul kitab (bukan nama pengarang) sesuai urutan abjad Arab, abaikan kata sandang 'al-'.",
      "Periksa paragraf di bawah judul matan untuk melihat semua syarah dan hasyiyah yang pernah ditulis hingga abad ke-11 H.",
      "Catat judul alternatif sebuah kitab (misalnya Fath al-Qarib yang juga dicatat sebagai al-Qawl al-Mukhtar).",
      "Untuk karya setelah abad ke-11 H (seperti Hasyiyah al-Baijuri dan Ibn 'Abidin), lanjutkan pelacakan ke Ida'h al-Maknun karya al-Baghdadi.",
    ],
    exampleEntry:
      "Entri \"غاية الاختصار\" (Ghayah al-Ikhtisar) — mencantumkan daftar panjang syarah atas Matn Abi Syuja', termasuk Kifayah al-Akhyar dan Fath al-Qarib.",
    pdfUrl: "https://archive.org/details/kzakf01",
    pdfLabel: "Unduh PDF (Archive.org · Mu'assasah al-Furqan)",
  },
  {
    id: "mawsuah-kuwaitiyyah",
    category: "Ensiklopedia Fikih",
    titleLatin: "Al-Mawsu'ah al-Fiqhiyyah al-Kuwaitiyyah",
    titleArabic: "الموسوعة الفقهية الكويتية",
    author: "Kementerian Wakaf dan Urusan Islam Kuwait",
    edition: "Wizarat al-Awqaf wa al-Syu'un al-Islamiyyah, Kuwait (45 jilid).",
    purpose:
      "Ensiklopedia fikih tematik lintas empat mazhab yang disusun secara alfabetis. Titik awal tercepat untuk membandingkan istilah, syarat, macam, dan kafarat nazar sebelum masuk ke kitab klasik.",
    howToUse: [
      "Cari entri sesuai alfabet Arab istilah fikih: huruf Nun untuk النذر (al-nadhr) dan huruf Kaf untuk كفارة (kaffarah).",
      "Baca sub-poin التعريف (definisi), الألفاظ ذات الصلة (istilah terkait seperti al-yamin dan al-wa'd), dan الحكم التكليفي (hukum).",
      "Manfaatkan catatan kaki bernomor untuk langsung menuju jilid dan halaman kitab klasik seperti al-Majmu', al-Mughni, dan Radd al-Muhtar.",
      "Bandingkan pula entri الأيمان (sumpah) untuk memahami kaitan nazar lujaj dengan kafarat sumpah.",
    ],
    exampleEntry:
      "Entri \"نذر\" (Nadhr) pada jilid 40 — memetakan pengertian, hukum, rukun, macam-macam, tata cara pemenuhan, hingga perbedaan mazhab soal kafarat.",
    pdfUrl: "https://archive.org/details/mfk36_201912",
    pdfLabel: "Unduh PDF (Archive.org · Ensiklopedia Kuwait)",
  },
  {
    id: "lisan-al-arab",
    category: "Kamus Bahasa Arab",
    titleLatin: "Lisan al-Arab",
    titleArabic: "لسان العرب",
    author: "Jamaluddin Muhammad bin Mukarram Ibn Manzur (w. 711 H / 1311 M)",
    edition: "Dar al-Ma'arif, Kairo (edisi terindeks di Archive.org).",
    purpose:
      "Kamus induk bahasa Arab klasik untuk memastikan makna akar kata (tsulatsi mujarrad) dari istilah-istilah inti tema ini: n-dz-r (نذر), w-f-y (وفي), y-m-n (يمن), dan k-f-r (كفر).",
    howToUse: [
      "Ubah istilah ke bentuk akar kata tiga huruf: النذر → نذر, الوفاء → وفي, الكفارة → كفر.",
      "Pada edisi klasik berbasis qafiyah, cari menurut huruf terakhir (bab) lalu huruf pertama (fashl); pada edisi modern Dar al-Ma'arif cukup cari dari huruf pertama.",
      "Bedakan antara makna dasar bahasa (lughatan), penggunaan dalam Al-Qur'an dan hadis, serta syair Arab klasik.",
      "Sandangkan temuan makna bahasa dengan definisi istilah fikih pada al-Mawsu'ah al-Fiqhiyyah.",
    ],
    exampleEntry:
      "Akar kata \"ن ذ ر\" — menjelaskan relasi antara arti nadzar (janji mengikat diri), indzar (peringatan), dan nadzir (pemberi peringatan).",
    pdfUrl: "https://archive.org/details/lisan-al-arab",
    pdfLabel: "Unduh PDF (Archive.org · Dar al-Ma'arif)",
  },
];
