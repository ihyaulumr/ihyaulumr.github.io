/* =====================================================================
   DATA.JS  —  SEMUA ISI WEBSITE ADA DI SINI
   =====================================================================
   Mau ganti teks, proyek, skill, atau kontak? Cukup edit file ini.
   Cari tanda  ✏️ EDIT  dengan Ctrl+F.

   Aturan penting:
   - Teks harus di dalam tanda kutip "..."
   - Setiap item dipisahkan koma ,
   ===================================================================== */


/* ============ ✏️ EDIT: PROFIL & KONTAK ============ */
const PROFIL = {
  nama: "Ihya Ulumuddin Rizal",
  peran: "Interior Design Student & Creative Freelancer",
  lokasi: "Surabaya, Jawa Timur",
  bio: "Mahasiswa Desain Interior sekaligus pekerja kreatif lepas dengan latar belakang kuat di desain grafis, fotografi, dan videografi. Terampil dalam drafting CAD 2D dan visualisasi interior 3D, serta antusias menerjemahkan konsep ruang dan narasi budaya menjadi visual yang fungsional dan menarik.",
  status: "Terbuka untuk magang & kolaborasi 2027",
  pendidikan: "S.Ds Desain Interior — UPN “Veteran” Jawa Timur",
  email: "ihyaulumuddinrizal2112@gmail.com",
  // ✏️ EDIT: link Google Drive. Kalau dikosongkan "", tombolnya tidak aktif / disembunyikan.
  pdf: "https://drive.google.com/drive/folders/1dVflcCOfJYAG-Hqddv3Nq7-ezIRlqkEZ?usp=sharing",   // Portfolio PDF
  cv: "https://drive.google.com/file/d/1kg9OZHhfoD1oUd4mRLBh2B65ckws9pwG/view?usp=sharing",     // CV
  creative: "",   // ✏️ Portofolio PDF Creative Work (masih On Going): tempel link di sini kalau sudah jadi
};

/* ============ ✏️ EDIT: ID CARD (depan & belakang) ============ */
const KARTU = {
  foto: "assets/img/foto-idcard.webp",   // ganti file ini untuk ganti foto (rasio ±4:5)
  jabatan: "Interior Designer & Creative Work",
  pendidikan: "Universitas Pembangunan Nasional “Veteran” Jawa Timur. Bachelor of Design (S.Ds) — Interior Design, Faculty of Architecture and Design (Completed 5th Semester)",
  lokasi: "Samarinda, Palaran",
};

/* ============ ✏️ EDIT: MEDIA SOSIAL ============
   CEK LINK-nya. Link Instagram & TikTok dibuat dari username di PDF.
   LinkedIn & Behance belum ada link: isi bagian url "". */
const SOSIAL = [
  { nama: "Instagram", akun: "ihyaulum.r",            url: "https://www.instagram.com/ihyaulum.r/" },
  { nama: "TikTok",    akun: "ihyaulum.r",            url: "https://www.tiktok.com/@ihyaulum.r" },
  { nama: "LinkedIn",  akun: "Ihya Ulumuddin Rizal",  url: "https://www.linkedin.com/in/ihya-ulumuddin-rizal-237013326/" },
  { nama: "Pinterest",   akun: "Ihyaulumr",  url: "https://id.pinterest.com/ihyaulumr/" },
];


/* ============ ✏️ EDIT: PENGALAMAN & PRESTASI ============ */
const PENGALAMAN = [
  { tahun: "2026",        judul: "Penulis Jurnal — Jurnal Abdi Insani (Vol. 13, No. 4)", ket: "Co-author: Peningkatan Kesadaran Postur dan Ukuran Tubuh Anak Sekolah Dasar. DOI 10.29303/abdiinsani.v13i4.3646" },
  { tahun: "2026",        judul: "COMPOSITION 4 — HIMADISKA ISI Surakarta", ket: "Peserta, Tim The Srit — EMPERAN Sustainable Coffee Shop" },
  { tahun: "2026",        judul: "Pasar Pabean Research Initiative", ket: "Sensory mapping & desain stan (Lemari Bawang Neoculty & Lemari Ikan Culfactory)" },
  { tahun: "2026",        judul: "Photography Course Magazine", ket: "Editorial & kompilasi kurasi" },
  { tahun: "2025",        judul: "Pembicara — SD Hang Tuah 7 Surabaya", ket: "Edukasi antropometri & ergonomi berbasis praktik" },
  { tahun: "2024 – 2026", judul: "Pengurus HIMA Jagavastha (HMDI)", ket: "Organizational Officer" },
  { tahun: "2023",        judul: "Sertifikat Kompetensi KKNI Level 3 Desain Grafis", ket: "LSK-TIK — Peserta Terbaik" },
];


/* ============ ✏️ EDIT: SKILL ============
   level: "Ahli" | "Mahir" | "Menengah" */
const SKILL = [
  { kategori: "Desain Interior", item: [
    ["AutoCAD", "Mahir"], ["SketchUp", "Mahir"], ["Enscape", "Menengah"], ["Rayon.design", "Menengah"] ] },
  { kategori: "Desain Visual", item: [
    ["Adobe Photoshop", "Ahli"], ["Adobe Illustrator", "Menengah"], ["Affinity Designer", "Mahir"], ["Figma", "Mahir"] ] },
  { kategori: "Foto & Video", item: [
    ["Adobe Premiere", "Menengah"], ["CapCut", "Ahli"], ["Fotografi & Videografi", "Ahli"] ] },
];


/* ============ ✏️ EDIT: PROYEK ============
   MENAMBAH PROYEK BARU:
   1. Buat folder assets/img/nama-proyek/ berisi 01.webp, 02.webp, ...
   2. Salin blok CONTOH di bawah, tempel SEBELUM tanda  ];  di paling bawah.
   3. Ubah isinya. Terowongan, Index, dan daftar 3D otomatis bertambah.

   CONTOH:
   {
     judul: "Nama Proyek",
     sub: "Sub judul",
     kategori: "Interior Design",
     warna: "#2F7BD9",     // warna dominan: dipakai di folder, popup & tombol
     deskripsi: "Cerita singkat proyek.",
     detail: { "Tim": "...", "Pembimbing": "..." },
     galeri: galeri("nama-proyek", 5),   // gambar 01 = sampul
     pdf2d: "",            // link Google Drive gambar kerja (2D PDF VIEW)
     poster: "",           // link Google Drive poster
     model3d: "",          // contoh: "assets/models/nama.glb"
     embed3d: "",          // ATAU link viewer online (Sketchfab, dll.)
   },

   LINK GOOGLE DRIVE: klik kanan file > Bagikan > "Siapa saja yang memiliki link",
   lalu salin link ke dalam tanda kutip. Kalau kosong, tombol bertuliskan "segera".
   3D: kalau model3d & embed3d kosong, tampil "3D model coming soon". */

// Pembantu: galeri("kayona", 7) -> assets/img/kayona/01.webp ... 07.webp
const galeri = (folder, jumlah) =>
  Array.from({ length: jumlah }, (_, i) => `assets/img/${folder}/${String(i + 1).padStart(2, "0")}.webp`);

const PROYEK = [
  {
    judul: "Kayona",
    sub: "Partisi Berkelanjutan",
    kategori: "Furniture Design",
    warna: "#D99A2B",
    deskripsi: "Partisi ruang berbahan bambu dan material daur ulang yang berakar pada filosofi hidup orang Jawa. Memadukan sambungan bambu tradisional dan tali rami dengan 4 lapis simbol: 11 lonceng bambu (Tembang Macapat), ornamen Kayon yang dapat diputar sekaligus menjadi gantungan, lukisan bunga Wijaya Kusuma, dan kantong kain bermotif terinspirasi Nrimo ing Pandum.",
    detail: {
      "Tim": "Ihya Ulumuddin Rizal & Tina Kusumastuti",
      "Pembimbing": "Nabila Anindya W., S.Ds., M.Ds. & Desita Rizky Amelia K., S.T., M.Ds.",
      "Dimensi": "1527,6 × 1750 mm",
      "Material": "Bambu petung, apus & jalu, kayu pinus, kain kanvas, kain bekas, tali rami, semen putih, plastik daur ulang",
    },
    galeri: galeri("kayona", 7),
    pdf2d: "https://drive.google.com/file/d/1rhYFVN0V--DXIlOEqXM1p4K6bQhphH3q/view?usp=sharing",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/1PA5Dj6QFGqi6XhTqyBVhov_KP3f3u3FQ/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "",   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
  {
    judul: "Aquarium",
    sub: "Romantic Dinner Restaurant",
    kategori: "Interior Design / Psikologi Desain",
    warna: "#2F7BD9",
    deskripsi: "Restoran makan malam romantis yang memadukan nuansa cozy dan luxury berbasis psikologi lingkungan. Akuarium besar sebagai pusat biophilic design, spotlight hangat 2700K, lampu plafon abstrak bertema karang, aksen LED biru, material peredam akustik, serta zonasi meja dua orang dengan dinding cermin.",
    detail: {
      "Tim": "Ihya Ulumuddin Rizal & Tina Kusumastuti",
      "Pembimbing": "Ratna Andriani Nastiti, S.T., M.Ds. & Hardina Atsilia Qurbah, S.Ds., M.Ds.",
      "Warna & Material": "Biru laut, maroon, emas, kayu, marmer, kain, kaca/cermin",
    },
    galeri: galeri("aquarium", 5),
    pdf2d: "",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/1MXhNJpN79VFdd3h-4QnPmHVR5IfZcDQ-/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "",   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
  {
    judul: "Retroin Studio",
    sub: "Studio Foto Tematik & Hunian",
    kategori: "Interior Design / Home Business",
    warna: "#E2562B",
    deskripsi: "Bangunan dua lantai yang menggabungkan hunian keluarga dengan studio foto tematik di Surabaya. Dengan konsep “Body and Soul”, gaya Industrial menjadi badan (beton ekspos, bata, baja hitam) dan gaya Retro menjadi jiwa (mustard, terakota, teal, furnitur lengkung, mural grafis). Studio publik di lantai 1 dipisahkan jelas dari hunian di lantai 2.",
    detail: {
      "Desainer": "Ihya Ulumuddin Rizal",
      "Pembimbing": "Nadhila Widyanti, S.T., M.Ds.",
      "Luas / Grid": "21.658 × 9.878 mm (2 lantai)",
      "Lantai 1": "Carport, teras, kasir, ruang tunggu, studio foto, make-up, wardrobe, pantry, taman",
      "Lantai 2": "Ruang keluarga, makan, dapur, kamar utama, 2 kamar anak, mushola",
    },
    galeri: galeri("retroin", 12),
    pdf2d: "https://drive.google.com/file/d/1DcltXRZBEbCAQBW32YycGUf99qddw1L6/view?usp=sharing",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/1mADM750qw40xBxhyi8J3_MIExt8OdwSp/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "",   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
  {
    judul: "Emperan",
    sub: "Mampir, Srawung, Sumeleh",
    kategori: "Coffee Shop / Kompetisi",
    warna: "#C2452D",
    deskripsi: "Coffee shop berkelanjutan yang merespons kafe modern yang berubah menjadi ruang kerja penghasil limbah. Berakar pada budaya jagongan Jawa yang egaliter dan filosofi emperan, ruang ini memakai bio-leather batang pisang, meja plastik HDPE daur ulang (Robries), OSB, dan anyaman rotan.",
    detail: {
      "Tim": "Ihya Ulumuddin Rizal & R. Jaler Anggerjundha D. (The Srit)",
      "Kompetisi": "COMPOSITION 4 — HIMADISKA ISI Surakarta",
      "Zonasi": "Kasir & bar, area makan, outdoor, toilet",
      "Render": "R. Jaler Anggerjundha D.",
    },
    galeri: galeri("emperan", 8),
    pdf2d: "https://drive.google.com/file/d/1ildaeq-wo2fwl5btklRl_gJZv2mipXOd/view?usp=sharing",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/18DdOjQRsKx5XWvo79loEL1Jbo52-0WZw/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "",   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
  {
    judul: "Veina",
    sub: "Organic Form. Interactive Glow.",
    kategori: "Lighting Design",
    warna: "#E8A23A",
    deskripsi: "Perencanaan pencahayaan kafe Mid-Century Eropa sekaligus lampu dinding custom. Terinspirasi urat daun, bentuknya menyerupai daun terlipat dengan tekstur rusuk vertikal. Ditenagai dua LED HPL 5W (2700K) dengan mekanisme kaca cembung untuk mengatur sebaran cahaya. Denah pencahayaan kafe terbagi dalam 17 sirkuit.",
    detail: {
      "Tim": "Ihya Ulumuddin Rizal & R. Jaler Anggerjundha D.",
      "Dosen": "Astrini Hadina Hasya, S.T., M.Ars.",
      "Luas Kafe": "18.556 × 14.077 mm",
      "Tinggi Lampu": "255 mm",
      "Render": "R. Jaler Anggerjundha D.",
    },
    galeri: galeri("veina", 8),
    pdf2d: "https://drive.google.com/file/d/1TPwjYv3_1V-D69alyshpXdgyFSDUgHVK/view?usp=sharing",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/1EgvcllQ0C1iOpYMqN1o5bWeAledXbl8C/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "assets/models/veina.glb",

    /* ✏️ EDIT: fitur interaktif 3D (tombol lampu, titik penjelasan, X-Ray, Urai)
       - mesh  : nomor bagian di dalam file .glb (kalau model diekspor ulang, cek lagi)
       - urai  : arah geser saat mode Urai [kanan, atas, depan]
       - titik : (opsional) posisi titik angka, 0..1 dari ukuran model
       - dalam : true = otomatis X-Ray saat bagian ini dipilih */
    interaktif: {
      intro: "Lampu dinding dengan bentuk menyerupai daun terlipat. Nyalakan lampunya, atau pilih nomor untuk mengenal tiap bagian.",
      warnaCahaya: "#ffac52",     // hangat, setara ±2700K
      cangkang: [14],
      lensa: [5, 10],
      bagian: [
        { nama: "Cangkang Luar", mesh: [14], urai: [-.5, 0, .1], titik: [.5, .9, .95],
          ket: "Terinspirasi urat daun (vein) yang menopang dan memberi nutrisi. Bentuknya seperti daun terlipat dengan konsep tekstur rusuk vertikal. Tinggi 255 mm." },
        { nama: "Optik Atas", mesh: [8, 9, 10], urai: [0, .22, 0], dalam: true,
          ket: "LED HPL 5W dengan cahaya hangat 2700K. Kaca cembung mengatur sebaran cahaya yang memancar ke atas." },
        { nama: "Optik Bawah", mesh: [3, 4, 5], urai: [0, -.22, 0], dalam: true,
          ket: "Unit optik kedua yang menyorot ke bawah, sehingga dinding mendapat cahaya dari dua arah." },
        { nama: "Ruang Komponen", mesh: [6, 11, 13], urai: [0, 0, 0], dalam: true,
          ket: "Bagian tengah yang menopang kedua unit optik. Dua LED dirangkai seri dengan modul step-up MT3608." },
        { nama: "Pengatur Samping", mesh: [7, 12], urai: [.3, 0, 0],
          ket: "Komponen di sisi lampu yang berhubungan dengan mekanisme pengatur sebaran cahaya." },
        { nama: "Bracket & Sekrup", mesh: [0, 1, 2], urai: [0, 0, -.35], titik: [.5, .08, .3],
          ket: "Dudukan dinding yang bisa dilepas, dikencangkan dengan dua sekrup. Konstruksi modular memudahkan pemasangan dan perawatan." },
      ],
    },   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
  {
    judul: "MIFX Surabaya",
    sub: "Warm Tropical Minimalist Workspace",
    kategori: "Commercial / Workspace",
    warna: "#3F8F5B",
    deskripsi: "Interior kantor cabang PT. Monex Investindo Futures. Konsep Warm Tropical Minimalist & Biophilic menyeimbangkan citra korporat yang terang dan premium dengan suasana yang ramah. Sorotan utama: meja resepsionis lengkung custom, eksplorasi material plafon dan dinding, serta zonasi jelas antara area klien dan area privat.",
    detail: {
      "Desainer": "Ihya Ulumuddin Rizal",
      "Lokasi": "Intiland Tower Lt. 3, Surabaya",
      "Mata Kuliah": "Studio Desain Interior, Semester 5",
      "Zonasi": "Resepsionis, ruang tunggu, konsultasi, data analyst, direktur, service",
    },
    galeri: galeri("mifx", 10),
    pdf2d: "https://drive.google.com/file/d/197pZYYHbD8IjqrGLkjzKkzJmOFU-4Yfh/view?usp=sharing",     // ✏️ link Google Drive 2D PDF
    poster: "https://drive.google.com/file/d/1BPA3VPrfbohsvEqjxRyypP_ne4k7gUlk/view?usp=sharing",    // ✏️ link Google Drive poster
    model3d: "",   // ✏️ file .glb di assets/models/
    embed3d: "",   // ✏️ atau link viewer 3D online
  },
];
