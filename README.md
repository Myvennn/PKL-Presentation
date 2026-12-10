# PKL Presentation

Website presentasi Praktik Kerja Lapangan (PKL) statis yang dibangun menggunakan **HTML5**, **CSS3 (Vanilla CSS)**, dan **JavaScript** murni tanpa framework eksternal.

- **Peserta PKL:** Vinno Stevano
- **Instansi / Perusahaan:** Red System
- **Periode PKL:** Juli – Desember 2026
- **Fokus Peran:** UI/UX Designer & Laravel Back-end Developer
- **Isi Repository:** Website presentasi (`index.html`, `style.css`, `script.js`) beserta aset gambar dan ikon di folder `assets/`.

---

## Daftar Isi

- [Struktur File Repository](#struktur-file-repository)
- [Fitur & Bagian Website](#fitur--bagian-website)
- [Ringkasan Poin Utama Presentasi](#ringkasan-poin-utama-presentasi)
  - [1. Latar Belakang](#1-latar-belakang)
  - [2. Proses & Pekerjaan Selama PKL](#2-proses--pekerjaan-selama-pkl)
  - [3. Hasil & Capaian](#3-hasil--capaian)
  - [4. Kesimpulan](#4-kesimpulan)
- [Cara Menjalankan Web Presentasi](#cara-menjalankan-web-presentasi)
- [Catatan Hak Cipta & Privasi Data](#catatan-hak-cipta--privasi-data)

---

## Struktur File Repository

```text
.
├── assets/
│   ├── icons/          # Ikon teknologi (HTML5, CSS3, JS, PHP, Laravel, Filament, VS Code, Laragon) & ikon UI SVG
│   └── images/         # Foto profil, banner Red System, foto CEO, dan mockup showcase proyek
├── .gitignore          # Daftar file sistem, editor, environment, dan log yang diabaikan Git
├── index.html          # Struktur semantik seluruh halaman presentasi PKL
├── style.css           # Stylesheet vanilla CSS3 (Flexbox, CSS Grid, & tata letak responsif)
├── script.js           # Skrip interaktif ringan (drawer mobile, scroll spy, & fade reveal halus)
└── README.md           # Dokumentasi repository
```

---

## Fitur & Bagian Website

1. **Home & Arc Navigation** — Navigasi berbentuk busur dengan pill chip modern, dua kartu preview karya, serta hero full-viewport yang langsung terlihat utuh saat halaman dibuka.
2. **Intern (`02 / INTERN`)** — Ringkasan peran dan pengalaman magang selama 6 bulan di Red System.
3. **Company (`Red System`)** — Banner penuh dengan daftar layanan, pernyataan misi, serta kartu profil CEO.
4. **Vision & Mission (`03 / Company`)** — Penjabaran visi dan 4 pilar misi (*Democratizing Technology*, *Digital Transformation*, *SaaS Products*, *Social Impact*) dalam grid 4 kolom bergaris tipis.
5. **Works (`04 / Works`)** — Showcase proyek asimetris untuk **Autaste (2026)** dan **HanYu Studio (2026)**.
6. **Tools** — Susunan 8 teknologi inti yang digunakan selama PKL.
7. **Footer** — Navigasi ringkas, tautan sosial (placeholder), dan wordmark penutup.

---

## Ringkasan Poin Utama Presentasi

### 1. Latar Belakang
Praktik Kerja Lapangan (PKL) dilaksanakan di **Red System**, perusahaan teknologi yang berfokus pada pemberdayaan UMKM melalui transformasi digital, inovasi produk SaaS, dan solusi aplikasi kustom. Program ini bertujuan menjembatani perancangan antarmuka (UI/UX) dengan implementasi back-end yang terstruktur.

### 2. Proses & Pekerjaan Selama PKL
Selama periode **Juli – Desember 2026**, kegiatan utama meliputi:
- **UI/UX Design:** Merancang wireframe, tampilan antarmuka web responsif, serta alur pengalaman pengguna.
- **Back-end & CMS Development:** Membangun logika aplikasi dengan **PHP** dan **Laravel**, serta panel manajemen konten menggunakan **Filament**.
- **Alur Kerja Pengembangan:** Menggunakan HTML5, CSS3, JavaScript, Visual Studio Code, dan Laragon.

### 3. Hasil & Capaian
- Mengembangkan **Autaste (2026)** — platform web restoran berbasis **Laravel** dan **Filament** dengan CMS yang terstruktur dan tampilan responsif.
- Berkontribusi pada pengembangan **HanYu Studio (2026)**.
- Membangun website presentasi PKL statis berbasis **HTML5, CSS3, dan JavaScript** yang responsif di desktop, tablet, dan mobile.

### 4. Kesimpulan
Pengalaman PKL selama 6 bulan di Red System memperkuat pemahaman praktis mengenai siklus pengembangan web secara menyeluruh—mulai dari perancangan UI/UX hingga implementasi back-end dan CMS berbasis Laravel—serta melatih kolaborasi di lingkungan kerja profesional.

---

## Cara Menjalankan Web Presentasi

1. Clone repository ini:
   ```bash
   git clone https://github.com/Myvennn/PKL-Presentation.git
   ```
2. Buka file `index.html` langsung di browser, atau jalankan menggunakan ekstensi **Live Server** di Visual Studio Code.

---

## Catatan Hak Cipta & Privasi Data

- Seluruh materi pada repository ini disusun khusus untuk tujuan **akademik dan presentasi PKL**.
- Nama, logo, dan profil **Red System** beserta produk yang disebutkan merupakan milik instansi/pemilik merek terkait.
- **Keamanan & Privasi:** Tidak ada nomor telepon, alamat email pribadi, alamat rumah, akun media sosial asli, kredensial, token API, file `.env`, basis data internal, maupun source code rahasia perusahaan yang disertakan pada halaman web maupun di dalam source code (*Inspect Element*). Tautan sosial hanya menggunakan placeholder (`#`) dan seluruh tampilan proyek berupa *mockup* visual untuk showcase.
