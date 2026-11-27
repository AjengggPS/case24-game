-- CASE:24 - DATABASE TAMBAHAN (02)
-- Jalankan di SQL Editor project CASE:24 milik sendiri.
-- Prasyarat: public.game_saves sudah dibuat. Tidak menghapus atau mengubah game_saves.
-- Struktur baru belum terhubung dengan game.js versi saat ini.
begin;

grant usage on schema public to authenticated;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(btrim(nickname)) between 2 and 24),
  show_on_leaderboard boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.levels (
  id smallint primary key check (id between 1 and 3),
  title text not null,
  description text not null
);

insert into public.levels (id, title, description) values
  (1, 'Identifikasi Kasus', 'Memeriksa berkas, hash, pemulihan data, dekripsi dan percakapan.'),
  (2, 'Penemuan Bukti', 'Memeriksa HEX, steganografi, audio, EXIF dan klasifikasi bukti.'),
  (3, 'Identifikasi Pelaku', 'Memeriksa log, intranet, papan bukti, CCTV dan kesimpulan.')
on conflict (id) do nothing;

create table if not exists public.level_results (
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id smallint not null references public.levels(id),
  score integer not null default 0 check (score >= 0),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  mistakes integer not null default 0 check (mistakes >= 0),
  hints_used integer not null default 0 check (hints_used >= 0),
  completed boolean not null default false,
  verified boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, level_id)
);

create table if not exists public.evidence_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  evidence_code text not null check (evidence_code ~ '^B-[0-9]{2}$'),
  evidence_title text not null check (char_length(evidence_title) between 1 and 150),
  found_at timestamptz not null default now(),
  primary key (user_id, evidence_code)
);

create table if not exists public.learning_materials (
  id text primary key,
  title text not null,
  explanation text not null,
  case_example text not null
);

insert into public.learning_materials (id, title, explanation, case_example) values
  ('hash', 'Hash & SHA-256', 'Hash adalah sidik jari digital data. SHA-256 menghasilkan 256 bit, biasanya ditulis 64 karakter heksadesimal. Bandingkan dua nilai untuk memeriksa apakah salinan berubah; kecocokan tidak membuktikan siapa pembuat file.', 'Di CASE:24, bandingkan image laptop Mira dengan catatan penyitaan.'),
  ('custody', 'Chain of Custody', 'Riwayat siapa yang menerima, menyimpan, memindahkan dan memeriksa bukti, serta kapan kegiatan itu dilakukan.', 'Catat pemeriksa, waktu dan hash salinan sebelum analisis.'),
  ('recovery', 'Data recovery', 'Upaya memulihkan data yang terhapus atau rusak. Tidak semua data dapat dipulihkan, terutama jika sudah tertimpa.', 'Cari folder /deleted_logs pada salinan kerja, bukan mengubah media asli.'),
  ('decrypt', 'Enkripsi & dekripsi', 'Enkripsi membuat data tidak terbaca tanpa kunci. Dekripsi mengembalikan data agar dapat dibaca. Caesar adalah latihan sederhana, bukan keamanan modern.', 'Baca catatan Mira untuk mencari kunci pergeseran.'),
  ('evidence', 'Barang bukti digital', 'Data yang relevan untuk penyelidikan; sumber dan konteksnya harus dicatat.', 'Simpan laporan orang hilang dan pesan terkait, jangan langsung menuduh.'),
  ('hex', 'HEX & file signature', 'HEX adalah notasi basis 16. Beberapa byte awal file dapat membantu mengenali formatnya; header saja tidak menjamin file utuh.', 'Cari penanda JPEG pada foto Mira.'),
  ('stego', 'Steganografi', 'Menyembunyikan informasi di dalam atau bersama media lain. Dalam latihan ini pesan ditambahkan setelah penanda akhir JPEG, bukan disisipkan ke piksel.', 'Periksa byte setelah FF D9.'),
  ('wave', 'Waveform & filter audio', 'Waveform menunjukkan perubahan amplitudo terhadap waktu. Filter dapat mengurangi frekuensi yang mengganggu; kualitas hasil tetap perlu didengarkan.', 'Bandingkan rekaman latihan sebelum dan sesudah filter.'),
  ('exif', 'Metadata & EXIF', 'Metadata menjelaskan data. EXIF pada foto dapat menyimpan waktu, model kamera dan koordinat jika tersedia. Metadata dapat diubah, jadi bukan bukti tunggal.', 'Bandingkan metadata IMG_0423.jpg dengan catatan lain.'),
  ('classify', 'Fakta, inferensi, belum terverifikasi', 'Fakta didukung bukti; inferensi adalah kesimpulan yang ditarik dari bukti; klaim belum terverifikasi belum punya dukungan memadai.', 'Jangan menganggap Raka pelaku hanya karena ia kontak terakhir.'),
  ('log', 'Log sistem & IP address', 'Log mencatat peristiwa. IP mengenali antarmuka pada jaringan, bukan secara otomatis orang di depan komputer.', 'Cocokkan login dan penghapusan folder dengan kartu akses.'),
  ('board', 'Korelasi & kronologi', 'Korelasi menghubungkan bukti yang relevan. Kronologi menyusun kejadian berdasarkan waktu dan tanggal.', 'Hubungkan bukti login dengan catatan akses; jangan menyamakan korelasi dengan kepastian pelaku.'),
  ('cctv', 'CCTV & frame', 'Frame adalah satu gambar dalam rekaman. Simpan waktu rekaman, sumber, serta tangkapan yang relevan; jangan hanya menilai dari gambar buram.', 'Tangkap frame saat plat kendaraan dapat dibaca.'),
  ('report', 'Laporan forensik', 'Laporan memuat metode, sumber bukti, temuan, keterbatasan, dan kesimpulan yang dapat ditelusuri.', 'Pisahkan hal yang diketahui dari dugaan.')
on conflict (id) do nothing;

create table if not exists public.learning_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  material_id text not null references public.learning_materials(id),
  studied_at timestamptz not null default now(),
  primary key (user_id, material_id)
);

create table if not exists public.puzzle_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  puzzle_id text not null check (puzzle_id in ('email', 'hash', 'recover', 'decrypt', 'chat', 'card', 'hex', 'stego', 'quarantine', 'wave', 'exif', 'classify', 'log', 'intranet', 'board', 'desk', 'cctv', 'culprit', 'lastmsg', 'tt')),
  is_correct boolean not null,
  used_hint boolean not null default false,
  attempted_at timestamptz not null default now()
);

-- Katalog: pemain masuk boleh membaca, tetapi tidak boleh mengedit materi.
do $$
declare t text;
begin
  foreach t in array array['levels','learning_materials'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from public, anon, authenticated', t);
    execute format('grant select on table public.%I to authenticated', t);
    execute format('drop policy if exists catalog_read on public.%I', t);
    execute format('create policy catalog_read on public.%I for select to authenticated using (true)', t);
  end loop;
end $$;

-- Data pemain: hanya pemilik baris dapat membaca dan menulis.
do $$
declare t text;
begin
  foreach t in array array['profiles','evidence_progress','learning_progress','puzzle_attempts'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from public, anon, authenticated', t);
    execute format('grant select, insert on table public.%I to authenticated', t);
    execute format('drop policy if exists own_read on public.%I', t);
    execute format('create policy own_read on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('drop policy if exists own_insert on public.%I', t);
    execute format('create policy own_insert on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

-- Profil bisa diperbarui oleh pemiliknya; riwayat aktivitas bersifat append-only.
grant update (nickname, show_on_leaderboard) on public.profiles to authenticated;
drop policy if exists own_update on public.profiles;
create policy own_update on public.profiles for update to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Hasil permainan dikirim browser: belum terpercaya untuk peringkat resmi.
-- verified hanya dapat diubah oleh backend/admin terpercaya di masa depan.
alter table public.level_results enable row level security;
revoke all on table public.level_results from public, anon, authenticated;
grant select on public.level_results to authenticated;
grant insert (user_id, level_id, score, duration_seconds, mistakes, hints_used, completed, updated_at)
  on public.level_results to authenticated;
grant update (score, duration_seconds, mistakes, hints_used, completed, updated_at)
  on public.level_results to authenticated;
drop policy if exists result_read on public.level_results;
create policy result_read on public.level_results for select to authenticated
using ((select auth.uid()) = user_id);
drop policy if exists result_insert on public.level_results;
create policy result_insert on public.level_results for insert to authenticated
with check ((select auth.uid()) = user_id and not verified);
drop policy if exists result_update on public.level_results;
create policy result_update on public.level_results for update to authenticated
using ((select auth.uid()) = user_id and not verified)
with check ((select auth.uid()) = user_id and not verified);

-- Leaderboard sengaja belum dibuka untuk pemain.
-- security_invoker menghormati RLS. Admin dapat meninjau hasil yang telah diverifikasi.
-- Jangan memberi akses global sampai backend verifikasi skor dan privasi selesai.
create or replace view public.leaderboard with (security_invoker = true) as
select dense_rank() over (order by sum(r.score) desc, sum(r.duration_seconds) asc) as rank,
       p.nickname, sum(r.score) as total_score,
       sum(r.duration_seconds) as total_duration_seconds, count(*) as levels_completed
from public.level_results r
join public.profiles p on p.user_id = r.user_id
where r.completed and r.verified and p.show_on_leaderboard
 group by p.user_id, p.nickname;
revoke all on public.leaderboard from public, anon, authenticated;

commit;
