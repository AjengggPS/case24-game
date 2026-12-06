# CASE:24 v1.4 — Cerita, dialog suara, NOVA dan backend

Paket ini adalah game lengkap mandiri. Jangan menimpa folder lama. Ekstrak ke folder baru (mis. D:\CASE24-v14), buka folder yang berisi package.json di VS Code. Database dan konfigurasi publik Supabase yang sudah dibuat tetap dipakai. Tidak perlu npm install.

## Jalankan game
1. Simpan progres versi lama ke cloud jika diperlukan. Hentikan server lama dengan Ctrl+C.
2. Buka folder versi baru di VS Code. Jalankan `npm test`, kemudian `npm run dev`. Buka http://localhost:5173/ dan tekan Ctrl+F5.
3. Aktifkan suara, pilih Kasus Baru, lalu konfirmasi. Kasus Baru mereset progres lokal akun aktif; simpanan cloud tidak ditimpa sampai kamu memilih menyimpan.
4. Setelah dialog Aris, tunggu notifikasi ponsel dinas. Buka pesan suara Hadi, lanjutkan dialog hingga selesai, lalu buka NOVA OS. Klik email prioritas dan lampirannya untuk mulai penyelidikan. Tombol Lewati dialog tetap memajukan penugasan. Dialog dapat diputar ulang; pengaturan volume Dialog karakter terpisah dari musik dan efek.
5. Klik avatar NOVA untuk bantuan kontekstual, atau Apa artinya? untuk pengertian dan langkah praktik. Jurnal menyimpan materi dan riwayat percakapan yang sudah ditemui. Pada Level 2, cocokkan JFIF dengan referensi JPEG, isi empat byte (atau gunakan tombol referensi), buka foto, lalu catat bukti. Simulasi tidak mengubah file asli.

## Baru di v1.5: Istilah Baru
Saat istilah forensik pertama kali muncul (hash, disk image, IP privat, dll.), kartu "Istilah Baru" tampil sekali: ilustrasi animasi, kartu "Ibaratnya" yang bisa dibalik, Coba sendiri, dan Cek cepat. Bisa dilewati dengan Esc. Semua kartu tersimpan di Jurnal › Kamus. Matikan/nyalakan di Pengaturan. Detail: `docs/istilah-baru/README.md`.

## Supabase yang sudah ada
- Jangan menjalankan ulang schema.sql atau 02_database_tambahan.sql jika sudah berhasil dibuat. Jangan menghapus data.
- Untuk papan skor latihan online, jalankan isi `supabase/03_papan_skor_online.sql` di query baru pada SQL Editor. Fungsi ini mengembalikan nickname/skor/durasi pemain yang memilih tampil; tidak mengembalikan UUID/email. Skor berasal dari browser, bukan nilai resmi atau hasil anti-cheat.
- Authentication: Email provider, Allow new users to sign up, Allow anonymous sign-ins aktif. Confirm email tetap aktif. URL Configuration: Site URL http://localhost:5173 dan Redirect URLs http://localhost:5173/. Tautan email/reset mungkin memerlukan SMTP sendiri untuk penggunaan publik.
- Akun & Cloud Save menyediakan tamu bernama, tautan email, daftar dan masuk email/password, edit nickname, logout, simpan dan muat progres. Penyimpanan cloud manual. Akun tamu tidak dapat dipulihkan jika sesi hilang. Akun baru terpisah dari tamu.
- Untuk papan skor: masuk, edit profil, aktifkan tampil di papan skor, selesaikan level, simpan progres & hasil belajar ke cloud, lalu buka Papan Skor. Pilih filter per level atau total tiga level. Belum ada skor terverifikasi di server.
- config.js sudah berisi URL dan publishable key yang sebelumnya diberikan. Jangan memasukkan secret key/service_role/password.

## Deployment (setelah pengujian lokal)
`npm run build` menghasilkan dist/. Vercel: Framework Other, Build Command npm run build, Output Directory dist. Gunakan repository sendiri dan atur Site URL/Redirect URLs ke domain HTTPS deployment. Local storage localhost tidak ikut pindah ke domain baru; akun permanen dapat masuk kembali dan memuat cloud.

## Batas pengujian dan aset
- 30 layar dapat dirender pada harness Chromium (kode/aset dimuat inline karena navigasi lokal dibatasi). Alur penugasan → email → hash, jalur salah/benar HEX, serta pemutaran klip MP3 lokal diperiksa. Login tautan email (permintaan), profil tamu, papan skor diuji dengan API simulasi. Belum diuji ke Supabase asli atau playthrough semua puzzle secara berurutan. Tidak ada perubahan langsung pada Supabase.
- Dialog 60 MP3 sintetis bahasa Indonesia dengan karakter suara berbeda, bukan rekaman aktor. Foto/CCTV/alat adalah ilustrasi atau simulasi edukatif; waveform noise gate masih simulasi. Versi ini mempertahankan 30 layar dan fungsi v1.2/v1.3, bukan port satu-banding-satu seluruh detail dari proyek React awal.
- File SQL 03 perlu dijalankan untuk fungsi papan skor. Verifikasi keamanan, hasil pengiriman data, email, serta seluruh gameplay sebelum rilis kepada mitra.
