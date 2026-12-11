# CASE:24 — Daftar "Istilah Baru"

Daftar istilah yang mungkin asing bagi pemain pemula (siswa SMK), disusun per level dan puzzle sesuai urutan kemunculannya di cerita versi 2. Setiap istilah muncul sebagai pop-up **Istilah Baru** satu kali saja, saat pertama kali muncul di level tersebut, dan bisa dilewati.

Format tiap istilah:
- **Penjelasan:** 1–2 kalimat, bahasa sehari-hari (teks utama pop-up).
- **Ibaratnya:** analogi sehari-hari (kotak analogi di pop-up).
- **Pemicu:** kapan pop-up muncul.

Total: 30 istilah (Level 1: 10, Level 2: 13, Level 3: 7). Rata-rata 1 pop-up tiap 2–4 menit bermain, cukup jarang supaya tidak mengganggu.

---

## Aturan tampil (ringkas)

1. **Sekali saja.** Setiap istilah ditandai "sudah dilihat" per profil simpanan. Ulangi Level tidak memunculkannya lagi; Kasus Baru memunculkannya lagi.
2. **Bisa di-skip.** Tombol **Mengerti** (Enter) dan **Lewati** (Esc). Ada juga kotak centang "Jangan tampilkan Istilah Baru lagi" yang mematikan semua pop-up (bisa dinyalakan lagi di Pengaturan).
3. **Tidak menghalangi puzzle.** Pop-up menempel di dekat istilahnya (bukan di tengah layar), tidak menutupi kolom yang sedang diisi. Game dijeda selama pop-up terbuka.
4. **Maksimal satu per langkah.** Jika dua istilah muncul bersamaan (misalnya byte dan heksadesimal), tampilkan berurutan dengan indikator "1/2", atau gabungkan seperti pada daftar di bawah.
5. **Tidak ada pop-up di Time Trial.** Timer berjalan, jadi semua istilah yang dipakai di Time Trial (hash, SHA-256, server, upload) sudah dikenalkan sebelumnya.
6. **Tersimpan di Kamus.** Setiap istilah yang muncul (dibaca atau di-skip) masuk ke tab **Kamus** di Jurnal Investigasi, jadi bisa dibaca ulang kapan saja.
7. **Tidak membocorkan cerita.** Penjelasan hanya membahas konsep, tidak menyebut pelaku atau twist.

---

## Level 1 · Identifikasi Kasus (Collection, P1)

| # | Istilah | Penjelasan | Ibaratnya | Pemicu |
|---|---|---|---|---|
| 1 | **Forensik digital** | Ilmu mencari, mengamankan, dan memeriksa bukti dari perangkat digital (laptop, HP, server) supaya bisa dipakai di pengadilan. | Seperti detektif yang memeriksa sidik jari di TKP, tapi TKP-nya ada di dalam komputer. | Teks pembuka "POLDA FORENSIK DIGITAL" setelah NOVA menyapa. |
| 2 | **Disk image** | Salinan utuh seluruh isi hard disk, termasuk bagian yang sudah dihapus. Pemeriksaan dilakukan pada salinan ini, bukan pada laptop asli. | Seperti memfotokopi seluruh buku harian, lengkap dengan halaman yang dicoret, lalu yang dibaca fotokopinya supaya aslinya tetap utuh. | Email Hadi menyebut "Disk image laptop Mira A." |
| 3 | **Hash** (SHA-256) | Kode unik yang dihitung dari isi file. Jika satu byte saja berubah, hash-nya ikut berubah total, jadi hash dipakai untuk membuktikan file tidak diubah. Jenis hash yang dipakai di game ini SHA-256. | Seperti sidik jari file: dua file yang isinya sama persis punya sidik jari yang sama. | NOVA: "Caranya dengan hash." (verifikasi bukti) |
| 4 | **Chain of Custody** | Catatan siapa saja yang memegang barang bukti, kapan, dan untuk apa, sejak disita sampai diperiksa. | Seperti buku serah terima paket: setiap orang yang menerima harus tanda tangan dan menulis jamnya. | Panel Chain of Custody terbuka. |
| 5 | **Terminal** | Aplikasi untuk memberi perintah ke komputer dengan mengetik teks, bukan dengan klik ikon. | Seperti memesan makanan dengan menulis pesanan lengkap di kertas, bukan menunjuk gambar di menu. | Pertama kali jendela Terminal fokus (tutorial "Ketik help"). |
| 6 | **File terhapus & pemulihan (recover)** | File yang dihapus biasanya belum benar-benar hilang; komputer hanya menandai tempatnya "boleh ditimpa". Selama belum ditimpa data baru, file itu masih bisa dipulihkan. | Seperti mencoret judul bab di daftar isi buku: halamannya masih ada sampai ada yang menulis di atasnya. | Output `scan --deleted` muncul. |
| 7 | **Header file** | Bagian paling awal sebuah file yang memberi tahu komputer jenis file itu dan cara membukanya. Jika rusak, file tidak bisa dibuka. | Seperti label di sampul kardus: kalau labelnya sobek, orang tidak tahu isinya apa. | Baris "IMG_0423.jpg ✗ header rusak". |
| 8 | **Enkripsi** | Cara mengacak isi pesan supaya hanya orang yang punya kuncinya yang bisa membaca. File berakhiran .enc artinya terenkripsi. | Seperti menulis surat dengan kode rahasia yang hanya kamu dan sahabatmu tahu. | Membuka `chat_mira_raka.enc`. |
| 9 | **Caesar cipher** | Enkripsi sederhana yang menggeser setiap huruf sejumlah langkah di alfabet. Mudah dibobol karena hanya ada 25 kemungkinan geseran. | Seperti sandi "geser 3": A jadi D, B jadi E. Cukup geser balik untuk membacanya. | Catatan "kunci chat = geser 3" ditemukan. |
| 10 | **FACT / UNVERIFIED** | FACT adalah pernyataan yang didukung bukti. UNVERIFIED adalah pernyataan yang belum punya bukti, walaupun terdengar meyakinkan. | Seperti gosip di kelas: "katanya" belum tentu benar sampai ada buktinya. | Klasifikasi "Raka mengancam Mira" di Kartu Kasus. |

## Level 2 · Penemuan Bukti (Examination, P2–P5)

| # | Istilah | Penjelasan | Ibaratnya | Pemicu |
|---|---|---|---|---|
| 11 | **Byte & heksadesimal (hex)** | Byte adalah satuan terkecil data yang biasa dibaca komputer. HEX Editor menampilkan setiap byte sebagai dua karakter 0–9 dan A–F, misalnya 4A atau 7F. | Seperti menulis harga dengan kode singkat: "FF" sebenarnya angka 255, hanya ditulis lebih pendek. | HEX Editor pertama kali terbuka (P2). |
| 12 | **Signature file (magic number)** | Beberapa byte pertama yang menjadi tanda tangan jenis file. Contohnya, file PDF selalu diawali 25 50 44 46 (tulisan "%PDF"). | Seperti kode awal nomor HP yang menunjukkan operatornya. | NOVA: "Setiap jenis file punya tanda tangan di byte paling awal." |
| 13 | **ASCII** | Tabel yang mengubah angka byte menjadi huruf. Kolom ASCII di HEX Editor menunjukkan teks yang tersembunyi di antara angka. | Seperti kamus kecil: angka 74 artinya huruf J, 70 artinya F. | Hint 1 P2: "Lihat kolom ASCII." |
| 14 | **JPG / JFIF** | JPG adalah format foto yang paling umum. Tulisan "JFIF" di dalam file adalah tanda bahwa file itu foto JPG. | Seperti tulisan "Made in Indonesia" di kemasan: menunjukkan asal dan jenis barangnya. | Aris: "JFIF... itu foto JPG." |
| 15 | **Penanda akhir file (FF D9)** | Foto JPG selalu ditutup dengan byte FF D9. Data apa pun setelah penanda ini tidak ikut ditampilkan sebagai gambar. | Seperti tulisan "TAMAT" di buku: halaman setelahnya bisa berisi catatan rahasia yang tidak dibaca orang. | NOVA menyebut FF D9 (P3). |
| 16 | **Steganografi** | Teknik menyembunyikan pesan di dalam file lain, misalnya di dalam foto, sehingga orang lain tidak sadar pesannya ada. | Seperti menulis dengan tinta tak kasat mata di balik foto. | Stego Extractor dibuka (P3). |
| 17 | **Satreskrim** | Satuan Reserse Kriminal: unit di kepolisian yang menyelidiki kasus kejahatan. | Seperti "tim detektif" di kantor polisi. | Pesan Mira "Jangan percaya siapa pun di Satreskrim." |
| 18 | **Malware & karantina** | Malware adalah program jahat (misalnya virus). Karantina berarti memisahkan atau menghapus file yang dicurigai berbahaya. | Seperti mengisolasi pasien yang dicurigai menular, sebelum diperiksa dokter. | Email karantina dari Hadi. |
| 19 | **Salinan kerja vs image asli** | Analis bekerja di salinan kerja. Image asli disimpan terpisah dan tidak pernah diubah, jadi file yang hilang dari salinan bisa dipulihkan lagi. | Seperti mengerjakan soal di fotokopi; kalau coretanmu salah, master soalnya masih bersih. | Dialog keputusan karantina terbuka. |
| 20 | **Frekuensi (Hz)** | Seberapa cepat getaran suara. Suara berat punya frekuensi rendah, suara cempreng tinggi; suara manusia ada di sekitar 300 Hz–3,4 kHz. | Seperti senar gitar: senar besar bunyinya rendah, senar kecil bunyinya tinggi. | Waveform Viewer terbuka (P4). |
| 21 | **Filter (Low Cut, High Cut, Noise Gate)** | Low Cut membuang suara yang terlalu rendah (dengung), High Cut membuang yang terlalu tinggi (desis), Noise Gate membisukan suara yang terlalu pelan. | Seperti saringan teh: ampas yang terlalu besar dan terlalu halus dibuang, tehnya lolos. | Slider filter pertama kali disentuh. |
| 22 | **Metadata / EXIF** | Data tentang data. Foto menyimpan EXIF: kapan, di mana (GPS), dan dengan kamera apa foto diambil. | Seperti cap tanggal dan alamat di belakang foto cetak zaman dulu. | EXIF Viewer terbuka (P5). |
| 23 | **INFERENCE** | Kesimpulan yang masuk akal dari beberapa bukti, tetapi belum dilihat langsung. Berbeda dengan FACT. | Seperti melihat jalan basah lalu menyimpulkan "tadi hujan". Masuk akal, tapi bisa saja ada yang menyiram jalan. | Klasifikasi pernyataan akhir Level 2. |

## Level 3 · Pengungkapan Pelaku (Analysis & Reporting, P6)

| # | Istilah | Penjelasan | Ibaratnya | Pemicu |
|---|---|---|---|---|
| 24 | **Log sistem** | Catatan otomatis tentang siapa yang login, kapan, dari mana, dan melakukan apa di sebuah sistem. | Seperti buku tamu satpam yang mencatat jam masuk dan keluar setiap orang. | Log Sistem terbuka. |
| 25 | **Alamat IP** | Nomor alamat setiap perangkat di jaringan, misalnya 10.24.7.12, supaya data tahu harus dikirim ke mana. | Seperti alamat rumah untuk pengiriman paket. | Kolom IP pertama kali terlihat di log. |
| 26 | **IP privat** | Alamat IP yang hanya berlaku di dalam satu jaringan lokal (gedung, sekolah). Alamat yang diawali 10. adalah IP privat. | Seperti nomor ruang kelas: hanya berarti di dalam sekolah itu, tidak bisa dipakai sebagai alamat dari luar. | NOVA: "Alamat yang diawali 10. adalah IP privat." |
| 27 | **Akun & kredensial** | Akun adalah identitas pengguna di sistem; kredensial adalah nama pengguna dan password untuk masuk. Siapa pun yang tahu password bisa login atas nama orang lain. | Seperti kunci loker: siapa pun yang memegang kuncinya bisa membuka loker itu, bukan hanya pemiliknya. | Aris: "Itu... akunku." |
| 28 | **Intranet** | Situs internal yang hanya bisa dibuka dari dalam jaringan kantor, berisi data seperti absensi dan log kendaraan. | Seperti papan pengumuman di ruang guru: hanya orang di dalam sekolah yang bisa melihatnya. | Aplikasi Intranet terbuka. |
| 29 | **Propam** | Divisi Profesi dan Pengamanan Polri: unit yang memeriksa pelanggaran yang dilakukan oleh anggota polisi sendiri. | Seperti guru BK yang menangani pelanggaran oleh pengurus OSIS. | NOVA: "Kirim salinan asli ke server Propam." (Pop-up muncul sebelum timer mulai.) |
| 30 | **Server & upload** | Server adalah komputer pusat yang menyimpan data untuk banyak orang. Upload artinya mengirim file dari komputermu ke server. | Seperti menitipkan berkas ke kantor pos pusat supaya salinannya aman di tempat lain. | Bersama #29, sebelum Time Trial dimulai (gabungan "1/2", "2/2"). |

---

## Versi interaktif (v2): ilustrasi, coba sendiri, cek cepat, koleksi kartu

Setiap pop-up sekarang berupa **kartu istilah** dengan 3 langkah singkat (total ±20–40 detik, bisa di-skip kapan saja):

1. **Kenalan:** ilustrasi animasi (loop 2–4 detik) + penjelasan. Kartu bisa dibalik (flip 3D) untuk melihat **Ibaratnya**.
2. **Coba sendiri:** mainan kecil, hanya untuk istilah yang cocok (11 istilah, ditandai ✋).
3. **Cek cepat:** 1 soal, 2 pilihan. Salah pilih → kartu bergetar pelan, NOVA memberi petunjuk ("Hampir."), boleh coba lagi. Setelah 2 kali, jawaban ditunjukkan dan kartu tetap didapat dengan cap **ULANGI**. Tidak pernah memakai kata "Salah".
4. **Kartu terkumpul:** kartu berputar masuk, cap **DIKUASAI**, percikan, **+10 Poin Analis**, lalu masuk ke Jurnal › Kamus (album kartu).

**NOVA sebagai mentor:** orb cyan yang sama, sekarang dengan mata dan 4 ekspresi: Siaga (berkedip, melayang), Senang (kartu didapat), Berpikir (memberi petunjuk), Waspada (Level 3 blackout, glitch).

**Lencana per level** (didapat jika semua kartu level itu dikuasai): Level 1 **Penjaga Bukti**, Level 2 **Pembaca Byte**, Level 3 **Pelacak Jejak**; 30/30 kartu → **Analis Forensik Muda**. Lencana tampil di layar hasil level dan Laporan Akhir (sebagai info, bukan nilai).

**Mode singkat:** di momen tegang (#29–30, sebelum Time Trial) hanya langkah Kenalan yang tampil; langkah lain bisa dimainkan nanti dari Kamus.

| # | Istilah | Ilustrasi animasi | ✋ Coba sendiri | Cek cepat (jawaban ✓) |
|---|---|---|---|---|
| 1 | Forensik digital | Kaca pembesar menyapu laptop, sidik jari biner muncul | – | Mana yang termasuk bukti digital? Riwayat chat di HP ✓ / Sidik jari di gelas |
| 2 | Disk image | Sinar "fotokopi" mengisi disk salinan | – | Kenapa yang diperiksa disk image? Supaya bukti asli tetap utuh ✓ / Supaya lebih cepat |
| 3 | Hash | File masuk, sidik jari tergambar, centang muncul | Ketik teks, lihat hash berubah langsung | Satu huruf diubah, hash-nya… Berubah sedikit / Berubah total ✓ |
| 4 | Chain of Custody | Kotak bukti berpindah tangan, tiap orang memberi stempel | – | Apa yang dicatat? Siapa memegang bukti dan kapan ✓ / Harga barang bukti |
| 5 | Terminal | Kursor berkedip mengetik perintah, ikon-ikon "terbang" jadi teks | Ketik `help` di terminal mini | – |
| 6 | File terhapus & recover | Halaman dicoret di daftar isi, halamannya masih ada lalu disusun lagi | – | File yang baru dihapus biasanya… Langsung hilang / Masih ada sampai ditimpa ✓ |
| 7 | Header file | Kardus tanpa label, label ditempel, isinya terlihat | – | Header rusak, akibatnya… File tidak bisa dibuka ✓ / Ukuran file jadi nol |
| 8 | Enkripsi | HALO masuk gembok, keluar jadi KDOR | – | Siapa yang bisa membaca pesan terenkripsi? Siapa saja / Pemegang kunci ✓ |
| 9 | Caesar cipher | Roda huruf berputar 3 langkah | Slider geser 0–25 pada kata "KASUS" | – |
| 10 | FACT / UNVERIFIED | Kartu pernyataan jatuh ke dua kotak berlabel | – | "Kata teman, dia pulang jam 10", tanpa bukti lain: FACT / UNVERIFIED ✓ |
| 11 | Byte & heksadesimal | Angka desimal "berubah bentuk" jadi 2 karakter hex | Slider 0–255 → hex (contoh 74 = 4A) | – |
| 12 | Signature file | Kemasan-kemasan dengan "kode awal" yang menyala | – | `25 50 44 46` adalah tanda file… PDF ✓ / Foto |
| 13 | ASCII | Angka berputar seperti mesin slot, berhenti jadi huruf | Ketik huruf → angka hex-nya | – |
| 14 | JPG / JFIF | Bingkai foto dengan stiker "JFIF" berkilau | – | Tulisan JFIF di dalam file berarti… Foto JPG ✓ / File audio |
| 15 | Penanda akhir file (FF D9) | Buku menutup dengan tulisan TAMAT, selembar catatan menyelip keluar | – | Data setelah FF D9… Membuat foto lebih terang / Tidak ditampilkan sebagai gambar ✓ |
| 16 | Steganografi | Kaca pembesar menyapu foto, pesan menyala | "Gosok" foto dengan kursor untuk memunculkan pesan | – |
| 17 | Satreskrim | Lencana polisi dengan kaca pembesar | – | Satreskrim bertugas… Menyelidiki kejahatan ✓ / Mengatur lalu lintas |
| 18 | Malware & karantina | Kuman digital dikurung dalam kotak kaca | – | Malware adalah… Program jahat ✓ / File rusak biasa |
| 19 | Salinan kerja vs image asli | Fotokopi dicoret-coret, master di brankas tetap bersih | – | Jika file di salinan kerja terhapus, image asli… Ikut terhapus / Tetap utuh ✓ |
| 20 | Frekuensi (Hz) | Gelombang rendah renggang dan tinggi rapat bergerak | Tombol ▶ nada rendah / nada tinggi | – |
| 21 | Low Cut / High Cut / Noise Gate | Saringan menahan "ampas" dengung dan desis | Geser 1 slider, dengung hilang | – |
| 22 | Metadata / EXIF | Foto dibalik, cap tanggal + pin lokasi muncul | – | Mana yang BUKAN isi EXIF? Waktu foto / Perasaan pemotret ✓ |
| 23 | INFERENCE | Jalan basah → awan hujan muncul dengan tanda tanya | – | "Jalan basah, jadi tadi hujan" termasuk… FACT / INFERENCE ✓ |
| 24 | Log sistem | Buku tamu yang menulis sendiri baris demi baris | – | Log sistem dibuat oleh… Komputer, otomatis ✓ / Ditulis tangan |
| 25 | Alamat IP | Paket berjalan ke rumah dengan alamat yang tepat | – | Alamat IP dipakai untuk… Menentukan tujuan data ✓ / Menyimpan password |
| 26 | IP privat | Gedung dengan pagar; nomor ruangan hanya berlaku di dalam | Seret 3 alamat ke kotak Privat / Publik | – |
| 27 | Akun & kredensial | Kunci loker berpindah tangan, loker tetap terbuka | – | Jika password-mu diketahui orang lain, dia bisa… Login atas namamu ✓ / Tidak bisa apa-apa |
| 28 | Intranet | Papan pengumuman di balik pintu kantor | – | Intranet bisa dibuka dari… Dalam jaringan kantor ✓ / Mana saja |
| 29 | Propam | Lencana dengan perisai (mode singkat) | – | (nanti dari Kamus) Propam memeriksa… Pelanggaran anggota polisi ✓ / Kasus lalu lintas |
| 30 | Server & upload | File naik ke awan server (mode singkat) | – | (nanti dari Kamus) Upload artinya… Mengirim file ke server ✓ / Menghapus file |

Contoh di "Coba sendiri" dan "Cek cepat" sengaja tidak memakai jawaban puzzle yang sedang dikerjakan (misalnya tidak memakai `FF D8 FF` sebelum P2 selesai).

## Catatan untuk tim

- **Hash dan NOVA tidak bertabrakan.** Di cerita, NOVA dan Aris sudah membahas hash ("Sidik jari file"). Pop-up muncul tepat setelah baris NOVA itu, sebagai rangkuman yang bisa disimpan, bukan pengulangan dialog. Analogi pop-up sengaja memakai kata yang sama dengan Aris.
- **Istilah yang sengaja tidak dimasukkan** karena sudah umum atau dijelaskan langsung oleh layar: email, folder, password, CCTV, GPS (dijelaskan di EXIF), kronologi.
- **Penjelasan sengaja disederhanakan.** Contoh: "hash" di sini tidak membahas collision; "IP privat" tidak menyebut rentang 172.16 dan 192.168. Guru bisa menambahkan detail di kelas.
- **Laporan Akhir** bisa menampilkan "Istilah yang dipelajari: 27/30" sebagai info, bukan nilai.
