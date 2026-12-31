# Naskah rekaman suara karakter (v2)

> **Status terkini:** ke-60 baris di bawah ini SUDAH digenerate pakai suara AI
> (ElevenLabs, Voice Design) — bukan lagi suara sintetis/robotic. Suara yang
> dipakai: Aris = "suara laki 1", Hadi = "hadi", NOVA = "Ai nova" (voice milik
> akun ElevenLabs tim, lihat `voice_id` di riwayat kerja). Dokumen ini tetap
> disimpan sebagai opsi kalau suatu saat kelompok mau ganti ke rekaman aktor
> sungguhan — nama file di bawah tetap sama persis, jadi tinggal menimpa ulang.

Dokumen ini daftar SEMUA kalimat yang butuh suara asli, satu baris = satu file rekaman.
Nama file di bawah PERSIS sama dengan yang sudah dipakai kode (`src/voices.js`), jadi rekaman
baru tinggal MENIMPA file mp3 lama di folder yang sama (`assets/audio/dialog/`) — tidak perlu ubah kode sama sekali.

## Arahan suara

- **Aris** (26 kalimat) — pria dewasa, 20-an akhir/30-an awal, analis forensik yang capek tapi masih waspada. Nada tenang, kadang sedikit gelisah atau lelah (shift malam), bukan dramatis berlebihan.
- **NOVA** (32 kalimat) — asisten digital. Tetap terdengar manusia yang natural (bukan robot/sintetis seperti sebelumnya), tapi lebih tenang dan netral dibanding Aris — seperti rekan kerja yang sabar menjelaskan.
- **Hadi** (2 kalimat) — pria dewasa, lebih senior/berwibawa, atasan Aris. Nada memerintah tapi sopan di permukaan (penting: dia akan terbukti jadi pelakunya, jadi jangan dibuat terdengar jahat/mencurigakan — tetap biasa saja, meyakinkan).

Setelah direkam, tambahkan efek ringan supaya konsisten dengan nuansa found-footage/horor forensik:
- **Aris & Hadi**: filter mirip suara telepon/pita lama (potong sedikit bass & treble, tambah noise lo-fi tipis). Ini SESUAI cerita: keduanya memang terdengar lewat rekaman/pesan, bukan live.
- **NOVA**: tetap jernih tanpa efek pita — dia perangkat lunak yang aktif sekarang, bukan rekaman lama.

Format nama file: `assets/audio/dialog/<nama>-<hash>.mp3`. Simpan file dengan nama PERSIS seperti di kolom "File" (tanpa diubah), timpa yang lama.

## Aris (26 kalimat)

| # | Kalimat | File |
|---|---|---|
| 1 | Mira sudah hilang tiga hari. Aku harus mulai dari laptopnya. | `aris-14b066f8a3.mp3` |
| 2 | Chat-nya belum terbaca. Sepertinya ada sandi. | `aris-0add6f76e6.mp3` |
| 3 | Pak Hadi bilang Raka tersangka. Tapi dari percakapan ini, dia justru terlihat khawatir. | `aris-cdd17f6bc2.mp3` |
| 4 | Kalau foto itu bisa dibuka, mungkin kita tahu apa yang ingin dia tunjukkan. | `aris-cc92171463.mp3` |
| 5 | Rak barang, nomor berkas, dan mobil. Tapi di mana catatan Mira? | `aris-930b5aaadf.mp3` |
| 6 | Catatan Mira menyebut voice_note_raka.wav. Kita harus dengarkan. | `aris-bde2ddc50f.mp3` |
| 7 | Lalu kita cocokkan dengan foto lain dan riwayat ponselnya. | `aris-e8d7bcdd3b.mp3` |
| 8 | Ada petunjuk yang saling cocok. Tapi belum ada kepastian siapa yang bertanggung jawab. | `aris-0093485d30.mp3` |
| 9 | Kalau ada catatan waktu dan perangkat, kita bisa mulai menelusurinya. | `aris-5efea98d6e.mp3` |
| 10 | Itu akun dan komputerku. Tapi malam itu aku libur. | `aris-473d117b86.mp3` |
| 11 | Sebentar. Sepertinya ada sesuatu tertinggal di meja. | `aris-e2983d6f9d.mp3` |
| 12 | Sekarang baru kita bisa menilai siapa yang paling kuat terkait kasus ini. | `aris-a176fdd73e.mp3` |
| 13 | Chat Mira memberi arah baru. Tapi foto yang tadi rusak belum bisa dibuka. | `aris-5f2a5e0a29.mp3` |
| 14 | Foto, rekaman, dan metadata saling memberi petunjuk. Tapi siapa yang menghapus berkas itu? | `aris-bdd9412fe0.mp3` |
| 15 | Aku harus mengirim bukti sebelum aksesnya ditutup. | `aris-599d2dd8c8.mp3` |
| 16 | Hampir tengah malam. Tinggal aku di ruang forensik. Semoga malam ini tenang. | `aris-3e4cb49ad4.mp3` |
| 17 | Eh? Ada pesan masuk. Dari Pak Hadi. | `aris-a698bb581a.mp3` |
| 18 | Siap, Pak. Saya periksa sekarang. | `aris-b0ac51963c.mp3` |
| 19 | Baik. Kita mulai dari email. Jangan sampai ada bukti yang terlewat. | `aris-f8ad144be3.mp3` |
| 20 | Mira… sembilan belas tahun. Sudah tiga hari. | `aris-d5aa1dfc7f.mp3` |
| 21 | Dia memperingatkan Mira, bukan mengancamnya. Mira juga menyebut foto dan tulisan MRA. | `aris-8264afa0e0.mp3` |
| 22 | Nomor di label itu terlihat seperti nomor laporan orang hilang. | `aris-195b8c6bd5.mp3` |
| 23 | Satreskrim. Itu… unit kita. | `aris-d9697342c3.mp3` |
| 24 | Foto pertama dan foto pembanding mencatat model kamera yang sama. Panggilan ke Raka tidak dijawab. | `aris-202e3ff89b.mp3` |
| 25 | aris.forensik… itu akunku. Kenapa ada akses saat aku libur? | `aris-4997834860.mp3` |
| 26 | Kalau data ini hilang, kita tidak punya salinan untuk diperiksa. | `aris-0376f593e8.mp3` |

## NOVA (32 kalimat)

| # | Kalimat | File |
|---|---|---|
| 1 | Ada email prioritas dari Kompol Hadi. Buka pesan itu dahulu, lalu baca lampiran. | `nova-1b468d85d8.mp3` |
| 2 | Sebelum dibuka, kita pastikan salinannya sama seperti saat disita. Bandingkan hash dengan catatan penyitaan. | `nova-f8d3533946.mp3` |
| 3 | Hash cocok. Sekarang cari data yang mungkin sudah dihapus. Jangan ubah media asli. | `nova-c1bbf4e2a0.mp3` |
| 4 | Coba baca jadwal magang. Mira mungkin meninggalkan kunci di situ. | `nova-34b7b36945.mp3` |
| 5 | Pesannya sudah bisa dibaca. Perhatikan apa yang Mira temukan, bukan hanya siapa yang ia hubungi. | `nova-ddc15d794a.mp3` |
| 6 | Belum ada bukti bahwa Raka pelakunya. Rangkum dulu apa yang dapat diperiksa. | `nova-66a6569962.mp3` |
| 7 | Mira bilang catatannya tersembunyi di foto. Dari recovery tadi, IMG_0423.jpg masih rusak. | `nova-ee92aa83d6.mp3` |
| 8 | Perhatikan tulisan JFIF. Aku siapkan referensi tanda pengenal format. Kita cocokkan, lalu perbaiki empat byte awal. | `nova-96d066e573.mp3` |
| 9 | Coba lihat bagian akhir foto. Jika ada data tambahan setelah FF D9, kita dapat membaca isinya. | `nova-31640ce029.mp3` |
| 10 | Ada pesan baru dari Kompol Hadi. Baca perintahnya sebelum mengambil tindakan. | `nova-2ab9e518b8.mp3` |
| 11 | Rekamannya terganggu. Coba bandingkan suara sebelum dan sesudah filter. Catat bagian yang dapat didengar, bukan menebak sisanya. | `nova-0370c7938f.mp3` |
| 12 | Foto menyimpan informasi selain gambar. Catat waktu, lokasi, dan perangkatnya. | `nova-7ae5f9a624.mp3` |
| 13 | Pisahkan fakta, inferensi, dan klaim yang belum terverifikasi. | `nova-8c3dd4a32c.mp3` |
| 14 | Ada aktivitas penghapusan folder yang perlu kita periksa. Gunakan log akses. | `nova-91ffb69a54.mp3` |
| 15 | Akun tidak membuktikan siapa yang duduk di depan komputer. Cari absensi dan kartu akses, lalu cocokkan waktunya. | `nova-7ec8c9dc08.mp3` |
| 16 | Kita punya beberapa sumber. Hubungkan bukti yang benar-benar saling mendukung. Jangan sampai urutan waktunya terbalik. | `nova-2a647c81e5.mp3` |
| 17 | Periksa benda yang terlihat. Jika menemukan catatan, bandingkan dengan bukti yang sudah disimpan. | `nova-2f7e02c416.mp3` |
| 18 | Kunci dari catatan bisa digunakan untuk membuka rekaman latihan. Cari frame dengan plat yang terbaca, lalu catat waktu dan nomor plat. | `nova-fd74e04876.mp3` |
| 19 | Pilih berdasarkan tiga bukti. Tulis alasan yang bisa diperiksa oleh penyidik lain. | `nova-b7bedb7973.mp3` |
| 20 | Satu pesan masuk setelah kesimpulan dicatat. Baca dulu. | `nova-fb709b9759.mp3` |
| 21 | Kita sudah punya laporan awal. Lanjut ke pemeriksaan foto, bukan menetapkan tersangka dulu. | `nova-46a777c734.mp3` |
| 22 | Saat pemindaian kita menemukan folder terhapus pukul tiga lewat tiga puluh satu. Kita telusuri log akses pada waktu tersebut. | `nova-fb3c77c276.mp3` |
| 23 | Kita kemas salinan bukti, periksa hash, lalu kirim lewat jalur cadangan jika koneksi terputus. | `nova-07a5f1f331.mp3` |
| 24 | Selamat malam, Aris. Aku NOVA, asisten analis digital. Aku bisa membantu menjelaskan alat dan langkah investigasi. | `nova-97f794d4f1.mp3` |
| 25 | Simpan laporan itu. Berikutnya, periksa integritas salinan laptop. | `nova-fb5a782dcb.mp3` |
| 26 | Dua berkas pulih, satu foto rusak, satu berkas suara belum lengkap. Mulai dari chat, lalu kembali ke foto. | `nova-71b666d0d1.mp3` |
| 27 | Kita catat sebagai petunjuk. Jangan menyimpulkan pelaku hanya dari percakapan. | `nova-aa6d98d555.mp3` |
| 28 | Dan ada sebagian plat kendaraan. Simpan temuannya. Kita belum tahu siapa pemiliknya. | `nova-55c0495bec.mp3` |
| 29 | Pesan Mira mengarahkan kita pada berkas suara Raka. Kita perlu memeriksa klaimnya dengan bukti lain. | `nova-3044550ceb.mp3` |
| 30 | Ini membantu menyusun kronologi. Metadata dapat berubah, jadi kita butuh sumber pembanding. | `nova-5a224a8902.mp3` |
| 31 | Jangan panik. Log hanya menunjukkan akun dan perangkat. Kita perlu bukti akses fisik. | `nova-b574a958e2.mp3` |
| 32 | Kirim paket bukti ke server Propam, lalu pastikan unggahan berhasil diverifikasi. | `nova-112deec6b0.mp3` |

## Kompol R. Hadi (2 kalimat)

| # | Kalimat | File |
|---|---|---|
| 1 | Aris, maaf mengganggu sif malammu. Saya baru mengirim berkas kasus dua puluh empat ke email dinas. Ada laporan orang hilang. | `hadi-e3092daf38.mp3` |
| 2 | Periksa salinan laptop yang sudah disiapkan. Baca laporan dulu, lalu cari petunjuk yang bisa diperiksa. Saya tunggu hasilnya. | `hadi-a8c7ef1435.mp3` |

