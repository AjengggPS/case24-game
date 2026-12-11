# Istilah Baru (v1.5)

Kartu "Istilah Baru" muncul **sekali** saat sebuah istilah pertama kali dipakai di tahap game, lalu tersimpan di **Jurnal › Catatan Forensik › Kamus**. Desain lengkap ada di `daftar-istilah.md`, `figma-ai-prompt.md`, dan `mockups/` (buka `case24-mockups.html` di browser; layar 08–13 adalah Istilah Baru).

## File kode
- `src/istilah.js`: data 30 istilah, pop-up, Kamus, toggle Pengaturan, ringkasan di layar hasil. Dimuat **setelah** `src/game.js` dan hanya membungkus `navigate()`; isi `game.js` tidak diubah.
- `src/istilah.css`: tampilan kartu, ilustrasi animasi, NOVA, album Kamus.

## Alur satu kartu
1. **Kenalan**: ilustrasi animasi + penjelasan. Klik kartu untuk membalik ke "Ibaratnya".
2. **Coba sendiri** (9 istilah): terminal mini, hash langsung, slider Caesar, byte → hex, huruf → ASCII, gosok foto (steganografi), nada rendah/tinggi, slider Low Cut, tebak IP privat/publik.
3. **Cek cepat**: 1 soal, 2 pilihan. Salah → NOVA: "Hampir." Setelah 2 kali, jawaban ditunjukkan dan kartu dicap ULANGI.
4. **Kartu terkumpul**: cap DIKUASAI, +10 Poin Analis, masuk Kamus.

Tombol **Lewati (Esc)** dan **Mengerti/Lanjut (Enter)**. Kotak "Jangan tampilkan Istilah Baru lagi" mematikan semua pop-up; bisa dinyalakan lagi di Pengaturan.

## Kapan muncul (disesuaikan dengan tahap di game v1.4)
Pop-up tampil setelah dialog cerita tahap itu ditutup, sebelum tantangan dimulai.

| Tahap | Istilah |
|---|---|
| L1 · Email | Forensik digital, Disk image |
| L1 · Hash | Terminal, Hash (SHA-256), Chain of Custody |
| L1 · Recovery | File terhapus & pemulihan, Header file, JPG/JFIF |
| L1 · Dekripsi | Enkripsi, Caesar cipher |
| L2 · HEX Editor | Byte & hex, Signature file, ASCII |
| L2 · Steganografi | Penanda akhir FF D9, Steganografi |
| L2 · Karantina | Satreskrim, Malware & karantina, Salinan kerja vs image asli |
| L2 · Waveform | Frekuensi (Hz), Filter |
| L2 · EXIF | Metadata / EXIF |
| L2 · Klasifikasi | FACT / UNVERIFIED, INFERENCE |
| L3 · Log sistem | Log sistem, Alamat IP, IP privat |
| L3 · Intranet | Intranet, Akun & kredensial |
| L3 · Pesan terakhir | Propam, Server & upload (mode singkat) |
| L3 · Time Trial | tidak ada pop-up (timer berjalan) |

## Penyimpanan
Status kartu disimpan di localStorage `case24Istilah:<saveKey>` (per profil, sama seperti progres game), terpisah dari snapshot game supaya format simpan cloud tidak berubah. **Kasus Baru** mengosongkan koleksi sehingga pop-up muncul lagi. Belum ikut Cloud Save.

## Layar hasil
Hasil Level 1/2 dan Laporan Akhir menampilkan "Istilah yang dipelajari: x/30" dan lencana level (Penjaga Bukti, Pembaca Byte, Pelacak Jejak, Analis Forensik Muda) sebagai info, bukan nilai.
