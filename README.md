Utama Future Academy — Official Landing Page

Website profil resmi dan halaman pendaftaran (landing page) untuk Utama Future Academy, lembaga bimbingan belajar dan akademi persiapan seleksi Akpol, Akmil, Sekolah Kedinasan, CPNS, serta pendalaman akademik umum.

✨ Fitur Utama

Identitas Visual & Logo Custom SVG

Mengusung palet warna Navy Blue (#0F223D) dan Emas (#D99B26) yang berwibawa.

Menggunakan ikon perisai, bintang, dan buku terbuka berbasis SVG murni sehingga tetap tajam di berbagai ukuran layar tanpa pecah.

Filter Program Belajar Interaktif

Pengunjung dapat berpindah kategori program secara instan tanpa memuat ulang halaman:

TNI & Polri: Persiapan Akpol, Akmil, Bintara, hingga klinik akademik & psikotes.

Sekolah Kedinasan & CPNS: Bimbingan SKD (TWK, TIU, TKP) berbasis sistem CAT.

Akademik & Privat Umum: Pendalaman Eksakta SMA (Matematika, Fisika, Kimia), UTBK-SNBT, dan Les Privat 1-on-1.

Perbandingan Skema / Paket Belajar

Menampilkan pilihan Paket Reguler, Paket Intensif Fokus, dan Paket Privat 1-on-1 secara terstruktur.

Integrasi Pendaftaran Cepat ke WhatsApp

Dilengkapi modal interaktif yang otomatis menyusun format pesan pendaftaran berdasarkan nama calon siswa, program yang dipilih, dan metode belajar (Offline Bandung / Online Nasional).

Desain Responsif (Mobile-First)

Optimal dibuka melalui smartphone, tablet, maupun desktop tanpa perlu proses build yang rumit (single-file HTML).

🛠️ Teknologi yang Digunakan

HTML5 Semantic Structure

Tailwind CSS (via CDN) — Untuk styling responsif dan kustomisasi warna merek.

Google Fonts — Plus Jakarta Sans (Heading) & Inter (Body text).

Lucide Icons — Ikon antarmuka modern yang ringan.

Vanilla JavaScript — Menangani filter kategori program, akordeon FAQ, menu navigasi mobile, dan generator tautan WhatsApp.

⚙️ Panduan Konfigurasi Cepat

Sebelum website dipublikasikan, pastikan untuk memperbarui kontak dan informasi operasional di dalam file index.html:

1. Mengganti Nomor WhatsApp Admin

Buka file index.html, cari baris kode JavaScript di bagian bawah (sekitar baris 590), dan ubah nilai variabel ADMIN_WA_NUMBER menggunakan format kode negara 62 (tanpa tanda + atau spasi):

// Ganti dengan nomor WhatsApp resmi admin Utama Future Academy
const ADMIN_WA_NUMBER = '6281234567890'; 


2. Menyesuaikan Informasi Kontak & Alamat (Footer)

Cari bagian <!-- 7. FOOTER --> di dalam index.html untuk menyesuaikan:

Alamat lengkap pusat operasional.

Jam layanan admin.

Alamat email dan tautan media sosial (Instagram / YouTube).

🚀 Cara Publikasi (Deploy Gratis)

Karena seluruh website dibangun dalam satu file (index.html), Anda dapat langsung menghostingnya secara gratis menggunakan:

GitHub Pages:

Unggah file index.html dan README.md ke repositori GitHub.

Masuk ke menu Settings > Pages.

Pada bagian Branch, pilih main dan folder / (root), lalu klik Save.

Vercel / Netlify:

Hubungkan repositori GitHub atau cukup drag-and-drop folder proyek ke dasbor Netlify/Vercel untuk langsung mendapatkan domain publik.

© Utama Future Academy — Wujudkan Langkah Pasti Menuju Masa Depan Gemilang.
