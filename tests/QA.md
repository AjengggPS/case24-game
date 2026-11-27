# Checklist QA manual
Gunakan mode normal untuk menguji alur dan penyimpanan. Catat aktual, status PASS/FAIL, dan screenshot bila error.

| ID | Langkah | Hasil yang diharapkan | Status |
|---|---|---|---|
| 01 | Nyalakan komputer | Opening boot, transisi menu, audio | Belum diuji |
| 02 | Klik Lewati Opening | Langsung menu | Belum diuji |
| 03 | Ubah slider musik, master, SFX; tes mute | Volume berubah dan mute bekerja | Belum diuji |
| 04 | Kasus Baru > prolog > email > lampiran > catat | Tahap email selesai | Belum diuji |
| 05 | Akses Level 3 dari awal | Akses ditolak | Belum diuji |
| 06 | Hash: contoh perintah, jawaban salah, lalu benar | Salah tidak membuka lanjut; benar membuka lanjut | Belum diuji |
| 07 | Recovery: perintah sebelum scan, lalu urutan benar | Validasi dan umpan balik | Belum diuji |
| 08 | Dekripsi dan pin chat relevan | Bukti tercatat | Belum diuji |
| 09 | Kartu kasus: salah lalu benar | Hanya semua benar menyelesaikan | Belum diuji |
| 10 | HEX dan steganografi | Pemain memperbaiki header dan ekstrak pesan | Belum diuji |
| 11 | Waveform: sebelum/sesudah filter | Audio diputar; indikator latihan berubah | Belum diuji |
| 12 | EXIF: catat tiga metadata, sumber pembanding | Tahap selesai setelah syarat lengkap | Belum diuji |
| 13 | Klasifikasi salah lalu benar | Salah tidak lolos | Belum diuji |
| 14 | Log sistem, intranet | Periksa data terkait | Belum diuji |
| 15 | Papan bukti: tiga hubungan dan kronologi | Validasi hubungan dan urutan | Belum diuji |
| 16 | Meja dan CCTV: kunci, frame, selesai | Frame valid diperlukan | Belum diuji |
| 17 | Kesimpulan: bukti lemah vs kuat | Validasi tersangka, bukti dan alasan | Belum diuji |
| 18 | Time Trial tanpa batas waktu | Enam perintah benar membawa ending A | Belum diuji |
| 19 | Time Trial mode tantangan, waktu habis | Ending B; bisa mengulang | Belum diuji |
| 20 | Cetak laporan | Bukti, materi dan kesimpulan sesuai progres | Belum diuji |
| 21 | Reload setelah tahap selesai | Lanjutkan memulihkan checkpoint | Belum diuji |
| 22 | Reset kasus baru | Simpanan lokal lama direset setelah konfirmasi | Belum diuji |
| 23 | Buka URL dengan ?qa=1 | Tidak ada navigasi khusus pengembang; level tetap terkunci | Belum diuji |
| 24 | Laptop 1366x768 dan HP 390x844 | Teks, tombol dan scroll tetap dapat digunakan | Belum diuji |
| 25 | Cloud: login tamu, simpan, muat | Progres muncul pada database sendiri | Belum diuji |
| 26 | Dua akun uji berbeda | RLS menolak membaca/mengubah data pemain lain | Belum diuji |
