# CASE:24 — Figma Game Theme, UI System, and Full-Game Prototype

Act as a senior game UI/UX designer, art director, and interactive-prototype designer. Create a cohesive, high-fidelity Figma theme and connected prototype for **CASE:24**, a psychological-horror digital-forensics investigation game for Indonesian vocational high school (SMK) students. The game is built in HTML/CSS/JS as a 2D, single-screen experience: the player sits at a forensic workstation during a night shift and works through a fictional operating system called **NOVA OS**.

The result must feel like a playable game interface, not a generic dashboard. Deliver all three levels, both endings, the Final Report, and the supporting menus a small educational game needs. Prioritize the supplied mockups, readable forensic tools, atmospheric pacing, the educational goals, and one consistent visual system.

## 1. Source material and priorities

**All project assets are attached individually to this single message, using their original filenames.** Treat these attachments as the project's actual visual asset set. Inspect every accessible image and document before designing, match each attachment to its role by filename and visual content, and build the interface around the supplied mockups.

**This is a complete, single-message creation request. After inspecting the attachments, proceed directly with the design and connected prototype described below.** This message supersedes any earlier instruction to wait for more assets or for a separate instruction to begin.

The official title is **CASE:24**, written with a colon and red colon dots exactly as in `01-menu-utama.png`. Preserve that lettering and its chromatic red/cyan offset. Do not rename the project or invent a replacement logo.

Use this priority order:

1. Requirements and the definitive story in this prompt (story version 2, player character Aris).
2. The supplied mockups, as the authority for visual style, layout patterns, and component appearance.
3. `case24-mockups.html`, if attached, as the source for exact color tokens, fonts, and spacing.

**The mockups were made for an earlier story version and contain outdated content.** Keep their visual design, but replace their text and data with the version-2 content in this prompt. Specific corrections are listed in section 2. Never copy a timestamp, IP address, evidence count, sender name, or server name from a mockup without checking it against this prompt.

Create the missing screens, panels, buttons, and overlays in the same visual language as the mockups. Their absence from the supplied assets is intentional and does not prevent designing them.

## 2. Inspect and map the supplied assets

Use these original filenames. Preserve their spelling and capitalization. Verify which files are actually accessible rather than assuming every listed file was attached:

- **01-menu-utama.png** (1920 × 1080): main menu. Title block on the left, vertical menu list, CRT monitor on the right showing the case file and a polaroid labeled "MIRA?", bottom status chips (Mode Ramah Sekolah, headphone hint) and a credits line.
- **02-pilih-level.png** (1920 × 1080): level select. Three cards: Level 1 completed (green), Level 2 in progress (amber, highlighted), Level 3 locked (grey, padlock). Evidence and puzzle counters at the top right, keyboard hints and the "Intensitas horor" meter at the bottom.
- **03-desktop-terminal-P1.png** (1920 × 1080): the core NOVA OS desktop. Top HUD bar, left app dock (Email, Terminal, HEX, Audio, Bukti, Catatan, with locked apps greyed and padlocked), floating Email and Terminal windows, objectives panel on the right, NOVA hint bubble at the bottom right, taskbar at the bottom.
- **04-hex-editor-P2.png** (1920 × 1080): HEX Editor puzzle. Hex grid with offset and ASCII columns, the four broken bytes highlighted in red, file-signature reference table, broken-image preview, byte-input bar with Batal and Simpan & Buka.
- **05-audio-waveform-P4.png** (1920 × 1080): Waveform Viewer puzzle. Waveform, frequency spectrum with the cut zones in red, Low Cut / High Cut / Noise Gate sliders, the "Kejelasan Suara" percentage meter, playback controls, and a progressively unblurred auto-transcript.
- **06-papan-bukti-kronologi.png** (1920 × 1080): Evidence Board. Draggable evidence cards with red pins and red-string connections, a locked dashed CCTV card, the inventory list on the right with Kuat / Pendukung / Belum filters, and the chronology track at the bottom.
- **07-time-trial-P6.png** (1920 × 1080): Time Trial. Whole UI in red alarm mode, large countdown, emergency-upload terminal, a pop-up internal chat, room-status chips, NOVA hint, and the School-Friendly Mode chip.
- **08-istilah-baru-hash.png** (1920 × 1080): the Istilah Baru pop-up in context, Level 1 hash verification. Already uses version-2 content.
- **09-istilah-baru-komponen.png** (1920 × 1080): Istilah Baru variants (paged 1/2, blackout palette), the Jurnal › Kamus tab, the behavior flow, and the settings row.
- **10-istilah-baru-interaktif.png** (1920 × 1080): the interactive term card v2 in context (animated hash illustration, step pills, NOVA character).
- **11-istilah-baru-cara-belajar.png** (1920 × 1080): the three learning steps: flip card, Coba sendiri toys, Cek cepat states.
- **12-kamus-koleksi-kartu.png** (1920 × 1080): Jurnal › Kamus as a card album with badges and the new-card toast.
- **13-ilustrasi-animasi-nova.png** (1920 × 1080): six animated term illustrations and NOVA's four expressions.
- **istilah-baru-demo.gif**: a 22-second screen recording of the full card flow (illustration, flip, live hash, quiz, card earned). Use it as the motion reference.
- **animasi/01-menu-utama-animasi.png … 07-time-trial-P6-animasi.png** (1920 × 1080): resting frames of screens 01–07 with the animated and playable layer applied (NOVA character, chips, toasts, byte slots, live meters). They keep the old story data; apply the corrections below.
- **animasi/semua-layar-demo.mp4 / .gif**: a 67-second recording of all seven screens being played. Use it as the motion reference for section 17b.
- **case24-mockups.html**: the HTML source of all thirteen mockups. Screens 10–13 are animated and clickable when opened in a browser. Read its CSS variables and font imports as the starting design tokens.

**Outdated content to correct (keep the layout, change the data):**

| Mockup | Outdated | Version-2 content |
|---|---|---|
| 01, 03, 07 | Terminal user `analis@forensik-07` | `aris@forensik-07` |
| 02, 03, 04, 05, 06 | "Bukti x/15" | "Bukti x/16" |
| 03 | Folder deleted "21 Okt 02:13" | "dihapus 21 Okt 03:31" |
| 03 | Recovered file `chat_mira_raka.log` | `chat_mira_raka.enc` (encrypted, decrypted later in P1) |
| 03 | Email body text | The version-2 email in section 9 |
| 06 | Internal IP `10.24.7.31` | `10.24.7.12` |
| 06 | Chronology point "21 Okt 02:13 · Folder dihapus" | "21 Okt 03:31 · Folder dihapus" |
| 06 | Missing cards | Add B-16 (Log kartu akses) and the suspect card "Aris (kamu)" |
| 07 | Chat sender "[TIDAK DIKETAHUI]", text "Berhenti sekarang…" | Sender "Kompol R. Hadi", text in section 13 |
| 07 | "Pintu ruangan dikunci dari luar" | "Pintu tidak terkunci" / "Pintu dibuka dari luar" |
| 07 | "server kejaksaan", 15 bukti | "server Propam", 16 bukti, plus a `hash verify` step |

If a file is missing, unreadable, or damaged, name that exact file in the designer handoff and continue with the accessible assets. Do not claim to have inspected an unavailable attachment, and do not silently replace the supplied style with unrelated imagery.

## 3. Art direction

Create a tense, quiet, late-night police-forensics atmosphere seen entirely through a computer screen:

- A dark, near-black workspace with deep navy-slate panels, thin cool borders, and subtle scanlines.
- Phosphor-green terminal text, CRT glow, and a slight chromatic offset on the title only.
- Institutional police details: case numbers, evidence codes (B-01 to B-17), chain-of-custody forms, official stamps.
- Monospaced metadata, timestamps, and file paths everywhere evidence appears.
- Horror comes from the environment reacting to the story: lights dimming, a fan surging, a reflection in the monitor, a door clicking. It never comes from gore, bodies, monsters, or jump-scare faces.

The game has **three lighting states** that the whole UI must follow:

1. **Normal (Level 1 and Level 2):** dark navy UI, green as the main accent, amber for in-progress and warnings.
2. **Dimmed (end of Level 2 and start of Level 3):** the same UI with lower ambient light, a stronger vignette, and slightly reduced panel brightness.
3. **Blackout and alarm (Level 3 after the twist, and the Time Trial):** the room lights are off, only the monitor glows. Panels shift toward deep red-black, red becomes the dominant accent, as in `07-time-trial-P6.png`.

Extend the mockup style into every new screen. Avoid bright corporate SaaS cards, pastel gradients, glassmorphism, cartoon horror, neon cyberpunk cityscapes, hooded-hacker clichés, and photorealistic replacement scenes.

**Tone rules from the story team:** no murder scene, body, blood, or violence is ever shown. Mira's death is revealed only through epilogue text. The fate of the other 23 missing people stays vague. The fear comes from being framed, watched, and alone in a dark building.

## 4. Color system

Start from the tokens in `case24-mockups.html` and refine against the images:

| Token | Color | Role |
|---|---|---|
| bg | #080B10 | Page and desktop background |
| bg2 | #0D131B | Secondary background, taskbar |
| panel | #111923 | Window and card surfaces |
| panel2 | #16202C | Raised surfaces, input fields |
| line | #223142 | Default borders and dividers |
| line2 | #2D3F53 | Stronger borders, focus outlines at rest |
| text | #D6DEE8 | Primary text |
| muted | #7D8EA3 | Secondary text, labels |
| dim | #4B5B6E | Disabled and locked content |
| green | #3DFF8F | Terminal text, success, verified, primary action |
| green-d | #1D8A4F | Pressed and dark-surface green |
| amber | #FFB547 | In progress, warnings, partial results |
| red | #FF4B5C | Errors, danger, title colon, alarm mode |
| red-d | #7A1C26 | Alarm surfaces, cut zones |
| cyan | #4FD8FF | NOVA's color, system log labels |
| violet | #A98BFF | Audio evidence accent |

Add coordinated tokens for hover, pressed, disabled, keyboard focus, and the dimmed and blackout variants of each surface.

**Color meaning must stay consistent:**

- Green means verified, recovered, or completed. It never means "this person is innocent".
- Amber means in progress, partial, or needs attention.
- Red means an error, a risk, or a danger state. It never means "this person is guilty".
- Cyan always belongs to NOVA.
- The evidence-strength classes are **FACT** (green), **INFERENCE** (amber), and **UNVERIFIED** (grey/muted). Always show the word next to the color, never color alone.

## 5. Canvas, typography, and layout

- Design desktop-first at **1920 × 1080**, 16:9. The game runs in a browser.
- Demonstrate proportional scaling at **1366 × 768** (the most common school-lab laptop size) without clipping terminal text, hex bytes, or evidence cards.
- Keep the NOVA OS desktop as a stable frame: top HUD, left dock, taskbar. App windows open inside it and may scroll internally.
- Separate background, desktop chrome, app windows, overlays, and horror-effect layers into clearly named layers.

Fonts, as used in the mockups:

- **Space Grotesk** for titles, headings, menu items, buttons, and body text.
- **JetBrains Mono** for terminal output, file paths, hashes, timestamps, evidence codes, and HUD labels.
- **VT323** sparingly, for the CRT screen on the main menu and the Time Trial countdown.

Suggested sizes at 1920 × 1080:

- Title "CASE:24": about 160 px.
- Main-menu items: 26–30 px.
- Panel headings: 28–36 px.
- Dialogue and NOVA text: 20–24 px.
- Terminal and hex text: 20–22 px.
- HUD labels and metadata: 14–16 px, letter-spaced uppercase.

The players are students on school-lab monitors, so keep body text at 18 px or above and never put scanlines or glitch effects over small text.

**Language:** keep **Bahasa Indonesia for all player-facing text**: UI labels, menus, buttons, dialogue, NOVA's lines, tutorials, and evidence. This matches the supplied mockups. Terminal commands stay in their English command form (`scan --deleted`, `recover --target`). Write all designer notes and handoff documentation in English.

## 6. Required menu and support screens

Design these as one coherent game interface, using reusable components.

### Main Menu (`01-menu-utama.png`)

Keep the composition: title block left, CRT monitor right, status chips at the bottom. The CRT shows the case file (No. Kasus 24/MP/X/2026, Subjek Mira A. (19), Status HILANG, Barang Bukti MIRA-LT01.img) and the "MIRA?" polaroid.

Menu items:

- Lanjutkan Investigasi
- Kasus Baru
- Pilih Level
- Pengaturan
- Cara Bermain
- Kredit
- Keluar

Create three states:

1. **Fresh start:** Lanjutkan Investigasi is disabled with a discreet "Belum ada progres tersimpan". Pilih Level shows only Level 1 unlocked.
2. **In-progress save:** Lanjutkan Investigasi is enabled and highlighted with a compact checkpoint summary, such as "LV2 · 45%".
3. **Completed game:** show "Lihat Laporan Akhir" and keep replay available. The CRT can show the case status as "DIBUKA KEMBALI" after Ending A.

Bottom chips: "MODE RAMAH SEKOLAH: AKTIF / NONAKTIF" (clickable, opens that setting), "PAKAI HEADPHONE UNTUK PENGALAMAN TERBAIK", and the credits line "PIXORA · Telkom University Jakarta × SMK YPUI Parung · v1.0" exactly as in the mockup.

### Kasus Baru confirmation

If a save exists, show: "Mulai kasus baru? Progres investigasimu saat ini akan diganti." Actions: MULAI BARU and BATAL. A fresh player starts directly. Cancel must keep the existing save.

### Level select (`02-pilih-level.png`)

Three cards with states: Selesai (green, stars, score, Main Ulang), Sedang Berjalan (amber, progress bar, Lanjutkan), Terkunci (grey, padlock, "Terbuka setelah Level 2 selesai"). Top counters: "BUKTI TERKUMPUL x / 16" and "PUZZLE x / 6". Bottom: keyboard hints and the "Intensitas horor" meter (Ringan with School-Friendly Mode on, Penuh with it off).

Card text must never reveal the twists. The Level 3 card description may say "Hubungkan semua bukti, susun kronologi, buka rekaman CCTV, dan kirim laporan sebelum waktu habis." It must not mention Hadi, Aris as a suspect, or Mira's death.

### Loading and transitions

A short themed transition between menu and game: NOVA OS boot lines in the terminal style, for example "NOVA OS v2.4 · memuat berkas kasus 24/MP/X/2026…". It must always lead somewhere. Never create an indefinite loading screen.

### Pengaturan (Settings)

Use the dark panel treatment with tabs:

**Audio**
- Volume utama.
- Musik dan ambience (rain, fan hum, clock).
- Efek suara.
- Voice volume only if recorded voice is added; otherwise annotate as a future option.

**Tampilan (Display)**
- Kecerahan, with a preview of the NOVA OS desktop.
- Layar penuh / jendela browser.
- Efek scanline on/off.
- Efek CRT glow and chromatic offset on/off.

**Kontrol**
- Mouse: click to open apps, drag evidence cards, use sliders.
- Keyboard: type terminal commands, Enter to run, Up arrow for the previous command, Tab to autocomplete file names.
- Esc: close the topmost window or panel, otherwise pause.
- Full keyboard navigation for menus.

**Aksesibilitas dan Mode Ramah Sekolah**
- **Mode Ramah Sekolah** (on by default). When on: whispers are replaced by soft static, the reflection shadow is removed, the CCTV last frame holds only one second with no sound, footsteps are muted, no screen shake, and the Time Trial timer is 05:00 instead of 03:00. Show this list inside the setting so teachers can see what it changes.
- Ukuran teks.
- Kecepatan teks, including instant.
- Kurangi gerakan (reduced motion).
- Efek lampu berkedip on/off.
- Kontras tinggi for terminal, hex, and documents.
- Petunjuk NOVA: Normal / Lebih sering.
- **Istilah Baru** (on by default): Pop-up / Hanya di Kamus, plus a "Tampilkan ulang semua istilah" action that resets which terms have been seen.

Include TERAPKAN, BATAL, and KEMBALIKAN DEFAULT with consistent behavior. Show selected, changed, and disabled states. Returning from settings restores the screen that opened it.

### Pause menu

Overlay the current desktop and keep it visible behind a dark scrim:

- Lanjutkan
- Pengaturan
- Cara Bermain
- Jurnal Investigasi
- Ulangi Level
- Kembali ke Menu Utama

Pausing keeps open windows, terminal history, pinned messages, and board connections. Confirm Ulangi Level and Kembali ke Menu Utama when unsaved progress would be lost. During the Time Trial, pausing freezes the timer, and the pause overlay uses the alarm palette.

### Cara Bermain (How to Play)

Explain the actual game:

1. Baca email dan berkas kasus.
2. Gunakan aplikasi NOVA OS: Terminal, HEX Editor, Waveform Viewer, EXIF Viewer, Log Sistem, Intranet, Papan Bukti.
3. Kumpulkan bukti. Setiap bukti punya kode B-xx dan tercatat di Inventaris.
4. Klasifikasikan pernyataan sebagai FACT, INFERENCE, atau UNVERIFIED.
5. Hubungkan bukti di Papan Bukti dan susun kronologi.
6. Tanya NOVA kalau buntu. NOVA memberi petunjuk, bukan jawaban.

Add a short panel on the four forensic stages used across the levels (Collection, Examination, Analysis, Reporting, after NIST SP 800-86) because the game is used in class. Do not reveal the culprit, the twists, or any ending.

### Kredit and Keluar

Credits layout with role headings and editable name fields. Keep "PIXORA · Telkom University Jakarta × SMK YPUI Parung" as shown. Do not invent team-member names.

Quit confirmation: "Keluar dari permainan?" with KELUAR and BATAL. Because this runs in a browser, route KELUAR to a closing screen ("Sif selesai. Sampai jumpa, Analis.") rather than pretending to close the tab.

## 7. Definitive game flow

**Main Menu → NOVA OS boot → Level 1: Identifikasi Kasus → Level 1 result → Level 2: Penemuan Bukti → Level 2 result → Level 3: Pengungkapan Pelaku → Time Trial → Ending A or Ending B → Laporan Akhir → Main Menu**

The player is **Aris**, a digital forensics analyst at a regional police forensics lab, working the night shift on workstation **forensik-07** (IP 10.24.7.12). Aris's boss, **Kompol R. Hadi** (head of the criminal investigation unit), assigns the laptop of **Mira A.** (19), an archive intern who has been missing for three days. Hadi names Mira's friend **Raka Pratama** as the prime suspect. The evidence slowly shows Raka was trying to warn Mira, that Mira had found 23 missing-person files all closed with the same signature, that the illegal access was made from Aris's own computer and account, and that Hadi is behind it all. Mira is case number 24.

Characters and how they appear in the UI:

| Character | How they appear | UI treatment |
|---|---|---|
| Aris (player) | Internal lines, reflection in the monitor | "ARIS" label, white text |
| NOVA | AI assistant built into NOVA OS | Cyan orb and "NOVA" label, as in the mockups |
| Kompol R. Hadi | Email, then internal chat, then a silhouette in the doorway | Email sender, profile photo with a gold watch, chat pop-up |
| Mira A. | Chat messages, hidden message, photos, CCTV, scheduled email in the epilogue | Chat bubble style, handwritten-feel hidden message |
| Raka Pratama | Chat messages and the voice note | Chat bubble style, audio transcript |
| Bripka Sinta | Signature on the custody form, sticky note, voice in Ending A | Yellow sticky note, voice line |

Keep the scope: three levels, six puzzles (P1 to P6), 16 core evidence items plus one optional (B-17).

## 8. Dialogue and narrative presentation

Create distinct, readable treatments for:

- **Aris's lines** (thoughts and muttering): bottom-left caption with an "ARIS" label.
- **NOVA**: the cyan hint bubble from the mockups. NOVA is calm, short, and educational. It explains concepts but never names the culprit.
- **Chat messages** (Mira, Raka): a Chat Viewer window, messages appearing one by one as if being sent.
- **Email and internal chat** (Hadi): email window and pop-up chat window.
- **Tutorial instructions**: a neutral system callout with a "TUTORIAL" label and a spotlight on the target app or field.
- **Horror events**: no text box. Show them through the environment layer (light, reflection, door status chip) and annotate the sound.

Voice: Aris is tired, sharp, and increasingly uneasy. NOVA is measured. Hadi is polite and friendly in writing, which makes him more unsettling. Mira is careful and brave. Raka is panicked and protective.

## 9. Level 1: Identifikasi Kasus (Collection, P1)

**Opening: night shift, 23 Okt 2026, 23:47.** Black screen, rain, fan hum. A desk lamp turns on, the CRT flickers on. Aris's face is faintly reflected in the dark glass; behind the chair, the closed door and a dark corridor through its small window. Text types itself:

> POLDA FORENSIK DIGITAL // SIF MALAM · 23 OKT 2026 · 23:47

Aris (bergumam): "Sif malam lagi. Semoga sepi."

NOVA: "Selamat malam, Aris. NOVA OS siap. Ada satu email prioritas yang belum dibuka."

Fade to the NOVA OS desktop (`03-desktop-terminal-P1.png`). Only the Email icon is pulsing; the other apps are locked.

**1. Assignment email.** Tutorial: "Klik ikon Email, lalu klik email [PRIORITAS] Kasus 24."

Email from Kompol R. Hadi, 23:12, subject "[PRIORITAS] Kasus 24 — laptop korban":

> Aris, maaf mengganggu sif malammu. Disk image laptop Mira A. sudah terpasang di /evidence/mira_laptop. Tersangka utama kami Raka Pratama, kontak terakhir korban. Fokus cari bukti keterlibatannya. Laporkan langsung ke saya, jangan ke orang lain. — Kompol R. Hadi

Aris: "Langsung ke beliau, bukan lewat sistem? Tumben."

NOVA: "Ada lampiran: berkas laporan orang hilang. Sebaiknya baca dulu sebelum menyentuh bukti."

**Missing-person file (B-03)**, opened as a document viewer: Mira's photo placeholder, age 19, archive intern, last seen 20 Oktober 21:30, case number 24/MP/X/2026, and a "Penanggung Jawab: Kompol R. Hadi" field. Do not highlight that field; it becomes important later.

Aris: "Mira... sembilan belas tahun. Sudah tiga hari."

**2. Evidence verification.** NOVA: "Sebelum dibuka, kita pastikan bukti ini masih sama seperti saat disita. Caranya dengan hash." Aris: "Sidik jari file." NOVA: "Tepat. Kalau satu byte saja berubah, hash-nya ikut berubah."

Terminal plus a **Chain of Custody** side panel showing the seizure form signed by Bripka Sinta. The player types `hash MIRA-LT01.img`. Both hashes appear side by side; when they match the status turns green: "Terverifikasi". NOVA: "Cocok. Simpan hash ini. Nanti kita mungkin perlu membuktikan bahwa salinan kita tidak pernah diubah." Aris: "Kenapa 'mungkin'?" NOVA does not answer.

**3. Recover deleted folder (P1).** Aris: "Pak Hadi bilang ada folder yang dihapus. Kita cari." Tutorial: "Ketik help untuk melihat daftar perintah. Lalu ketik scan --deleted /evidence/mira_laptop."

Terminal output: `[!] 1 folder terhapus ditemukan: /deleted_logs (14 file, dihapus 21 Okt 03:31)`.

Aris: "Tiga lewat tiga puluh pagi. Mira hilang malam sebelumnya. Jadi siapa yang menghapus ini?" NOVA: "Pertanyaan bagus. Aku catat di Jurnal."

`recover --target /deleted_logs` with a progress bar. Results: `chat_mira_raka.enc` ✓, `jadwal_oktober.txt` ✓, `IMG_0423.jpg` ✗ header rusak, `voice_note_?.wav` sebagian. From here, tutorials stop giving full commands. After three typing errors, NOVA shows an example command.

**4. Decrypt the chat.** Opening `chat_mira_raka.enc` shows scrambled letters: "Udn, dnx qhpx 23 ehundv..." NOVA: "Terenkripsi. Tapi polanya sederhana. Hurufnya seperti digeser." The key is in `jadwal_oktober.txt` (B-02): under the internship schedule, Mira's note "kunci chat = geser 3". Aris: "Mira hati-hati sekali. Atau dia memang sudah takut." The player types `decrypt chat_mira_raka.enc --caesar 3`. NOVA explains the Caesar cipher and why it is weak. Show the decryption as a satisfying letter-by-letter unscramble.

**5. Chat Viewer (B-01).** Messages appear one at a time:

- Mira (20 Okt, 21:58): "Rak, aku nemu 23 berkas orang hilang di arsip. Semuanya ditutup 'tidak ditemukan'."
- Mira (22:01): "Yang tanda tangan orangnya sama semua."
- Raka (22:03): "siapa?"
- Mira (22:05): "Belum berani nyebut. Orangnya penting di sana."
- Mira (22:41): "Rak. Ada yang ngikutin aku dari kantor polisi tadi."
- Raka (22:42): "mir please. stop dulu. aku takut kamu kenapa2"
- Mira (22:44): "Malam ini aku ambil foto di gudang lama. Biar nggak bisa disangkal."
- Raka (22:45): "JANGAN SENDIRI. aku serius"
- Mira (22:46): "Catatannya aku sembunyiin di foto. Cari tulisan MRA."
- Raka (21 Okt, 00:34): [Pesan suara, 00:38] File tidak ditemukan.
- Mira (01:52): [Panggilan tak terjawab ke Raka]

Horror trigger when the 22:41 message appears: the fan surges loudly for three seconds and the desk lamp flickers twice. Aris looks toward the door. Nobody is there.

Tutorial: "Pin pesan yang menurutmu penting. Minimal empat pesan harus di-pin untuk lanjut." Design pinned and unpinned message states and a pin counter.

Aris: "Pak Hadi bilang Raka tersangka. Tapi ini... dia ketakutan. Dia yang menyuruh Mira berhenti." NOVA: "Catatan: tidak ada satu pun pesan ancaman dari Raka."

**6. Kartu Kasus (Case Card).** NOVA: "Sebelum lanjut, rangkum apa yang kita tahu. Pilih jawaban berdasarkan bukti, bukan dugaan." A form-like card with five questions (Siapa yang hilang? Kapan kontak terakhir? Apa yang Mira temukan? Apa yang aneh dari laptopnya? Siapa yang terakhir dihubungi?), each answered by choosing from collected evidence. Then one statement to classify: "Raka mengancam Mira."

- If FACT: NOVA: "Tunjukkan pesan yang berisi ancaman." The player must choose again.
- If UNVERIFIED: NOVA: "Setuju. Atasanmu menyebut Raka tersangka, tapi buktinya belum mendukung itu."

An investigation question is saved to the Jurnal: "Ke mana Mira pergi setelah 01.30, dan siapa yang menghapus foldernya pukul 03.31?"

**Closing.** Rain grows heavier. Aris: "Mira menyembunyikan sesuatu di foto. Dan seseorang menghapus semuanya saat dia sudah hilang." NOVA: "Foto IMG_0423.jpg rusak. Kita bisa memperbaikinya dengan HEX Editor."

Level result screen: score, stars, time, "Bukti 3/16", without naming any culprit. Just before it fades, the letters "MRA" flash in the corner of the monitor and disappear.

## 10. Level 2: Penemuan Bukti (Examination, P2–P5)

**Opening: 00:41.** The desk lamp is slightly dimmer than before, enough to notice but not enough to be sure. Apply the start of the dimmed lighting state very subtly. NOVA: "Kita punya foto rusak dan pesan suara yang hilang. Mira bilang catatannya ada di dalam foto. Mulai dari IMG_0423.jpg." Aris: "Kalau Mira sampai menyembunyikan catatan, dia tahu ada yang akan mencari."

**1. P2 HEX Editor (`04-hex-editor-P2.png`).** Preview shows "FORMAT TIDAK DIKENALI". NOVA: "Setiap jenis file punya tanda tangan di byte paling awal. Komputer membaca tanda itu untuk tahu cara membuka file. Di foto ini, tanda tangannya hilang." The first four bytes are `00 00 00 00`; the ASCII column shows "JFIF" at byte 6; the signature reference table is on the right. Aris: "JFIF... itu foto JPG." The player enters `FF D8 FF E0` and presses Simpan & Buka.

Wrong answers keep the preview broken; NOVA hints in three steps: "Lihat kolom ASCII", then "JFIF artinya JPG", then the JPG row in the table is highlighted. Correct answer: the photo opens with a glitch that slowly clears.

**Restored photo (B-04):** night, flash photo, the back of an old warehouse. Metal shelves with bags, shoes, and ID cards, each tagged with a case number. Half of a red-plated official car in the right corner, plate cut off: "B 17__ PQ". Aris (pelan): "Ini barang-barang siapa...?" NOVA: "Labelnya berformat nomor berkas laporan orang hilang." Show the photo as a mood illustration placeholder frame; do not depict people.

**2. P3 hidden message (B-05).** NOVA: "Mira bilang cari tulisan MRA. Foto JPG selalu berakhir dengan FF D9. Apa pun setelah itu bukan bagian dari gambar." The player finds `FF D9` and runs the **Stego Extractor** tool on the data after it. The message appears letter by letter, as if Mira is typing it, in a distinct, more personal style:

> MRA — 23 berkas orang hilang, semua ditutup oleh orang yang sama. Barang-barang mereka disimpan di Gudang Arsip Lama. Jangan percaya siapa pun di Satreskrim. Kalau aku hilang, dengar voice_note_raka.wav.

Aris: "Satreskrim. Itu... unit kita." NOVA: "Nama file audionya sekarang lengkap. Kita bisa memulihkannya."

**3. Quarantine order (new screen).** As Aris reaches for the Terminal, an email notification arrives, too loud in the quiet room. Email from Kompol R. Hadi, 01:10:

> Aris, tim IT mendeteksi malware di IMG_0423.jpg dan voice_note_raka.wav. Ikuti prosedur karantina: jalankan quarantine --delete pada kedua file. Jangan dibuka lagi.

Aris: "Dia baru kirim ini... persis setelah aku membaca pesan Mira." NOVA: "Keputusan ada padamu."

Design a **decision dialog** with two equal-weight choices: **Jalankan karantina** and **Periksa dulu**. Do not color one as right and one as wrong.

- **Jalankan karantina:** both files disappear from the working copy, the screen flashes red once. NOVA: "File dihapus dari salinan kerja. Untung kita tidak bekerja di file asli. Image aslinya masih utuh, hash-nya sama dengan tadi. Kita bisa memulihkannya lagi." Aris: "Kenapa dia ingin file ini dihapus?" The player recovers both files again. The Final Report later notes "bukti sempat dihapus atas perintah".
- **Periksa dulu:** the player runs `scan --malware`, result "tidak ditemukan ancaman". NOVA: "Tidak ada malware. Dua file ini bersih." Aris: "Lalu kenapa atasanku ingin file ini dihapus?" The email is added to the inventory as **B-17** (optional evidence).

**4. P4 Waveform Viewer (`05-audio-waveform-P4.png`).** `recover --file voice_note_raka.wav` restores the file, but playback is only hum and hiss. Tutorial: "Buka Waveform Viewer. Geser Low Cut, High Cut, dan Noise Gate sampai meter kejelasan mencapai 90%." NOVA: "Suara manusia biasanya ada di rentang 300 Hz sampai 3,4 kHz. Potong frekuensi di luar itu."

The transcript fills in as clarity rises. At 68%: "Mira... kalau kamu dengar ini... jangan percaya orang yang ada di █████ ███... mobilnya plat merah..." At 90% (B-06):

> Raka: "Mira... kalau kamu dengar ini, jangan ke gudang. Aku cari nama yang tanda tangan berkas itu. Dia bukan orang sembarangan, dia yang ngatur semua kasus orang hilang di sana. Tadi mobil plat merahnya parkir depan kos kamu. B... tujuh belas... dua empat... PQ. Tolong telepon aku."

Design states for 0–40%, around 68%, and 90%+ (meter turns green, "Simpan bukti" enabled).

Horror trigger after the recording ends: one second later a whisper from the left headphone that is not on the waveform, "...aku tahu kamu dengar...". Aris takes off the headphones. In the monitor reflection a shadow passes behind the chair. When Aris turns, nobody is there. Aris: "NOVA, ada orang lain di ruangan ini?" NOVA: "Sensor pintu tidak mencatat aktivitas." **School-Friendly Mode:** the whisper becomes soft static and the shadow is removed.

**5. P5 EXIF Viewer and location.** NOVA: "Foto menyimpan lebih dari gambar. Ada metadata: kapan, di mana, dan dengan apa foto diambil." Tutorial: "Buka IMG_0423.jpg di EXIF Viewer. Seret tiga data penting ke Jurnal: waktu, koordinat GPS, dan model kamera." Data: 21 Okt 2026 01:58:07, GPS -6.4512, 106.7421, Mira's phone camera. Clicking the coordinates opens a mini map with a pin at **Gudang Arsip Lama**.

NOVA: "Ada satu foto lagi di folder Pictures, IMG_0926.jpg. Bandingkan metadatanya." **IMG_0926.jpg (B-07):** taken 26 September in the 2nd-floor archive room; a photo of the list of 23 missing-person files with identical signatures in the right column; same camera model. Aris: "Dua-duanya diambil Mira sendiri. Dia sudah mengumpulkan bukti sejak sebulan lalu."

From the phone sync folder: **location history (B-10)** shows kos 01:30, Gudang Arsip Lama 01:52, then at 02:20 the point moves fast toward the main road before the signal is lost. **Call log (B-08)**: 01:52 Mira called Raka, no answer. Aris: "Dia menelepon Raka dari gudang. Lalu dua puluh menit kemudian dia bergerak. Terlalu cepat untuk jalan kaki."

Design the EXIF Viewer, the mini map, a side-by-side metadata comparison, and the location timeline.

**6. Evidence inventory and classification.** NOVA: "Susun yang kita tahu. Mana yang fakta, mana yang dugaan." The player classifies each statement as FACT, INFERENCE, or UNVERIFIED:

- "Mira berada di Gudang Arsip Lama pukul 01:58."
- "23 berkas ditutup oleh orang yang sama."
- "Mira dibawa pergi dengan mobil dinas."
- "Raka pelakunya."

If "Mira dibawa pergi dengan mobil dinas" is marked FACT, NOVA: "Kita melihat mobil di foto dan lokasi yang bergerak. Tapi belum ada yang melihat Mira masuk ke mobil itu." If "Raka pelakunya" is marked UNVERIFIED, NOVA: "Dan semakin lemah. Raka berusaha menghentikannya."

**Closing.** A red pin blinks on the map at Gudang Arsip Lama. Aris: "Kita tahu di mana Mira terakhir berada. Tapi folder itu dihapus jam 03.31. Dari mana?" NOVA: "Log sistem akan memberi tahu kita. Aksesnya dari dalam jaringan gedung ini." Result screen: "Bukti 9/16". As it fades, the main light hums and dims to half. Footsteps in the corridor stop right outside the door. Silence.

## 11. Level 3: Pengungkapan Pelaku (Analysis and Reporting, P6)

**Opening: 02:05.** Main light at half (dimmed state). Rain has become drizzle; the fan hum and a wall clock's ticking are more audible. NOVA: "Folder Mira dihapus pukul 03.31, saat Mira sudah hilang. Seseorang masuk ke akunnya. Log sistem mencatat semua akses." Aris: "Kalau kita tahu dari mana, kita tahu siapa."

**1. System log: this computer (B-09, B-13).** Tutorial: "Buka Log Sistem. Gunakan filter waktu untuk menampilkan akses antara 03:00 dan 04:00." Log table:

| Waktu (21 Okt) | IP | Akun | Aksi |
|---|---|---|---|
| 00:34 | 36.81.2.90 | raka.p | Kirim voice note (eksternal) |
| 01:58 | 36.81.2.14 | mira.a | Upload IMG_0423.jpg (HP Mira) |
| 03:29 | 10.24.7.12 | aris.forensik | Login (INTERNAL) |
| 03:31 | 10.24.7.12 | aris.forensik | DELETE /deleted_logs |
| 03:38 | 10.24.7.12 | aris.forensik | Logout |

Aris reads the account name twice. Aris: "Itu... akunku." NOVA: "Alamat yang diawali 10. adalah IP privat. Hanya bisa dipakai dari dalam jaringan lokal. Buka daftar perangkat jaringan gedung." **Network device list (B-13):** 10.24.7.12 = forensik-07. The camera slowly zooms to the taskbar corner where the computer name has been shown all along: **forensik-07**. Make sure this name is visible in the taskbar or HUD from Level 1 onward so the reveal is fair.

Horror trigger: the main light goes out completely, the AC stops with a click, only the monitor light remains. **Switch the UI to the blackout state from here to the end of the level.** Aris's face is clearly visible in the monitor reflection, lit blue from below. NOVA (flickering text): "Penghapusan dilakukan dari komputer ini. Dengan akunmu." The **Suspect panel** opens on its own with one card already filled: "Aris (kamu)".

**2. Clearing your own name (new screens).** Aris: "Aku tidak ada di sini malam itu. Aku libur." NOVA: "IP dan akun hanya membuktikan komputer dan password mana yang dipakai. Bukan siapa yang duduk di depannya. Kamu butuh bukti fisik." Tutorial: "Buka Intranet. Cari bukti bahwa kamu tidak berada di ruangan ini pukul 03:31."

Design an internal police **Intranet** app with three findable records:

- **Absensi sif:** Aris is on leave 20–22 Oktober, no check-in.
- **Log kartu akses Ruang Forensik (B-16):** 21 Okt, masuk 03:22, keluar 03:40, Kartu: R. HADI.
- **Log peminjaman kendaraan dinas (B-11):** B 1724 PQ, peminjam Kompol R. Hadi, keluar 01:40, kembali 03:05.

When the access-card log opens, Aris freezes. Aris: "Pak Hadi. Di ruangan ini. Di kursi ini." NOVA: "Dia tidak memalsukan alamat IP. Dia memakai komputer dan password-mu. Semua akses ilegal sengaja dibuat atas namamu." Aris: "Dan dia yang menugaskanku ke kasus ini."

**3. Evidence Board and chronology (`06-papan-bukti-kronologi.png`).** NOVA: "Sebelum menuduh siapa pun, susun semuanya. Kalau ada satu yang tidak cocok, dia akan memakainya untuk membantah." Tutorial: "Hubungkan kartu bukti dengan benang merah dan pilih alasan hubungannya. Susun kejadian di jalur kronologi."

Required connections, each with a reason picker:

- B-09 ↔ B-16: login 03:29 falls inside Hadi's access-card window 03:22–03:40.
- B-06 ↔ B-11: the plate in Raka's recording matches Hadi's borrowed car.
- B-07 ↔ B-03: the signature on the 23 files matches the person responsible for Mira's case.

A wrong chronology order makes the card glow red and NOVA points to a timestamp the player can check. One card stays locked: **B-12 Rekaman CCTV Gudang Arsip Lama**. NOVA: "Rekaman CCTV gudang ada di server, tapi terenkripsi. Password-nya tidak ada di sistem mana pun." Use the blackout palette on this screen.

**4. Sticky note on the desk (new screen, B-14).** Aris pushes the chair back; the view moves from the screen to the physical desk, lit only by the monitor. Tutorial: "Periksa benda-benda di meja." Clickable objects: coffee mug, dead desk lamp, office phone with no dial tone, stack of files, and a folder stamped RAHASIA. Under the RAHASIA folder is a yellow sticky note, neat but hurried handwriting:

> Aris, jangan percaya email dari atas. Password CCTV gudang: BB-____ (jam dan menit foto terakhir Mira). — S

Aris: "S... Sinta? Dari ruang barang bukti?" The player must connect this to the Level 2 EXIF time 01:58: password **BB-0158**. Aris: "Dia tahu. Dan dia tidak bisa bilang lewat email."

This is the only scene outside the monitor. Design it as a 2D top-down or slightly angled desk illustration with clear hotspots. Mark it as a provisional frame in the handoff, since no desk artwork was supplied.

**5. P6 part 1: CCTV (B-12).** `decrypt cctv_21okt.enc --key BB-0158`. A **CCTV Player** opens: black-and-white, slightly lined, timestamp overlay, scrubber with frame-step buttons and "Tangkap Frame".

Footage, 21 Okt, 02:18: a woman in a yellow jacket walks out of the warehouse side door: Mira. An official car stops. A uniformed man gets out and talks to her. Mira steps back. The man holds her arm and leads her back inside through the side door. The door closes. Tutorial: "Jeda rekaman di frame saat plat mobil terlihat jelas, lalu klik Tangkap Frame." At frame 02:20:14 the plate reads **B 1724 PQ**. In the next frame the driver turns toward the camera: his face is blurred by rain, but a gold watch on his left wrist is visible, the same one as in Hadi's email profile photo. Aris (pelan): "Mobil itu tiap pagi parkir di sebelah motorku."

The footage continues. At 02:20 the side door opens again. The man comes out alone holding a phone with a yellow case, the same as in Mira's profile photo. He drives away. The side door stays closed until the recording ends. Aris: "Yang pergi cuma HP-nya. Mira nggak pernah keluar dari gudang itu." NOVA: "Riwayat lokasi mencatat posisi HP, bukan posisi orangnya. Itu sebabnya titiknya bergerak ke jalan raya."

Horror: the recording stops on the last frame, the closed side door, and the player cannot close the CCTV window for three seconds. **School-Friendly Mode:** one second, no sound. Show the footage as low-detail silhouettes only; no violence, no faces in detail.

**6. Name the culprit.** NOVA: "Pilih tersangka dan lampirkan tiga bukti terkuat. Kesimpulan ini akan masuk ke sistem." Three suspect cards: Raka Pratama, Aris (kamu), Kompol R. Hadi. Each card has three evidence slots.

- Raka: NOVA: "Bukti apa yang menunjukkan Raka ada di gudang malam itu?"
- Aris: NOVA: "Kamu yakin? Di mana kamu pukul 03.31?"
- Hadi with weak evidence: NOVA: "Ini masih dugaan. Lampirkan bukti yang berstatus FACT."
- Hadi with strong evidence (any of B-16, B-11, B-12, B-07): the **Kirim Kesimpulan** button lights up.

Wrong choices get a question from NOVA, never "Salah". Aris looks at the button for a few seconds, then clicks it.

**7. The last message (B-15).** The screen is still for two, three seconds. Then a pop-up from the internal police chat app, sender **Kompol R. Hadi**:

> Terima kasih sudah menyelesaikan kasusnya, Aris. Bukti-buktinya sudah lengkap… dan semuanya mengarah kepadamu.

Behind Aris, the door that has been locked all night clicks, opened from outside. The status chip changes to "Pintu tidak terkunci". Slow footsteps approach from the corridor. **School-Friendly Mode:** footsteps muted, no screen shake. NOVA: "Dia bisa menghapus semuanya dan menjadikanmu pelaku. Kirim salinan asli ke server Propam. Sekarang."

## 12. P6 part 2: Time Trial (`07-time-trial-P6.png`)

Switch the whole UI to the red alarm state. The countdown sits at the top center: **03:00**, or **05:00** in School-Friendly Mode. The terminal enters "UPLOAD DARURAT" mode. There is no tutorial; NOVA only hints if the player is idle for more than 10 seconds.

Steps the player must type:

1. `compile_evidence -all`: packages all 16 items, creates SHA-256 hash, "case24_evidence.pkg siap".
2. `hash verify`: compares with the hash saved in Level 1. If the player ran the quarantine in Level 2, show: "File dipulihkan ulang dari image asli. Hash cocok." and continue.
3. `upload_server --target propam --force`: progress bar; at 63% "koneksi diputus dari router internal".
4. NOVA: "Dia memutus jalurnya. Pakai jalur cadangan." `reconnect --route backup`, then `upload_server --resume`.
5. `verify_upload`.

Right-side status column: Hadi's chat pop-up, "Pintu tidak terkunci", "Lampu utama padam", and the NOVA hint. Pressure beats: at 60 seconds left the footsteps stop right behind the door; at 30 seconds the door handle starts to move slowly (show it as a status chip change and a subtle animated icon). Each typing error removes 3 seconds; show a brief "−3 detik" indicator.

This is the **only timed sequence** in the game. Do not add timers anywhere else.

## 13. Endings

### Ending A: Koneksi Tersambung (verify_upload succeeds)

- Terminal: "✓ Hash cocok. Diterima server Propam 02:54."
- The door opens. Kompol Hadi stands in the doorway, a silhouette lit by the monitor. He looks at the screen. He says nothing.
- A flashlight beam from the corridor behind him. Bripka Sinta: "Kompol Hadi. Propam sudah menerima datanya. Silakan ikut kami."
- Hadi looks at Aris once more, then turns away.
- The main light comes back on, the AC hums. The room looks ordinary, as if nothing happened. Return the UI to the normal palette.

**Epilogue**, shown as a news clipping plus short text: Tim Propam menemukan Mira di ruang belakang Gudang Arsip Lama pukul 03.40. Ia sudah meninggal sejak malam 21 Oktober. Ke-23 berkas orang hilang dibuka kembali. Nama Aris dibersihkan dari seluruh log.

Then: "Seminggu kemudian." A scheduled email arrives in Aris's inbox. Sender: Mira. Written 20 October and set to send itself if Mira did not cancel it.

> Mira: "Kalau kamu baca ini, berarti aku nggak sempat selesai. Siapa pun kamu, tolong jangan biarkan aku jadi berkas ke-24 yang ditutup."

Design this email quietly, with no horror effects. Then the **CASE:24** title and a button to open the Laporan Akhir.

### Ending B: Kasus Ditutup (timer reaches 00:00)

- The screen goes dark. In the dark, only the sound of a door closing softly.
- For a moment the warehouse CCTV frame returns: the closed side door. Then it is gone.
- Text appears line by line in an official-document style:

> CASE:24 — DITUTUP. Tersangka: Aris.

- Buttons: **Ulangi Time Trial** (restarts from section 12, not the whole level) and **Lihat Laporan Akhir**.

Neither ending uses words like "Menang", "Kalah", "Game Over", "Benar", or "Salah".

## 14. Laporan Akhir (Final Report)

A document-style report the student can export as PDF for the teacher. Sections:

- Ringkasan Kartu Kasus.
- Daftar bukti B-01 to B-17 with hash values and status (ditemukan / terlewat).
- Istilah yang dipelajari: "n/30", Poin Analis, and badges earned, as information only, never as a grade.
- Kronologi yang disusun pemain.
- Klasifikasi FACT / INFERENCE / UNVERIFIED with the player's answers.
- Kesimpulan pelaku and the attached evidence.
- Integritas bukti: whether the quarantine was run ("bukti sempat dihapus atas perintah").
- Tersangka yang dibersihkan: Raka, Aris.
- Skor per level, stars, and time.
- Tahapan forensik: Collection, Examination, Analysis, Reporting, each mapped to the level where it was practiced.

The report never judges with "benar" or "salah". It shows which evidence the player used and which they missed. Include an "Ekspor PDF" button, a print-friendly light variant of the report, and editable fields for student name, class, and school.

## 15. Recurring desktop components and overlays

**HUD (top bar):** CASE:24 logo, "LEVEL n · Nama Level", "Bukti x/16" with a progress bar, the current puzzle chip (e.g. "P2 · HEX HEADER"), Jurnal, Bukti, settings icon, and the in-game clock.

**App dock (left):** Email, Terminal, HEX, Audio, EXIF, Log Sistem, Intranet, Bukti, Catatan. Locked apps are dim with a padlock until the story unlocks them. Unread or new items get a small red dot.

**Taskbar (bottom):** NOVA, open windows, sound and network icons, date, and the computer name **forensik-07**.

**Objectives panel (right):** "TUJUAN · P1 CLI RECOVERY" style, with done (struck through, green check), active (amber), and pending states.

**NOVA hint bubble:** the animated NOVA character (orb with eyes, see Istilah Baru v2), label, short text. States: idle, speaking, hint level 1/2/3, and glitched (Level 3 blackout, flickering text); map them to the Siaga, Berpikir, Senang, and Waspada expressions.

**Jurnal Investigasi:** saved questions, dragged EXIF data, pinned messages, notes, and the **Kamus** tab of Istilah Baru terms.

**Inventaris Bukti:** list with B-codes, filters Kuat / Pendukung / Belum, new-evidence toast "B-05 ditambahkan".

**Terminal:** prompt `aris@forensik-07:~/kasus24$`, command history, progress bars, success/error/warning line colors, blinking cursor, error hints after three mistakes.

**Window chrome:** the dot-button title bars from the mockups, with active and inactive states, and a "REC" indicator where relevant.

**Room-status chips:** "Lampu utama padam", "Pintu tidak terkunci", "Sensor pintu: tidak ada aktivitas". These communicate horror events without full-screen effects and remain readable in School-Friendly Mode.

**Dialogue history:** an overlay with only lines already seen, grouped by level.

**Istilah Baru (New Term) pop-up:** the game is played by beginners, so the first time a technical term appears in a level, a short glossary card explains it in plain Indonesian. Base it on `08-istilah-baru-hash.png` (in context) and `09-istilah-baru-komponen.png` (variants and behavior). NOVA delivers it, so it uses NOVA's cyan accent on a dark panel; do not introduce a new accent color.

- **Anatomy:** header with an "Aa" icon, the label "ISTILAH BARU", and a counter ("Level 1 · 3/10"); the term as a heading, with an optional small mono subtitle (e.g. "SHA-256"); a 1–2 sentence plain-language explanation (body text, 18 px or more at 1920 × 1080); an amber dashed **IBARATNYA** box holding one everyday analogy; an optional mini example (mono, e.g. two short hashes that differ completely); the line "↳ Tersimpan otomatis di Jurnal › Kamus"; a footer with the checkbox "Jangan tampilkan lagi", **Lewati** (Esc), and the primary **Mengerti** (Enter).
- **Placement:** anchored next to the term with a small pointer, never centered over the puzzle. The term itself gets a cyan dashed underline and a soft glow; the window containing it stays above a light scrim, the rest of the desktop dims. Never cover the active input, the hex bytes being edited, a slider in use, or a dragged card.
- **Behavior:** appears only the first time the term shows up in that level, once per save profile (Ulangi Level does not show it again; Kasus Baru does). Gameplay pauses while it is open. Mengerti and Lewati both close it and both add the term to the Kamus; Lewati marks it "DILEWATI" there. "Jangan tampilkan lagi" turns all future pop-ups into Kamus-only mode. One pop-up per step: if two terms appear together, show a paged variant ("1/2", dots, **Lewati semua** and **Berikutnya →**). Opening animation: the standard 180–260 ms panel open; with Kurangi gerakan, no slide. Fully keyboard-accessible.
- **Never during the Time Trial.** Every term used there (hash, SHA-256, server, upload, Propam) is introduced earlier; the Propam/server card appears after NOVA's line and before the countdown starts.
- **Lighting variants:** normal, dimmed, and blackout (red-black surface, cyan label kept), matching the scene behind it.
- **Content rules:** no spoilers, no culprit names, no "benar/salah". NOVA's spoken line and the card must not repeat each other word for word; the card is the short summary the player can reread.
- **Jurnal › Kamus tab:** a searchable list of every term seen so far with its level tag (L1/L2/L3), progress "n/30", the selected term expanded to its one-line summary, and skipped terms marked "DILEWATI".

Use exactly these 30 terms (title · one-line meaning · trigger). Full explanations and analogies are in `case24-istilah-baru.md` if attached; otherwise write 1–2 plain sentences plus one everyday analogy for each.

| Level | Term | Short meaning | Trigger |
|---|---|---|---|
| 1 | Forensik digital | Finding and examining evidence on digital devices for court | Opening caption |
| 1 | Disk image | Complete copy of the disk, deleted parts included | Hadi's email |
| 1 | Hash (SHA-256) | File fingerprint; one changed byte changes it completely | NOVA: "Caranya dengan hash." |
| 1 | Chain of Custody | Record of who held the evidence, when, and why | Custody panel opens |
| 1 | Terminal | Giving the computer typed commands | First Terminal focus |
| 1 | File terhapus & recover | Deleted files stay until overwritten | `scan --deleted` output |
| 1 | Header file | Start of a file that says what type it is | "header rusak" line |
| 1 | Enkripsi | Scrambling a message so only key holders can read it | Opening the .enc file |
| 1 | Caesar cipher | Shifting each letter by a fixed number | "kunci chat = geser 3" |
| 1 | FACT / UNVERIFIED | Backed by evidence vs. not yet backed | Kartu Kasus classification |
| 2 | Byte & heksadesimal | Smallest data unit, written as two hex characters | HEX Editor opens (paged with the next term if needed) |
| 2 | Signature file | First bytes that identify the file type | NOVA's signature line |
| 2 | ASCII | Table turning byte values into letters | Hint 1 "Lihat kolom ASCII" |
| 2 | JPG / JFIF | Common photo format and its marker text | Aris: "JFIF... itu foto JPG." |
| 2 | Penanda akhir file (FF D9) | Bytes that end a JPG; data after them is hidden | NOVA mentions FF D9 |
| 2 | Steganografi | Hiding a message inside another file | Stego Extractor opens |
| 2 | Satreskrim | Police criminal investigation unit | Mira's hidden message |
| 2 | Malware & karantina | Harmful program; isolating a suspect file | Quarantine email |
| 2 | Salinan kerja vs image asli | Work on a copy; the original stays untouched | Decision dialog opens |
| 2 | Frekuensi (Hz) | How fast sound vibrates; voice is 300 Hz–3.4 kHz | Waveform Viewer opens |
| 2 | Low Cut / High Cut / Noise Gate | Filters that remove hum, hiss, and quiet noise | First slider touch |
| 2 | Metadata / EXIF | Data about a photo: time, GPS, camera | EXIF Viewer opens |
| 2 | INFERENCE | Reasonable conclusion not directly observed | Level 2 classification |
| 3 | Log sistem | Automatic record of logins and actions | Log Sistem opens |
| 3 | Alamat IP | A device's address on a network | IP column first seen |
| 3 | IP privat | Address valid only inside a local network (10.x) | NOVA's private-IP line |
| 3 | Akun & kredensial | Identity and password; whoever knows them can log in | Aris: "Itu... akunku." |
| 3 | Intranet | Internal site reachable only inside the office | Intranet opens |
| 3 | Propam | Police unit that investigates police misconduct | NOVA's "server Propam" line, before the timer |
| 3 | Server & upload | Central computer; sending a file to it | Paged with Propam, before the timer |

**Istilah Baru v2: illustrated, interactive term cards (this supersedes the static card above where they differ).** Students found the static card dull, so each term is now an eye-catching, animated **term card** with up to four short steps. Base it on `10-istilah-baru-interaktif.png`, `11-istilah-baru-cara-belajar.png`, `12-kamus-koleksi-kartu.png`, `13-ilustrasi-animasi-nova.png`, and the motion reference `istilah-baru-demo.gif`.

- **Header:** NOVA as an animated mentor character (see NOVA below), the "ISTILAH BARU" label, and a collection chip "◆ Kartu n/30" (amber). Under it, three step pills: **Kenalan**, **Coba sendiri**, **Cek cepat** (done = green check, active = cyan, pending = dim). Hide a pill when the term has no such step.
- **1 · Kenalan:** a 16:6 animated illustration panel at the top of the card (dark cyan grid, 2–4 s seamless loop, flat vector in the game palette, no people, no gore), then the term, the 1–2 sentence explanation, and a pill button "↻ Balik kartu: lihat ibaratnya". Clicking flips the card in 3D (600 ms) to the **IBARATNYA** side: amber dashed surface, NOVA in the "Senang" expression, the analogy in large text, and "↻ Balik lagi".
- **2 · Coba sendiri** (11 terms only): one small toy that proves the idea. Hash: type text and watch the SHA-256 change live, with changed characters in amber and a "59/64 karakter berubah" meter. Caesar: a 0–25 shift slider on "KASUS". Byte & hex: a 0–255 slider showing the hex value. ASCII: type a letter, see its hex. IP privat: drag three addresses into Privat / Publik boxes. Steganografi: "scrub" a photo with the cursor to reveal a hidden word. Frekuensi: low/high tone buttons with a moving wave. Filters: one slider that removes hum. Terminal: type `help` in a mini terminal.
- **3 · Cek cepat:** one question, two option cards (A/B). A wrong pick shakes gently (350 ms), turns amber, and NOVA replies "Hampir." with a hint; retry allowed. A right pick turns green with "Tepat!" and "+10". After two misses, show the answer and still award the card with an amber **ULANGI** stamp. Never use the word "Salah".
- **4 · Kartu terkumpul:** the mini card flips in with a slight overshoot (700 ms), a green **DIKUASAI** stamp slams on (350 ms), 4–6 sparks burst, "+10 Poin Analis" counts up, and the card visibly flies to the Jurnal icon in the HUD. Show the level progress toward the badge ("7 lagi untuk lencana Penjaga Bukti").
- **Mode singkat:** in tense beats (the Propam/server cards right before the Time Trial) show only the Kenalan side, no quiz; the rest is playable later from the Kamus.
- **Skip:** Lewati (Esc) works on every step; the card still enters the Kamus as "belum dikuasai".
- **No puzzle spoilers:** examples never use the answer of the active puzzle (e.g. no `FF D8 FF` before P2 is solved).

**Illustration set:** draw one looping illustration per term (30 total) in one consistent style: flat vector shapes, 2 px cyan/green/amber strokes, soft glow, the cyan grid background, one clear motion idea each. Required examples, as drawn in `13-ilustrasi-animasi-nova.png`: Hash (file → flowing hex → fingerprint draws itself, a scan line sweeps, a green check pops), Disk image (a copy beam fills a green "SALINAN" disk), Enkripsi ("HALO" enters a padlock, the shackle closes, "KDOR" comes out), Steganografi (a magnifier sweeps a photo and reveals a glowing word), Alamat IP (an envelope packet travels along a dotted road to the house with the matching address, which pings), Frekuensi (a wide slow wave above a tight fast wave). Ideas for the other terms are in the "Ilustrasi animasi" column of `case24-istilah-baru.md`. With Kurangi gerakan on, show each illustration as its final still frame.

**NOVA as an animated mentor:** keep the cyan orb from the mockups but give it two simple rounded eyes. Idle: floats 4 px on a 3 s loop and blinks every 4 s. Expressions as component variants: **Siaga** (default), **Senang** (eyes as upward arcs; card earned, right answer), **Berpikir** (eyes glance sideways, animated "..." ; hints), **Waspada** (slanted eyes, red tint, occasional glitch; Level 3 blackout). Never a human face. Use the same character in the NOVA hint bubble everywhere.

**Kamus as a card album (Jurnal › "Kamus · Koleksi Kartu"):** rows per level with mini cards (collected = cyan glow, ULANGI = amber, not yet seen = dashed "?" placeholder, Level 3 row locked until Level 3). Header shows "Terkumpul 14/30 · Dikuasai 12" and the Poin Analis total. Selecting a card shows it large with "↻ Balik kartu" and "▶ Main lagi Coba sendiri". A **Lencana** panel shows three level badges (earned = solid green glow, in progress = amber ring filled by progress, locked = dashed padlock): Level 1 **Penjaga Bukti**, Level 2 **Pembaca Byte**, Level 3 **Pelacak Jejak**; all 30 cards earn **Analis Forensik Muda**. New-card toast at the bottom right: mini card, "Kartu baru: ASCII", "+10 Poin Analis · 4/13 Level 2".

**Light interactive touches on other screens** (same motion language, keep horror pacing intact; none during the Time Trial except the existing ones):

- New evidence: the evidence card flips in, then flies into the Bukti icon, which bounces and shows a counter bump.
- Terminal: tappable command-suggestion chips above the prompt for beginners (e.g. `help`, `scan --deleted`), fading out after Level 1.
- P2 HEX Editor: optional drag-a-byte-chip input from the signature table into the broken slots, alongside typing.
- P4 Waveform: the clarity meter pulses and the transcript words "un-blur" with a small pop as each threshold passes.
- Chat Viewer: pinning stamps a red pin with a little bounce; the pin counter fills like a progress ring.
- Kartu Kasus and classification: answers are chips dragged into FACT / INFERENCE / UNVERIFIED slots that snap with a soft click.
- Level result: stars fill one by one, collected term cards fan out, and the level badge stamps on if earned.
- Hover and press on every clickable item: 100–160 ms lift or glow, with a quiet click sound.

Position dialogue and hints so they never cover the active puzzle field, the hex bytes being edited, the slider being moved, or the evidence card being dragged.

## 16. State and prototype logic

Represent these states coherently:

- Fresh session / no save.
- Level 1, 2, 3 in progress, each with its puzzle sub-steps.
- Apps locked and unlocked over the story.
- Quarantine choice made (Jalankan or Periksa), which changes B-17 and the Final Report.
- Evidence count from 0/16 to 16/16 (plus optional B-17).
- Lighting state: normal, dimmed, blackout, alarm.
- Suspect panel: empty, "Aris (kamu)" auto-filled, all three cards.
- Time Trial running, paused, failed, succeeded.
- Ending A seen, Ending B seen.
- Game completed (Final Report available from the menu).
- School-Friendly Mode on and off for every horror beat.
- Istilah Baru: each term unseen / seen / skipped per save; pop-ups on or Kamus-only.
- Pause and settings return context.

Save checkpoints at the start of each level, after each puzzle, and at the start of the Time Trial. New Game and Ulangi Level reset progress while keeping settings. Esc closes the topmost window before opening pause. Clicks on overlays must not pass through to the desktop underneath.

Use Figma variables and conditional interactions where available; otherwise use clearly connected state frames and component variants. Label simulated persistence and engine-dependent behavior (typing, hash calculation, audio filtering, PDF export) in the handoff. Do not claim the prototype is a finished game.

**Spoiler control (developer-only facts):** Kompol R. Hadi is the culprit, he stole Aris's credentials, and Mira is dead. Keep these out of the main menu, level-select descriptions, loading text, save previews, tooltips, How to Play, and any screen before the moment the story reveals them.

## 17. Motion, atmosphere, and sound annotations

Use restrained transitions:

- Windows open with a short scale-and-fade.
- Terminal lines type in; progress bars fill smoothly.
- Recovered photos clear from a glitch.
- Chat messages appear one at a time with a typing indicator.
- Evidence cards snap to the board; red string draws between pins.
- Lighting changes are slow fades over the whole UI, except the blackout, which is instant.
- Istilah Baru cards: illustration loops 2–4 s, 3D flip 600 ms, quiz shake 350 ms, card earned 700 ms overshoot + 350 ms stamp + sparks; NOVA floats and blinks. Reduced motion shows still frames and cross-fades instead.

Timing references:

- Button feedback: 100–160 ms.
- Window and panel open: 180–260 ms.
- Scene and lighting fades: 600–1200 ms.
- Blackout: instant cut, then a 400 ms settle of the monitor glow.

Reduced motion removes glitch, flicker, shake, and parallax but keeps state changes understandable.

Annotate sound cues: rain (heavy, then drizzle), computer fan, fan surge, wall clock, desk-lamp click, email notification, terminal key clicks, success and error beeps, whisper (or static in School-Friendly Mode), corridor footsteps, AC stopping, door lock click, door handle, connection drop, upload complete, flashlight. No audio files are supplied, so keep these as handoff notes unless a clearly labeled prototype sound is added.

## 17b. Animated, playable treatment of the core screens

Students get bored by static screens, so every core screen has ambient motion and at least one hands-on interaction, in the same motion language as the Istilah Baru cards. Use `mockups/animasi/semua-layar-demo.mp4` (or the GIF) as the motion reference and `mockups/animasi/01…07-*-animasi.png` as the resting frames. Open `case24-mockups.html` in a browser to try them. Motion must keep the quiet, tense mood: slow ambient loops, quick tactile feedback, no cartoon bounce on horror beats. Every effect has a Kurangi gerakan (reduced motion) fallback.

- **01 Menu utama:** two layers of diagonal rain over the scene; CRT monitor flickers subtly with a slow rolling scan band; the case-file lines type in one by one on load; the red/cyan title layers glitch-jitter every few seconds; the "MIRA?" polaroid sways slightly; the desk light flickers rarely. Menu items: hover or arrow keys move a green highlight bar with a blinking ">" cursor. NOVA sits on the desk under the monitor: "NOVA OS siap. Selamat malam, Analis." with a blinking caret.
- **02 Pilih level:** cards tilt in 3D toward the cursor and lift 6 px; the in-progress Level 2 card has a slow amber pulse, its waveform draws itself in a loop with a moving playhead, and its progress bar fills on load; Level 1 stars shimmer; clicking the locked Level 3 card shakes it with a tooltip "Selesaikan Level 2 dulu". A NOVA bubble under the cards nudges the player ("Tinggal 2 puzzle lagi…").
- **03 Desktop + Terminal P1:** terminal commands type themselves, output lines appear in sequence, and the recovery progress bar fills block by block; the Email dock badge and the active objective checkbox pulse. Under the prompt, beginner **command chips** (`help`, `ls /deleted_logs`, `cat chat_mira_raka.log`) type and run the command when clicked. Recovering files or reading the chat pops a slide-up **evidence toast** (mini card, "Bukti baru: B-01…", "+1 bukti") that flies toward the Bukti icon.
- **04 HEX Editor P2:** the four broken bytes pulse red. Each byte in the signature table is a clickable/draggable **byte chip**; chips fill the four dashed slots in order (pop animation), clicking a slot empties it. Simpan & Buka with the wrong bytes shakes the slots and NOVA ("Berpikir") gives the three-step hint, highlighting the JPG row on the third try. The right bytes turn the header green, the status to "✓ Foto terbuka", and the preview glitch-clears into the warehouse photo, followed by the B-04 toast and NOVA "Senang".
- **05 Waveform P4:** the playhead sweeps the waveform while playing (▶/⏸ toggle, live timestamp) and the spectrum bars bounce. All three filter sliders are draggable: each shows its live value and a status line ("✓ pas" green, "hampir…" amber, "geser…" grey), the red cut zones on the spectrum grow and shrink with Low Cut and High Cut, the Kejelasan Suara number and bar update in real time (red → amber → green), and each transcript word un-blurs as clarity passes its threshold. At 90% or more, "💾 Simpan bukti B-06" slides in and NOVA switches to "Senang".
- **06 Papan bukti:** red strings draw themselves from pin to pin on load; cards lift and can be dragged anywhere, and the strings follow live. Click one card, then another, to tie a new string (green while the reason is being chosen) and show a "Terhubung" toast. The locked CCTV card shakes with "🔒 Rekaman terenkripsi". The unknown "??" chronology node pulses.
- **07 Time Trial:** the countdown ticks live and pulses faster under 30 seconds; the red vignette breathes; the threat chat slides in and shakes once; the padlock in the door chip jiggles; NOVA appears in its "Waspada" expression. The terminal accepts typed commands: an unknown command shows "! perintah tidak dikenal" and a floating "−3 detik"; `reconnect --route backup` → `upload_server --resume` (bar fills to 100%) → `verify_upload` succeeds, the countdown turns green and stops, the alarm calms, and the screen flashes green once.

Additional components for section 18: rain layer, CRT flicker/scan band, glitch title, menu highlight bar, tilt card, command chip, evidence toast, byte chip and byte slot (empty, filled, wrong, right), draggable slider with status line, live clarity meter, blur-to-sharp transcript word, draggable evidence card (rest, hover, lifted, selected), animated red string, live countdown (normal, last 30 s, success), penalty float "−3 detik".

## 18. Reusable design system and file organization

Create foundations for colors (including the four lighting states), typography, spacing, borders and radii (small, as in the mockups), scanline and glow textures, icons, focus states, and motion.

Create reusable components for:

- Main-menu items and level cards.
- Standard, primary, secondary, and danger buttons.
- Tabs, sliders, toggles, and selects.
- Window chrome and the NOVA OS desktop frame (HUD, dock, taskbar).
- Terminal lines (command, output, success, warning, error) and progress bars.
- Hex grid row, signature table, byte input.
- Waveform, spectrum, filter sliders, clarity meter, transcript.
- EXIF table, mini map pin, location timeline.
- Log table rows with internal/external tags.
- Chat bubbles, email view, internal chat pop-up.
- Evidence card (with pin, B-code, type, and FACT/INFERENCE/UNVERIFIED tag), inventory row, red string.
- Chronology track and slots.
- Suspect card with evidence slots.
- NOVA bubble, Aris caption, tutorial callout and spotlight.
- Istilah Baru pop-up (single, paged, normal/dimmed/blackout), highlighted-term style, and Kamus list row (seen, selected, skipped).
- Istilah Baru v2 term card with step variants (Kenalan front/back, Coba sendiri, Cek cepat idle/hampir/tepat, Kartu terkumpul, Mode singkat), illustration frame, collection chip, mini album card (collected, ULANGI, unseen, locked), badge (earned, in progress, locked), new-card toast.
- NOVA character with Siaga, Senang, Berpikir, and Waspada variants.
- Room-status chips and the School-Friendly chip.
- Decision dialog (quarantine), confirmation dialogs, pause and settings overlays.
- Level result screen, ending screens, Final Report blocks.

Use Auto Layout for panels and lists; keep exact positioning where an app window mirrors a mockup.

Organize the file into pages:

1. Brief & Asset Map.
2. Foundations.
3. Components & Variants.
4. Menus & Settings.
5. Level 1: Identifikasi Kasus.
6. Level 2: Penemuan Bukti.
7. Level 3: Pengungkapan Pelaku.
8. Time Trial & Endings.
9. Laporan Akhir.
10. Prototype Flows & Handoff.

Keep all UI text editable. Document outdated mockup content you corrected, provisional frames (desk scene, photos, CCTV, map), intended sound, and implementation dependencies outside the player-facing screens.

## 19. Required prototype coverage

Provide connected frames or states for:

- Main menu: fresh, in-progress, completed.
- Kasus Baru confirmation.
- Level select with completed, in-progress, and locked cards.
- Loading / NOVA OS boot.
- Settings, each tab, School-Friendly Mode on and off.
- Cara Bermain.
- Kredit.
- Quit confirmation and closing screen.
- Level 1 opening (monitor reflection).
- Assignment email and missing-person file.
- Hash verification with Chain of Custody.
- P1 recover and decrypt.
- Chat Viewer with pinning and the fan/lamp horror beat.
- Kartu Kasus with the "Raka mengancam Mira" classification.
- Level 1 result with the "MRA" flash.
- Level 2 opening (dimmed).
- P2 HEX Editor: broken, wrong answer, fixed.
- P3 Stego Extractor and Mira's hidden message.
- Quarantine email and decision dialog, both branches.
- P4 Waveform Viewer at low, 68%, and 90%.
- Whisper and reflection beat, full and School-Friendly versions.
- P5 EXIF Viewer, map, IMG_0926 comparison, location history and call log.
- Evidence classification.
- Level 2 result with dimming and footsteps.
- Level 3 opening.
- System log, network device list, forensik-07 reveal, blackout.
- Suspect panel with "Aris (kamu)".
- Intranet: shift attendance, access-card log, vehicle log.
- Evidence Board and chronology in blackout.
- Desk scene and sticky note.
- CCTV player: playback, frame capture, plate, watch, last frame.
- Name the culprit, with NOVA's responses.
- Hadi's last message and the door unlocking.
- Time Trial: running, connection drop, reconnect, success, failure.
- Ending A with epilogue and Mira's scheduled email.
- Ending B with "CASE:24 — DITUTUP. Tersangka: Aris."
- Laporan Akhir and its print/PDF variant.
- Pause, Ulangi Level and Kembali ke Menu confirmations.
- Dialogue history, Jurnal (including the Kamus tab), Inventaris.
- Istilah Baru: the hash pop-up in Level 1, one paged example in Level 2 (Byte & heksadesimal), one blackout example in Level 3 (IP privat), Mengerti, Lewati, and "Jangan tampilkan lagi".
- Playable states from section 17b: menu highlight, level-card tilt and locked shake, command chips and evidence toast, HEX byte chips with wrong and right result, waveform sliders at low, near, and ≥90% clarity, evidence-card drag and new string, Time Trial typed commands with penalty and success.
- Istilah Baru v2: the full hash card flow (Kenalan → flip → Coba sendiri → Cek cepat hampir/tepat → Kartu terkumpul), one Coba sendiri toy per level, Mode singkat (Propam), the Kamus album, a badge being earned on the Level 1 result, and the new-card toast.

Reuse components and scene masters. Do not duplicate screens only to increase the frame count.

## 20. Completion criteria

Before finishing, verify:

- The title and visual identity match `01-menu-utama.png`.
- The supplied mockups are used as the visual base for their matching screens.
- Every outdated mockup value listed in section 2 has been corrected to version 2.
- New screens (Intranet, quarantine dialog, desk scene, CCTV player, suspect panel, endings, Final Report) belong to the same game.
- The prototype supports a complete route from Kasus Baru through all three levels to both endings and the Final Report.
- Continue, locked states, confirmations, and replay behave meaningfully.
- The computer name forensik-07 is visible before the Level 3 reveal.
- The four lighting states are applied consistently.
- Every horror beat has a School-Friendly Mode version.
- Every Istilah Baru term appears once per level at its trigger, can be skipped, never covers the active puzzle, never appears during the Time Trial, and is listed in the Kamus.
- Every core screen (01–07) has the ambient motion and the interaction listed in section 17b, each with a reduced-motion fallback, and none breaks the horror pacing.
- Every term card has an animated illustration, a flip side with the analogy, and either a Coba sendiri toy or a Cek cepat question; the Kamus album and the three level badges are connected in the prototype; the motion matches `istilah-baru-demo.gif`.
- No violence, body, or blood is shown; Mira's death appears only in epilogue text.
- The culprit and twists are not spoiled on any screen before the story reveals them.
- FACT / INFERENCE / UNVERIFIED always appear as words, not only colors.
- The Time Trial is the only timer in the game.
- Neither the endings nor the Final Report use "benar", "salah", "menang", or "kalah".
- Text is readable at 1366 × 768.
- No menu leads to an unexplained dead end.
- Missing or simulated functionality is documented in the handoff.

Deliver the cohesive visual theme, reusable UI system, supporting screens, and connected full-game prototype. Keep the work faithful to **CASE:24**, story version 2, and the supplied mockups.
