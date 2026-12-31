# Daftar pengambilan gambar (shot list) — video CASE:24

Belum ada video asli di game ini. Semua video di bawah masih **penanda sementara**
(gambar diam + teks + efek CSS), ditandai jelas di pojok kanan atas layar dengan
tulisan "PENANDA SEMENTARA". Dokumen ini daftar video asli yang perlu diambil,
plus di mana videonya nanti dipasang di kode.

Semua video pakai pemutar yang sama: fungsi `videoPlaceholder(container, scenes, onFinish)`
di `src/game.js`. `scenes` adalah daftar adegan `{cls, chrome, cap, sub, dur, audio}` yang
diputar berurutan. Begitu ada video asli, ganti isi `videoPlaceholder` supaya memutar file
`<video>` sungguhan (bukan div CSS) — pemanggilnya di tiap tahap tidak perlu diubah.
Tombol "Lewati video" wajib tetap ada di semua video, dan subtitle (teks `cap`/`sub`)
tetap tampil di atas videonya, bukan dihapus.

## 1. Pembukaan (sudah terpasang — `runCinematic` di `src/game.js`)
7 adegan, total ±32 detik. Lihat kode untuk teks lengkap.

| Adegan | Durasi | Sudut/deskripsi | Nama file usulan |
|---|---|---|---|
| Mira merekam diri sendiri | 9 dtk | Kamera depan HP, dipegang tangan sendiri, goyang kecil, pencahayaan kamar remang | `opening_01_mira_selfie.mp4` |
| Kamera goyang di gudang | 8.5 dtk | Sudut dada (chest-cam) berjalan di lorong rak gudang, gelap, senter | `opening_02_gudang.mp4` |
| Panggilan masuk & tak terjawab | 8 dtk | Layar HP close-up, nama kontak "Raka Pratama", getar | `opening_03_panggilan.mp4` |
| Transisi ke judul | 2.5 dtk | Glitch/distorsi, fade ke judul CASE:24 | `opening_04_glitch.mp4` |

## 2. Mira di gudang (belum terpasang)
Versi lebih panjang dari cuplikan pembukaan, ditonton ulang pemain di titik lain
(disarankan dipasang sebagai pembuka tahap `board` atau `culprit` di Level 3, lewat
`videoPlaceholder` sebelum `shell(id, ...)` dipanggil).

| Durasi | Sudut/deskripsi |
|---|---|
| 15–20 dtk | Mira berjalan di antara rak, berhenti di satu rak, memotret sesuatu (nanti jadi foto IMG_0423.jpg), lalu kaget mendengar suara dan mematikan kamera |

## 3. CCTV gudang (sebagian sudah: simulasi interaktif di tahap `cctv`)
Simulasi geser/putar yang ada sekarang (mobil lewat, baca plat) tetap dipertahankan
sebagai puzzle interaktifnya. Yang belum ada: **cuplikan pembuka singkat** sebelum
puzzle itu, untuk membangun suasana sebelum pemain memegang kontrolnya sendiri.

| Durasi | Sudut/deskripsi |
|---|---|
| 5–8 dtk | Sudut CCTV sungguhan (fixed, hitam-putih/grainy), gudang sepi, lalu satu mobil masuk ke frame dari kejauhan |

## 4. Orang masuk ruang forensik (sudah terpasang sebagai pembuka Ending A)
Dipasang sebagai adegan sebelum layar Ending A: "Pintu terbuka. Tim Propam masuk
membawa surat tugas."

| Durasi | Sudut/deskripsi | Nama file usulan |
|---|---|---|
| 4–6 dtk | Sudut dari dalam ruang forensik (seperti CCTV ruangan), pintu dibuka, beberapa orang berseragam masuk | `endingA_01_propam_masuk.mp4` |

## 5. Pesan suara Raka (belum terpasang)
Konteksnya: tahap `wave` (Waveform Viewer), saat ini sudah berupa simulasi audio +
grafik gelombang interaktif (dipertahankan sebagai puzzle). Video singkat bisa
ditambah SEBELUM puzzle filter dimulai, untuk memperlihatkan momen pesan itu direkam.

| Durasi | Sudut/deskripsi |
|---|---|
| 8–12 dtk | Raka merekam pesan suara dari HP-nya sendiri, resah, suasana gelap/genting |

## 6. Kedua ending
**Ending A — sudah terpasang** (lihat #4 di atas, dipakai sebagai adegan ending A).

**Ending B — sudah terpasang** (adegan singkat "Sinyal terputus total." sebelum
layar Ending B, pakai efek glitch yang sama dengan transisi pembukaan).

| Ending | Durasi | Sudut/deskripsi | Nama file usulan |
|---|---|---|---|
| B | 3–5 dtk | Layar upload membeku, progress bar berhenti, lalu static/glitch penuh | `endingB_01_koneksi_putus.mp4` |

## Cara memasang video baru lewat `videoPlaceholder`
Contoh pola (lihat kode `endA`/`endB` di `src/game.js` untuk contoh nyata):

```js
const scenes = [{cls:'cine-mira', chrome:'LABEL DI POJOK', cap:'Teks utama.', sub:'Subtitle baris kedua.', dur:4000}];
app.innerHTML = `<div id="myvid"></div><div id="mybody" hidden>...isi layar berikutnya...</div>`;
videoPlaceholder(q('#myvid'), scenes, () => { q('#myvid').hidden = true; q('#mybody').hidden = false; });
```

Saat video asli sudah ada, `videoPlaceholder` cukup diubah sekali supaya `scenes[i]`
boleh juga punya `{video:'assets/video/nama.mp4'}` dan memutar elemen `<video>` beserta
trek `<track kind="subtitles">` dari `cap`/`sub` — pemanggil di atas tidak perlu berubah.
