// Tes regresi otomatis untuk 6 bug yang sudah dilaporkan dan diperbaiki.
// Jalankan: npm run test:e2e
// Perlu Playwright + Chromium terpasang (npm i -D playwright && npx playwright install chromium)
// jika belum ada paket ini secara global di mesinmu.
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';

const PORT = 5190;
const URL = `http://127.0.0.1:${PORT}/`;

// Harus sama persis dengan `sequence` di src/game.js (urutan tahap yang punya `meta`).
const SEQUENCE = ['email','hash','recover','decrypt','chat','card','hex','stego','quarantine','wave','exif','classify','log','intranet','board','desk','cctv','culprit','lastmsg','tt'];
const prefixOf = id => SEQUENCE.slice(0, SEQUENCE.indexOf(id));

let chromium;
try {
  // require (bukan import) karena Playwright biasanya tersedia lewat NODE_PATH global,
  // yang hanya dipakai oleh resolusi CommonJS, bukan oleh import() ESM.
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('Playwright belum terpasang. Jalankan: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function enterStage(page, { visited, checkpoint, cfg }) {
  await page.addInitScript(({ snap, cfgOverride }) => {
    localStorage.setItem('case24Save:v2:offline', JSON.stringify(snap));
    if (cfgOverride) localStorage.setItem('case24ReviewSettings', JSON.stringify(cfgOverride));
  }, {
    snap: { version: 1, stats: {}, attempts: [], checkpoint, visited, collected: [], learned: [], failed: false, conclusion: '' },
    // istilah:false — tes ini memeriksa mekanik tahap, bukan kartu "Istilah Baru",
    // yang punya alur dan tombolnya sendiri (sudah tidak jadi tanggung jawab tes ini).
    cfgOverride: Object.assign({ istilah: false }, cfg || {}),
  });
  await page.goto(URL);
  await page.click('button:has-text("Lewati opening")');
  await page.click('button:has-text("Lanjutkan Investigasi")');
  const skip = page.locator('#storyskip');
  if (await skip.count()) await skip.click();
}

async function feedbackClass(page) {
  return page.locator('#feedback').getAttribute('class');
}

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('Bug 1 — membuka tahap lama tidak memundurkan checkpoint', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: SEQUENCE, checkpoint: 'tt' });
  await page.waitForSelector('text=Pengiriman darurat');
  await page.click('button:has-text("Terminal")'); // buka tahap lama "hash" lewat dock
  await page.waitForSelector('text=Verifikasi salinan laptop');
  await page.click('footer.taskbar >> text=Menu utama');
  await page.click('button:has-text("Lanjutkan Investigasi")');
  await page.waitForSelector('text=Pengiriman darurat');
  assert((await page.content()).includes('Pengiriman darurat'), 'Resume seharusnya tetap kembali ke tahap tt, bukan hash');
  await ctx.close();
});

test('Bug 2 — timer tidak mati saat tahap upload diulang', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: SEQUENCE, checkpoint: 'tt', cfg: { friendly: false } });
  await page.waitForSelector('#ttclock');
  const first = parseInt(await page.locator('#ttclock').textContent());
  await delay(1300);
  const second = parseInt(await page.locator('#ttclock').textContent());
  assert(second < first, `Jam harus berkurang (awal ${first}, setelah 1.3 detik ${second})`);
  await ctx.close();
});

test('Bug 3 — timer tidak reset saat keluar lalu masuk lagi ke tahap upload', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('tt'), checkpoint: 'tt', cfg: { friendly: false } });
  await page.waitForSelector('#ttclock');
  await delay(1500);
  const v1 = parseInt(await page.locator('#ttclock').textContent());
  await page.click('footer.taskbar >> text=Menu utama');
  await delay(800);
  await page.click('button:has-text("Lanjutkan Investigasi")');
  const skip2 = page.locator('#storyskip');
  if (await skip2.count()) await skip2.click();
  await page.waitForSelector('#ttclock');
  const v2 = parseInt(await page.locator('#ttclock').textContent());
  assert(v2 < v1, `Jam tidak boleh kembali ke ~180 setelah keluar-masuk menu (sebelum ${v1}, sesudah ${v2})`);
  await ctx.close();
});

test('Bug 4 — perintah terminal menerima huruf besar/kecil dan spasi ganda', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('hash'), checkpoint: 'hash' });
  await page.fill('#cmd', 'HASH  MIRA-LT01.img');
  await page.locator('#cmdform button').click();
  await page.waitForSelector('#compare button#same', { timeout: 3000 });
  assert(await page.locator('#compare button#same').count() > 0, 'Perintah dengan huruf besar dan spasi ganda seharusnya tetap dikenali');
  await ctx.close();
});

test('Bug 5a — chat harus tepat 4 pesan kunci, bukan menandai semua', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('chat'), checkpoint: 'chat' });
  const pins = page.locator('[data-pin]');
  const n = await pins.count();
  for (let i = 0; i < n; i++) await pins.nth(i).click();
  await page.click('#pincheck');
  assert((await feedbackClass(page)).includes('bad'), 'Menandai semua 11 pesan seharusnya ditolak');
  assert(await page.locator('#continue').isDisabled(), 'Tahap belum boleh selesai');
  for (let i = 0; i < n; i++) await pins.nth(i).click(); // lepas semua
  for (const idx of [0, 1, 6, 8]) await page.locator(`[data-pin="${idx}"]`).click();
  await page.click('#pincheck');
  assert((await feedbackClass(page)).includes('ok'), 'Tepat 4 pesan kunci seharusnya diterima');
  await ctx.close();
});

test('Bug 5b — CCTV harus benar-benar diputar, tidak cukup digeser', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('cctv'), checkpoint: 'cctv' });
  await page.fill('#ck', 'BB-0158');
  await page.locator('#cctvkey button').click();
  await page.waitForSelector('#videoarea:not([hidden])');
  await page.$eval('#seek', el => { el.value = 14; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.click('#capture');
  await page.$eval('#seek', el => { el.value = 24; el.dispatchEvent(new Event('input', { bubbles: true })); });
  assert(await page.locator('#continue').isDisabled(), 'Tanpa pernah menekan Putar, tahap tidak boleh selesai hanya dari menggeser posisi');
  await page.click('#playc');
  await delay(600);
  await page.click('#playc'); // jeda
  await page.$eval('#seek', el => { el.value = 14; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.click('#capture');
  assert(await page.locator('#continue').isEnabled(), 'Setelah benar-benar memutar rekaman dan menangkap frame yang valid, tahap harus selesai');
  await ctx.close();
});

test('Bug 5c — audio tidak bisa disimpan tanpa pernah diputar', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('wave'), checkpoint: 'wave' });
  await page.$eval('#range0', el => { el.value = 300; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.$eval('#range1', el => { el.value = 3400; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.$eval('#range2', el => { el.value = 45; el.dispatchEvent(new Event('input', { bubbles: true })); });
  assert(await page.locator('#savewave').isDisabled(), 'Simpan bukti belum boleh aktif sebelum audio diputar, walau filter sudah pas');
  await page.click('#playfiltered');
  assert(await page.locator('#savewave').isEnabled(), 'Setelah audio setelah-filter diputar dan filter pas, Simpan bukti harus aktif');
  await ctx.close();
});

test('Bug 5d — alasan kesimpulan tidak boleh teks asal-asalan', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('culprit'), checkpoint: 'culprit' });
  await page.click('button:has-text("Kompol R. Hadi")');
  for (const code of ['B-16', 'B-11', 'B-12']) await page.locator(`[data-ev="${code}"]`).click();
  await page.fill('#why', 'aaaaaaaaaa');
  await page.click('#conclude');
  assert((await feedbackClass(page)).includes('bad'), '"aaaaaaaaaa" seharusnya ditolak sebagai alasan');
  await page.fill('#why', 'Kartu akses dan kendaraan cocok dengan waktu rekaman CCTV');
  await page.click('#conclude');
  assert((await feedbackClass(page)).includes('ok'), 'Alasan yang masuk akal seharusnya diterima');
  await ctx.close();
});

test('Bug 6 — pilihan karantina harus berarti, tidak dua-duanya berhasil', async (browser) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await enterStage(page, { visited: prefixOf('quarantine'), checkpoint: 'quarantine' });
  await page.click('#run');
  assert((await feedbackClass(page)).includes('bad'), 'Opsi "jalankan karantina" seharusnya tidak langsung berhasil');
  assert(await page.locator('#continue').isDisabled(), 'Tahap belum boleh selesai dari opsi yang salah');
  await page.click('#preserve');
  assert(await page.locator('#continue').isEnabled(), 'Opsi "pertahankan salinan kerja" seharusnya berhasil');
  await ctx.close();
});

const server = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: String(PORT) }, stdio: 'pipe' });
await new Promise((resolve, reject) => {
  const onData = d => { if (String(d).includes('http://')) { server.stdout.off('data', onData); resolve(); } };
  server.stdout.on('data', onData);
  server.on('error', reject);
  setTimeout(() => reject(new Error('Server tidak siap dalam 5 detik')), 5000);
});

const browser = await chromium.launch({ headless: true });
let failed = 0;
for (const { name, fn } of tests) {
  try {
    await fn(browser);
    console.log('✓ ' + name);
  } catch (e) {
    failed++;
    console.log('✗ ' + name + '\n  ' + e.message);
  }
}
await browser.close();
server.kill();
console.log(`\n${tests.length - failed}/${tests.length} tes lolos.`);
process.exit(failed ? 1 : 0);
