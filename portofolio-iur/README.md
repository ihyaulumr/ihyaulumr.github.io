# Portofolio Web — Ihyaulum.r Project

## Cara membuka di VSCode
1. Ekstrak zip, lalu di VSCode: **File → Open Folder** → pilih `portofolio-iur`.
2. Pasang ekstensi **Live Server** (VSCode akan menawarkan otomatis).
3. Klik kanan `index.html` → **Open with Live Server**. Halaman ikut refresh setiap kamu menyimpan.
   (Klik dua kali `index.html` juga bisa.)

## Mau edit apa, buka file mana
| Yang ingin diubah | File |
|---|---|
| Nama, bio, email, sosmed, skill, pengalaman, proyek | `js/data.js` |
| Judul hero, kalimat penutup, susunan bagian | `index.html` |
| Warna & font | `css/style.css` bagian [1] |
| Teks pita kuning | `js/app.js` |
| Kekuatan parallax | `js/parallax.js` |
| Kecepatan / jarak terowongan proyek | `js/tunnel.js` |
| ID card (foto, jabatan, pendidikan, lokasi) | `js/data.js` bagian KARTU |
| Link PDF/poster & file 3D | `js/data.js`, tiap proyek |
| Penampil 3D | `js/viewer3d.js` |
| Loading screen | `css/loader.css`, `js/loader.js` |

Cari tanda **✏️ EDIT** (Ctrl+Shift+F) untuk menemukan titik yang aman diubah.

## Menambah proyek
1. Buat folder `assets/img/nama-proyek/` berisi `01.webp`, `02.webp`, ... (01 = sampul).
2. Di `js/data.js`, salin satu blok proyek, ubah isinya, lalu `galeri: galeri("nama-proyek", jumlah_gambar)`.

## Memasukkan model 3D milikmu
1. Ekspor model ke **.glb** (tekstur ikut di dalam file).
2. Taruh di `assets/models/`.
3. Di `js/data.js`: `model3d: "assets/models/nama.glb",`
4. Buka lewat **Live Server** (klik dua kali `index.html` tidak bisa memuat file .glb).

Punya viewer online (Sketchfab, dll.)? Isi `embed3d` dengan link embed-nya.

## Fitur interaktif 3D (contoh: Veina)
Tombol lampu, titik penjelasan, X-Ray, dan Urai diatur di `js/data.js` bagian `interaktif`.
Teks penjelasan bebas diubah. Kodenya ada di `js/interaktif.js`.

## Link Portfolio PDF, CV & Creative Work
Ada di `js/data.js` bagian `PROFIL`: `pdf`, `cv`, `creative`.

## Link 2D PDF & Poster
Isi `pdf2d` dan `poster` dengan link Google Drive (akses: siapa saja yang memiliki link).

## Yang perlu kamu cek sebelum online
- Link Instagram & TikTok, serta link LinkedIn & Behance (masih kosong).
- Akses Google Drive: "Siapa saja yang memiliki link".
- Level skill (diambil dari PDF 2026).
- Izin menampilkan nama rekan tim, pembimbing, dan render.

## Publikasi ke GitHub Pages (ihyaulumr.github.io)
Simpan dulu cadangan situs lama. Lalu unggah **isi** folder ini (bukan foldernya) ke repo
`ihyaulumr.github.io`. `index.html` harus berada di paling atas repo.
