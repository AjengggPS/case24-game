# CASE:24 v2.0 — Perbaikan bug, sinematik baru, dan kode yang dipecah

Paket ini adalah game lengkap mandiri. Jangan menimpa folder lama. Ekstrak ke folder baru, buka folder yang berisi package.json di VS Code. Database dan konfigurasi publik Supabase yang sudah dibuat tetap dipakai. Tidak perlu npm install.

## Jalankan game
1. Simpan progres versi lama ke cloud jika diperlukan. Hentikan server lama dengan Ctrl+C.
2. Buka folder versi baru di VS Code. Jalankan `npm test`, kemudian `npm run dev`. Buka http://localhost:5173/ dan tekan Ctrl+F5.
3. Aktifkan suara, pilih Kasus Baru, lalu konfirmasi. Kasus Baru mereset progres lokal akun aktif; simpanan cloud tidak ditimpa sampai kamu memilih menyimpan.
4. Opening sekarang sinematik ±30 detik (bisa dilewati kapan saja lewat tombol "Lewati opening"). Setelah itu, tunggu notifikasi ponsel dinas, buka pesan suara Hadi, lanjutkan dialog hingga selesai, lalu buka NOVA OS. Klik email prioritas dan lampirannya untuk mulai penyelidikan.
5. Klik tombol "Tanya NOVA" untuk petunjuk tahap ini, penjelasan istilah, dan jalan pintas ke Jurnal (materi serta riwayat percakapan yang sudah ditemui). Dock di kiri cuma menampilkan aplikasi yang sudah pernah dibuka, bukan semuanya sekaligus. Pada Level 2, cocokkan JFIF dengan referensi JPEG, isi empat byte (atau gunakan tombol referensi), buka foto, lalu catat bukti. Simulasi tidak mengubah file asli.

## Baru di v2.0 (lihat commit per fase untuk detail lengkap)
- 6 bug yang sudah terbukti diperbaiki: checkpoint yang bisa mundur, timer tahap upload yang mati saat diulang atau bisa diakali dengan keluar-masuk menu, perintah terminal yang terlalu kaku soal huruf besar/kecil dan spasi, beberapa puzzle yang bisa lolos tanpa benar-benar dikerjakan (chat, CCTV, audio, kesimpulan), dan pilihan karantina yang sekarang benar-benar berarti.
- Layar utama disederhanakan: dock hanya menampilkan aplikasi yang sudah dibuka, bantuan/istilah/jurnal digabung jadi satu tombol "Tanya NOVA", tombol Akun yang dobel di menu dihapus.
- Layar laptop (1366×768 ke atas): tahap yang isinya panjang (kartu kasus, klasifikasi, chat, papan bukti, HEX) sekarang scroll di dalam panelnya sendiri. Layar HP (390×844 ke bawah): puzzle tampil duluan di layar pertama, bukan ketutup panel sisi.
- Opening diganti sinematik ±30 detik yang bisa dilewati kapan saja (rekaman terakhir Mira, gudang, panggilan tak terjawab, lalu judul). Masih pakai gambar diam + animasi CSS sebagai penanda sementara, ditandai jelas di layar — lihat `docs/daftar-pengambilan-gambar.md` untuk video asli yang masih dibutuhkan.
- Dialog Aris, NOVA, dan Hadi sekarang pakai suara AI (ElevenLabs Voice Design), bukan suara robotic bawaan browser lagi. `docs/naskah-rekaman-suara.md` menyimpan naskah lengkapnya (satu kalimat = satu nama file) sebagai opsi kalau suatu saat mau diganti rekaman aktor sungguhan.
- Kode `src/game.js` yang dulu satu file besar sekarang dipecah jadi `src/data.js` (data & naskah), `src/engine.js` (mesin game), `src/stages.js` (isi tiap tahap), `src/app.js` (pemasangan akhir) — tanpa mengubah format simpanan, jadi progres lama tetap kebaca.
- Tes regresi otomatis per bug: `npm run test:e2e` (lihat bagian Pengujian di bawah).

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

## Pengujian
- `npm test`: cek sintaks semua file JS (cepat, tanpa browser).
- `npm run test:e2e`: tes regresi Playwright, satu per bug yang diperbaiki di v2.0 (lihat `tests/e2e.mjs`). Perlu Chromium + Playwright terpasang (`npm i -D playwright && npx playwright install chromium` kalau belum ada).
- Playthrough penuh dari opening sampai Ending A, lewat setiap tahap secara nyata (bukan rekayasa save), sudah diverifikasi lewat Playwright di 1366×768; Ending B diverifikasi terpisah (lewat timeout sungguhan pada tes timer, dan tampilan layarnya dicek langsung). Alur dasar (menu → email → hash) juga dicek di ukuran HP 390×844.
- Belum diuji: perangkat fisik sungguhan (semua pengujian di atas pakai Chromium headless dengan ukuran layar yang disamakan), dan simpan/muat cloud serta papan skor ke Supabase asli (perlu akun uji dan izin eksplisit sebelum dijalankan).

## Batas pengujian dan aset
- 30 layar dapat dirender pada harness Chromium (kode/aset dimuat inline karena navigasi lokal dibatasi). Alur penugasan → email → hash, jalur salah/benar HEX, serta pemutaran klip MP3 lokal diperiksa. Login tautan email (permintaan), profil tamu, papan skor diuji dengan API simulasi. Belum diuji ke Supabase asli. Tidak ada perubahan langsung pada Supabase.
- Dialog 60 MP3 sekarang pakai suara AI (ElevenLabs Voice Design) dengan karakter suara berbeda per tokoh (Aris, Hadi, NOVA), bukan rekaman aktor dan bukan suara robotic bawaan browser lagi. Kalau suatu saat mau ganti ke rekaman aktor sungguhan, naskahnya sudah disiapkan di `docs/naskah-rekaman-suara.md` — nama file sama persis, tinggal ditimpa. Foto/CCTV/alat adalah ilustrasi atau simulasi edukatif; waveform noise gate masih simulasi. Video (opening, kedua ending) masih penanda sementara (gambar diam + CSS), lihat `docs/daftar-pengambilan-gambar.md`.
- File SQL 03 perlu dijalankan untuk fungsi papan skor. Verifikasi keamanan, hasil pengiriman data, email, serta seluruh gameplay sebelum rilis kepada mitra.
