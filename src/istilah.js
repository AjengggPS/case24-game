// CASE:24 · "Istilah Baru"
// Kartu istilah yang muncul sekali saat istilah pertama kali dipakai di sebuah tahap.
// Modul ini dimuat setelah game.js dan hanya "membungkus" fungsi yang sudah ada
// (navigate, journal, settings), jadi alur game asli tidak diubah.
(function(){
'use strict';

// [id, level, nama, penjelasan, ibaratnya, ilustrasi[utama, pendukung, gaya], cobaSendiri|null, cekCepat|null, modeSingkat]
const ISTILAH=[
['forensik',1,'Forensik digital','Ilmu mencari, mengamankan, dan memeriksa bukti dari perangkat digital (laptop, HP, server) supaya bisa dipakai di pengadilan.','Seperti detektif yang memeriksa sidik jari di TKP, tapi TKP-nya ada di dalam komputer.',['💻','🔍','scan'],null,['Mana yang termasuk bukti digital?',['Riwayat chat di HP','Sidik jari di gelas'],0]],
['diskimage',1,'Disk image','Salinan utuh seluruh isi hard disk, termasuk bagian yang sudah dihapus. Pemeriksaan dilakukan pada salinan ini, bukan pada laptop asli.','Seperti memfotokopi seluruh buku harian, lengkap dengan halaman yang dicoret, lalu yang dibaca fotokopinya supaya aslinya tetap utuh.',['💽','📄','copy'],null,['Kenapa yang diperiksa disk image?',['Supaya lebih cepat','Supaya bukti asli tetap utuh'],1]],
['terminal',1,'Terminal','Aplikasi untuk memberi perintah ke komputer dengan mengetik teks, bukan dengan klik ikon.','Seperti memesan makanan dengan menulis pesanan lengkap di kertas, bukan menunjuk gambar di menu.',['⌨️','›_','type'],'terminal',null],
['hash',1,'Hash (SHA-256)','Kode unik yang dihitung dari isi file. Jika satu byte saja berubah, hash-nya ikut berubah total, jadi hash dipakai untuk membuktikan file tidak diubah.','Seperti sidik jari file: dua file yang isinya sama persis punya sidik jari yang sama.',['📄','🫆','stamp'],'hash',['Satu huruf di file diubah. Hash-nya…',['Berubah sedikit','Berubah total'],1]],
['custody',1,'Chain of Custody','Catatan siapa saja yang memegang barang bukti, kapan, dan untuk apa, sejak disita sampai diperiksa.','Seperti buku serah terima paket: setiap orang yang menerima harus tanda tangan dan menulis jamnya.',['📦','✍️','pass'],null,['Apa yang dicatat di Chain of Custody?',['Siapa memegang bukti dan kapan','Harga barang bukti'],0]],
['recover',1,'File terhapus & pemulihan','File yang dihapus biasanya belum benar-benar hilang; komputer hanya menandai tempatnya "boleh ditimpa". Selama belum ditimpa data baru, file itu masih bisa dipulihkan.','Seperti mencoret judul bab di daftar isi buku: halamannya masih ada sampai ada yang menulis di atasnya.',['🗑️','📄','pop'],null,['File yang baru dihapus biasanya…',['Langsung hilang selamanya','Masih ada sampai ditimpa'],1]],
['header',1,'Header file','Bagian paling awal sebuah file yang memberi tahu komputer jenis file itu dan cara membukanya. Jika rusak, file tidak bisa dibuka.','Seperti label di sampul kardus: kalau labelnya sobek, orang tidak tahu isinya apa.',['📦','🏷️','stamp'],null,['Header file rusak. Akibatnya…',['File tidak bisa dibuka','Ukuran file jadi nol'],0]],
['jfif',1,'JPG / JFIF','JPG adalah format foto yang paling umum. Tulisan "JFIF" di dalam file adalah tanda bahwa file itu foto JPG.','Seperti tulisan "Made in Indonesia" di kemasan: menunjukkan asal dan jenis barangnya.',['🖼️','✨','pop'],null,['Tulisan JFIF di dalam file berarti…',['Foto JPG','File audio'],0]],
['enkripsi',1,'Enkripsi','Cara mengacak isi pesan supaya hanya orang yang punya kuncinya yang bisa membaca. File berakhiran .enc artinya terenkripsi.','Seperti menulis surat dengan kode rahasia yang hanya kamu dan sahabatmu tahu.',['✉️','🔒','lock'],null,['Siapa yang bisa membaca pesan terenkripsi?',['Siapa saja','Pemegang kunci'],1]],
['caesar',1,'Caesar cipher','Enkripsi sederhana yang menggeser setiap huruf sejumlah langkah di alfabet. Mudah dibobol karena hanya ada 25 kemungkinan geseran.','Seperti sandi "geser 3": A jadi D, B jadi E. Cukup geser balik untuk membacanya.',['🔤','🔄','spin'],'caesar',null],
['byte',2,'Byte & heksadesimal (hex)','Byte adalah satuan kecil data yang dibaca komputer. HEX Editor menampilkan setiap byte sebagai dua karakter 0–9 dan A–F, misalnya 4A atau 7F.','Seperti menulis harga dengan kode singkat: "FF" sebenarnya angka 255, hanya ditulis lebih pendek.',['🔢','🧮','spin'],'byte',null],
['signature',2,'Signature file (magic number)','Beberapa byte pertama yang menjadi tanda tangan jenis file. Contohnya, file PDF selalu diawali 25 50 44 46 (tulisan "%PDF").','Seperti kode awal nomor HP yang menunjukkan operatornya.',['📁','🔑','pop'],null,['25 50 44 46 adalah tanda file…',['PDF','Foto'],0]],
['ascii',2,'ASCII','Tabel yang mengubah angka byte menjadi huruf. Kolom ASCII di HEX Editor menunjukkan teks yang tersembunyi di antara angka.','Seperti kamus kecil: angka 74 artinya huruf J, 70 artinya F.',['🎰','🔠','spin'],'ascii',null],
['ffd9',2,'Penanda akhir file (FF D9)','Foto JPG selalu ditutup dengan byte FF D9. Data apa pun setelah penanda ini tidak ikut ditampilkan sebagai gambar.','Seperti tulisan "TAMAT" di buku: halaman setelahnya bisa berisi catatan rahasia yang tidak dibaca orang.',['📕','📝','pop'],null,['Data setelah FF D9…',['Membuat foto lebih terang','Tidak ditampilkan sebagai gambar'],1]],
['stego',2,'Steganografi','Teknik menyembunyikan pesan di dalam file lain, misalnya di dalam foto, sehingga orang lain tidak sadar pesannya ada.','Seperti menulis dengan tinta tak kasat mata di balik foto.',['🖼️','🔍','scan'],'stego',null],
['satreskrim',2,'Satreskrim','Satuan Reserse Kriminal: unit di kepolisian yang menyelidiki kasus kejahatan.','Seperti "tim detektif" di kantor polisi.',['🛡️','🔍','scan'],null,['Satreskrim bertugas…',['Menyelidiki kejahatan','Mengatur lalu lintas'],0]],
['malware',2,'Malware & karantina','Malware adalah program jahat (misalnya virus). Karantina berarti memisahkan atau menghapus file yang dicurigai berbahaya.','Seperti mengisolasi pasien yang dicurigai menular, sebelum diperiksa dokter.',['🦠','🫙','lock'],null,['Malware adalah…',['Program jahat','File rusak biasa'],0]],
['salinan',2,'Salinan kerja vs image asli','Analis bekerja di salinan kerja. Image asli disimpan terpisah dan tidak pernah diubah, jadi file yang hilang dari salinan bisa dipulihkan lagi.','Seperti mengerjakan soal di fotokopi; kalau coretanmu salah, master soalnya masih bersih.',['📄','🔐','copy'],null,['File di salinan kerja terhapus. Image asli…',['Ikut terhapus','Tetap utuh'],1]],
['frekuensi',2,'Frekuensi (Hz)','Seberapa cepat getaran suara. Suara berat punya frekuensi rendah, suara cempreng tinggi; suara manusia ada di sekitar 300 Hz–3,4 kHz.','Seperti senar gitar: senar besar bunyinya rendah, senar kecil bunyinya tinggi.',['🎸','〰️','wave'],'frekuensi',null],
['filter',2,'Filter (Low Cut, High Cut, Noise Gate)','Low Cut membuang suara yang terlalu rendah (dengung), High Cut membuang yang terlalu tinggi (desis), Noise Gate membisukan suara yang terlalu pelan.','Seperti saringan teh: ampas yang terlalu besar dan terlalu halus dibuang, tehnya lolos.',['🍵','〰️','wave'],'filter',null],
['exif',2,'Metadata / EXIF','Data tentang data. Foto menyimpan EXIF: kapan, di mana (GPS), dan dengan kamera apa foto diambil.','Seperti cap tanggal dan alamat di belakang foto cetak zaman dulu.',['📷','📍','pop'],null,['Mana yang BUKAN isi EXIF?',['Waktu foto diambil','Perasaan pemotret'],1]],
['fact',2,'FACT / UNVERIFIED','FACT adalah pernyataan yang didukung bukti. UNVERIFIED adalah pernyataan yang belum punya bukti, walaupun terdengar meyakinkan.','Seperti gosip di kelas: "katanya" belum tentu benar sampai ada buktinya.',['🗂️','❓','pass'],null,['"Kata teman, dia pulang jam 10", tanpa bukti lain, termasuk…',['FACT','UNVERIFIED'],1]],
['inference',2,'INFERENCE','Kesimpulan yang masuk akal dari beberapa bukti, tetapi belum dilihat langsung. Berbeda dengan FACT.','Seperti melihat jalan basah lalu menyimpulkan "tadi hujan". Masuk akal, tapi bisa saja ada yang menyiram jalan.',['🌧️','❔','pop'],null,['"Jalan basah, jadi tadi hujan" termasuk…',['FACT','INFERENCE'],1]],
['log',3,'Log sistem','Catatan otomatis tentang siapa yang login, kapan, dari mana, dan melakukan apa di sebuah sistem.','Seperti buku tamu satpam yang mencatat jam masuk dan keluar setiap orang.',['📒','🕒','type'],null,['Log sistem dibuat oleh…',['Komputer, otomatis','Ditulis tangan petugas'],0]],
['ip',3,'Alamat IP','Nomor alamat setiap perangkat di jaringan, misalnya 10.24.7.12, supaya data tahu harus dikirim ke mana.','Seperti alamat rumah untuk pengiriman paket.',['📦','🏠','fly'],null,['Alamat IP dipakai untuk…',['Menentukan tujuan data','Menyimpan password'],0]],
['ipprivat',3,'IP privat','Alamat IP yang hanya berlaku di dalam satu jaringan lokal (gedung, sekolah). Alamat yang diawali 10. adalah IP privat.','Seperti nomor ruang kelas: hanya berarti di dalam sekolah itu, tidak bisa dipakai sebagai alamat dari luar.',['🏢','🚪','pop'],'ipprivat',null],
['intranet',3,'Intranet','Situs internal yang hanya bisa dibuka dari dalam jaringan kantor, berisi data seperti absensi, kartu akses, dan log kendaraan.','Seperti papan pengumuman di ruang guru: hanya orang di dalam sekolah yang bisa melihatnya.',['📌','🚪','pop'],null,['Intranet bisa dibuka dari…',['Dalam jaringan kantor','Mana saja'],0]],
['akun',3,'Akun & kredensial','Akun adalah identitas pengguna di sistem; kredensial adalah nama pengguna dan password untuk masuk. Siapa pun yang tahu password bisa login atas nama orang lain.','Seperti kunci loker: siapa pun yang memegang kuncinya bisa membuka loker itu, bukan hanya pemiliknya.',['🔑','🗄️','pass'],null,['Jika password-mu diketahui orang lain, dia bisa…',['Login atas namamu','Tidak bisa apa-apa'],0]],
['propam',3,'Propam','Divisi Profesi dan Pengamanan Polri: unit yang memeriksa pelanggaran yang dilakukan oleh anggota polisi sendiri.','Seperti guru BK yang menangani pelanggaran oleh pengurus OSIS.',['🛡️','⚖️','stamp'],null,['Propam memeriksa…',['Pelanggaran anggota polisi','Kasus lalu lintas'],0],true],
['server',3,'Server & upload','Server adalah komputer pusat yang menyimpan data untuk banyak orang. Upload artinya mengirim file dari komputermu ke server.','Seperti menitipkan berkas ke kantor pos pusat supaya salinannya aman di tempat lain.',['🗄️','☁️','fly'],null,['Upload artinya…',['Mengirim file ke server','Menghapus file'],0],true]
].map(([id,level,nama,arti,ibarat,art,coba,cek,singkat])=>({id,level,nama,arti,ibarat,art,coba,cek,singkat:!!singkat}));
const byId=Object.fromEntries(ISTILAH.map(t=>[t.id,t]));

// Tahap game → istilah yang dikenalkan (urut). Time Trial (tt) sengaja kosong:
// Propam dan server dikenalkan di "Pesan terakhir", sebelum timer berjalan.
const TRIGGER={email:['forensik','diskimage'],hash:['terminal','hash','custody'],recover:['recover','header','jfif'],decrypt:['enkripsi','caesar'],hex:['byte','signature','ascii'],stego:['ffd9','stego'],quarantine:['satreskrim','malware','salinan'],wave:['frekuensi','filter'],exif:['exif'],classify:['fact','inference'],log:['log','ip','ipprivat'],intranet:['intranet','akun'],lastmsg:['propam','server']};
const BADGES={1:'Penjaga Bukti',2:'Pembaca Byte',3:'Pelacak Jejak'};

// ---------- penyimpanan (per profil simpanan, terpisah dari snapshot game) ----------
const key=()=>'case24Istilah:'+(typeof saveKey==='function'?saveKey():'offline');
function load(){try{const s=JSON.parse(localStorage.getItem(key())||'null');if(s&&typeof s.cards==='object')return s}catch{}return{cards:{},points:0}}
function store(s){try{localStorage.setItem(key(),JSON.stringify(s))}catch{}}
const enabled=()=>cfg.istilah!==false;
function setCard(id,status){const s=load();const prev=s.cards[id];if(status==='dikuasai'&&prev!=='dikuasai')s.points=(s.points||0)+10;if(!prev||prev==='disimpan'||prev==='dilewati'||status==='dikuasai')s.cards[id]=status;store(s);return s}
const countAll=s=>Object.keys(s.cards).filter(k=>byId[k]).length;
const levelDone=(s,lv)=>ISTILAH.filter(t=>t.level===lv).every(t=>s.cards[t.id]==='dikuasai');

// ---------- ilustrasi & NOVA ----------
const art=t=>`<div class="ib-art ia-${t.art[2]}" aria-hidden="true"><span class="ib-main">${t.art[0]}</span><span class="ib-sub">${t.art[1]}</span><i class="ib-beam"></i><i class="ib-spark"></i></div>`;
const nova=(mood,say)=>`<div class="ib-nova ib-${mood}"><div class="ib-orb"><img src="assets/images/nova.svg" alt=""></div><p>${say}</p></div>`;

// ---------- mini "coba sendiri" ----------
function fnv(str){let h=0x811c9dc5;for(const c of new TextEncoder().encode(str)){h^=c;h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')}
async function sha(str){try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));return[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return(fnv(str)+fnv(str+'1')+fnv(str+'2')+fnv(str+'3')).repeat(2)}}
const caesar=(s,n)=>s.replace(/[A-Z]/g,c=>String.fromCharCode((c.charCodeAt(0)-65+n)%26+65));
const TRY={
 terminal:{html:`<p>Ketik <b class="mono">help</b> lalu tekan Enter.</p><div class="ib-term mono" id="ibtout">aris@latihan:~$</div><input id="ibtin" class="mono" autocomplete="off" aria-label="Terminal latihan" placeholder="help">`,init(el,ok){const i=el.querySelector('#ibtin'),o=el.querySelector('#ibtout');i.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();e.stopPropagation();const v=i.value.trim();i.value='';o.innerHTML+=`<br>$ ${esc(v)}<br>`+(v==='help'?'perintah: help · ls · hash · scan · recover':'perintah belum dikenali, coba "help"');if(v==='help')ok()}}},
 hash:{html:`<p>Ketik teks apa saja. Ubah satu huruf dan lihat sidik jarinya berubah total.</p><input id="ibhin" value="Mira" aria-label="Teks untuk di-hash"><p class="ib-hash mono" id="ibhout">…</p>`,init(el,ok){const i=el.querySelector('#ibhin'),o=el.querySelector('#ibhout');let n=0;const u=async()=>{o.textContent=await sha(i.value);if(++n>2)ok()};i.oninput=u;u()}},
 caesar:{html:`<p>Geser slider sampai kata sandinya terbaca.</p><p class="ib-big mono" id="ibcout">NDVXV</p><input type="range" id="ibcin" min="0" max="25" value="0" aria-label="Geser huruf"><small>Geser: <b id="ibcn">0</b></small>`,init(el,ok){const i=el.querySelector('#ibcin');i.oninput=()=>{const n=+i.value;el.querySelector('#ibcn').textContent=n;const w=caesar('NDVXV',(26-n)%26);el.querySelector('#ibcout').textContent=w;if(w==='KASUS'){el.querySelector('#ibcout').classList.add('green');ok()}}}},
 byte:{html:`<p>Geser angka 0–255 dan lihat tulisan hex-nya.</p><p class="ib-big mono"><span id="ibbd">116</span> = <span class="green" id="ibbh">74</span></p><input type="range" id="ibbin" min="0" max="255" value="116" aria-label="Nilai byte">`,init(el,ok){const i=el.querySelector('#ibbin');let n=0;i.oninput=()=>{el.querySelector('#ibbd').textContent=i.value;el.querySelector('#ibbh').textContent=(+i.value).toString(16).toUpperCase().padStart(2,'0');if(++n>3)ok()}}},
 ascii:{html:`<p>Ketik huruf, lihat angka hex yang disimpan komputer.</p><input id="ibain" maxlength="12" value="CASE" aria-label="Huruf"><p class="ib-big mono green" id="ibaout"></p>`,init(el,ok){const i=el.querySelector('#ibain'),o=el.querySelector('#ibaout');let n=0;const u=()=>{o.textContent=[...i.value].map(c=>c.charCodeAt(0).toString(16).toUpperCase().padStart(2,'0')).join(' ');if(++n>2)ok()};i.oninput=u;u()}},
 stego:{html:`<p>Gosok foto dengan kursor (atau jari) untuk memunculkan pesan tersembunyi.</p><div class="ib-stego" id="ibsg"><span>PESAN RAHASIA: LIHAT DI BALIK FOTO</span><canvas width="300" height="110"></canvas></div>`,init(el,ok){const c=el.querySelector('canvas'),x=c.getContext('2d');x.fillStyle='#4a5a6a';x.fillRect(0,0,300,110);x.fillStyle='#8aa';for(let k=0;k<70;k++)x.fillRect(Math.random()*300,Math.random()*110,3,3);let n=0;x.globalCompositeOperation='destination-out';const rub=e=>{const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;x.beginPath();x.arc((p.clientX-r.left)*300/r.width,(p.clientY-r.top)*110/r.height,16,0,7);x.fill();if(++n===40)ok()};c.onmousemove=rub;c.ontouchmove=e=>{e.preventDefault();rub(e)}}},
 frekuensi:{html:`<p>Dengarkan bedanya. (Pastikan suara aktif.)</p><div class="row"><button id="iblow">▶ Nada rendah · 150 Hz</button><button id="ibhigh">▶ Nada tinggi · 1200 Hz</button></div><svg viewBox="0 0 300 50" class="ib-wave"><path id="ibwp" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,init(el,ok){const heard=new Set();const draw=f=>{el.querySelector('#ibwp').setAttribute('d',Array.from({length:150},(_,j)=>`${j?'L':'M'}${j*2} ${25+18*Math.sin(j*f/150)}`).join(' '))};draw(150);const tone=f=>{draw(f);heard.add(f);try{const C=window.AudioContext||window.webkitAudioContext,a=new C(),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.08*cfg.master/100*cfg.sfx/100;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.6);o.onended=()=>a.close()}catch{}if(heard.size===2)ok()};el.querySelector('#iblow').onclick=()=>tone(150);el.querySelector('#ibhigh').onclick=()=>tone(1200)}},
 filter:{html:`<p>Geser Low Cut sampai dengung (garis tebal di bawah) hilang.</p><svg viewBox="0 0 300 60" class="ib-wave"><path id="ibfp" fill="none" stroke="currentColor" stroke-width="2"/></svg><label>Low Cut: <b id="ibfn">0</b> Hz<input type="range" id="ibfin" min="0" max="400" value="0"></label>`,init(el,ok){const i=el.querySelector('#ibfin');const draw=()=>{const hum=Math.max(0,1-i.value/300);el.querySelector('#ibfn').textContent=i.value;el.querySelector('#ibfp').setAttribute('d',Array.from({length:150},(_,j)=>`${j?'L':'M'}${j*2} ${30+8*Math.sin(j*.9)+16*hum*Math.sin(j*.08)}`).join(' '));if(hum===0)ok()};i.oninput=draw;draw()}},
 ipprivat:{html:`<p>Klik tiap alamat untuk memilih Privat atau Publik.</p><div class="stack" id="ibips"></div>`,init(el,ok){const ips=[['10.24.7.12',1],['36.81.2.90',0],['10.0.0.5',1]];const box=el.querySelector('#ibips');const st={};box.innerHTML=ips.map(([ip],n)=>`<div class="row between ib-ip"><span class="mono">${ip}</span><span><button data-ip="${n}" data-v="1">Privat</button> <button data-ip="${n}" data-v="0">Publik</button></span></div>`).join('');box.onclick=e=>{const b=e.target.closest('button[data-ip]');if(!b)return;const n=+b.dataset.ip,v=+b.dataset.v;box.querySelectorAll(`[data-ip="${n}"]`).forEach(x=>x.classList.toggle('active',x===b));st[n]=v===ips[n][1];b.closest('.ib-ip').classList.toggle('ib-wrong',!st[n]);if(ips.every((_,k)=>st[k]))ok()}}}
};

// ---------- kartu pop-up ----------
let queue=[],node=null,onDone=null,replay=false;
function open(ids,done,isReplay=false){queue=ids.slice();onDone=done||null;replay=isReplay;const total=queue.length;showCard(0,total)}
function finishAll(){node?.remove();node=null;document.removeEventListener('keydown',keys,true);if(!storyNode){app.inert=false;const r=q('.reviewbar');if(r)r.inert=false}const cb=onDone;onDone=null;queue=[];if(typeof stageStarted!=='undefined')stageStarted=Date.now();cb&&cb()}
function keys(e){if(!node)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();node.querySelector('[data-ib="skip"]')?.click()}else if(e.key==='Enter'&&!(e.target instanceof HTMLInputElement)&&!e.target.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();node.querySelector('[data-ib="next"]:not([hidden])')?.click()}}
function showCard(n,total){
 const t=byId[queue[n]];if(!t){finishAll();return}
 const short=t.singkat&&!replay;
 const steps=short?['kenal']:['kenal',...(t.coba?['coba']:[]),...(t.cek?['cek']:[])];
 let s=0,tries=0,result=short?'disimpan':'dikuasai';
 node?.remove();node=document.createElement('section');node.className='ib-overlay'+(t.level===3?' ib-blackout':'');node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label','Istilah Baru: '+t.nama);
 document.body.append(node);app.inert=true;const r=q('.reviewbar');if(r)r.inert=true;document.addEventListener('keydown',keys,true);
 const head=`<div class="ib-head"><span class="ib-tag">${replay?'KAMUS':'ISTILAH BARU'}</span><span class="mono muted">${total>1?`${n+1}/${total} · `:''}LEVEL ${t.level}</span></div>`;
 const dots=()=>`<div class="ib-steps">${steps.map((x,k)=>`<i class="${k<s?'done':k===s?'now':''}">${{kenal:'Kenalan',coba:'Coba sendiri',cek:'Cek cepat'}[x]}</i>`).join('')}<i class="${s>=steps.length?'now':''}">Kartu</i></div>`;
 const foot=(nextLabel,hideNext=false)=>`<div class="ib-foot">${replay?'':`<label class="ib-off"><input type="checkbox" id="iboff"> Jangan tampilkan Istilah Baru lagi</label>`}<span class="spacer"></span><button class="ghost" data-ib="skip">${replay?'Tutup':'Lewati'} <kbd>Esc</kbd></button><button class="primary" data-ib="next" ${hideNext?'hidden':''}>${nextLabel} <kbd>Enter</kbd></button></div>`;
 function draw(){
  const step=steps[s];let body='';
  if(step==='kenal')body=`<div class="ib-flip" id="ibflip" tabindex="0" role="button" aria-label="Balik kartu"><div class="ib-face ib-front">${art(t)}<h2>${t.nama}</h2><p>${t.arti}</p><small class="ib-hint">↻ Klik kartu untuk melihat “Ibaratnya”</small></div><div class="ib-face ib-back"><div class="eyebrow">IBARATNYA</div><p class="ib-analogy">${t.ibarat}</p><small class="ib-hint">↻ Klik untuk kembali</small></div></div>${nova('siaga',short?'Singkat saja dulu. Detailnya bisa dibaca di Kamus nanti.':'Kenalan dulu. Balik kartunya kalau mau versi sehari-hari.')}`;
  else if(step==='coba')body=`<h2>${t.nama} · Coba sendiri</h2><div class="ib-try" id="ibtry">${TRY[t.coba].html}</div>${nova('berpikir','Coba saja. Tidak ada yang bisa rusak di sini.')}`;
  else if(step==='cek')body=`<h2>Cek cepat</h2><p>${t.cek[0]}</p><div class="stack ib-quiz">${t.cek[1].map((o,k)=>`<button class="choice" data-ans="${k}">${o}</button>`).join('')}</div>${nova('siaga','Pilih satu.')}`;
  else body=`<div class="ib-got">${art(t)}<div class="ib-card-mini"><b>${t.nama}</b><span class="ib-stamp ${result}">${result.toUpperCase()}</span></div>${result==='dikuasai'?'<p class="ib-points">+10 Poin Analis</p>':''}<p class="muted">Kartu masuk ke Jurnal › Kamus. ${countAll(load())}/${ISTILAH.length} kartu terkumpul.</p></div>${nova('senang',result==='ulangi'?'Tidak apa-apa. Kartunya tetap kamu simpan, coba lagi dari Kamus nanti.':'Bagus. Satu istilah lagi kamu kuasai.')}`;
  const last=s>=steps.length,label=last?(n+1<total?'Istilah berikutnya':'Kembali ke investigasi'):(step==='kenal'?'Mengerti':'Lanjut');
  node.innerHTML=`<div class="ib-card">${head}${dots()}<div class="ib-body">${body}</div>${foot(label,step==='cek')}</div>`;
  node.querySelector('[data-ib="next"]')?.focus();
  const flip=node.querySelector('#ibflip');if(flip){const f=()=>{flip.classList.toggle('flipped');play('click')};flip.onclick=f;flip.onkeydown=e=>{if(e.key===' '){e.preventDefault();f()}}}
  if(step==='coba'){const el=node.querySelector('#ibtry');TRY[t.coba].init(el,()=>{if(!el.classList.contains('ib-ok')){el.classList.add('ib-ok');play('confirm')}})}
  if(step==='cek')node.querySelectorAll('[data-ans]').forEach(bn=>bn.onclick=()=>{const k=+bn.dataset.ans;if(k===t.cek[2]){bn.classList.add('active');play('confirm');setTimeout(()=>{s++;enter()},cfg.reduce?0:450)}else{tries++;bn.classList.add('ib-no');bn.disabled=true;play('error');node.querySelector('.ib-card').classList.remove('ib-shake');void node.offsetWidth;node.querySelector('.ib-card').classList.add('ib-shake');const p=node.querySelector('.ib-nova p');if(tries>=2){result='ulangi';node.querySelectorAll('[data-ans]')[t.cek[2]].classList.add('active');p.textContent='Jawabannya yang ini. Kartu tetap kamu dapat.';setTimeout(()=>{s++;enter()},cfg.reduce?600:1400)}else{p.textContent='Hampir. Ingat lagi “Ibaratnya”, lalu coba sekali lagi.';node.querySelector('.ib-nova').className='ib-nova ib-berpikir'}}});
  node.querySelector('[data-ib="next"]').onclick=()=>{if(s>=steps.length){n+1<total?showCard(n+1,total):finishAll();return}s++;enter()};
  node.querySelector('[data-ib="skip"]').onclick=()=>{offCheck();if(!replay)for(const id of queue.slice(n))if(!load().cards[id])setCard(id,'dilewati');finishAll()};
 }
 function offCheck(){const c=node?.querySelector('#iboff');if(c?.checked){cfg.istilah=false;save()}}
 function enter(){if(s>=steps.length){offCheck();setCard(t.id,result);play('evidence')}draw();if(s>=steps.length&&!enabled()&&!replay){/* pemain mematikan pop-up: selesai setelah kartu ini */queue=queue.slice(0,n+1);total=n+1}}
 if(!replay)setCard(t.id,load().cards[t.id]||'disimpan');
 draw();
}

// ---------- kait ke alur game ----------
function pending(id){const s=load();return(TRIGGER[id]||[]).filter(k=>!s.cards[k])}
function maybeShow(id){
 if(!enabled()||current()!==id)return;const list=pending(id);if(!list.length)return;
 if(storyNode){const cb=storyCallback;storyCallback=()=>{if(current()===id)open(list,cb);else cb&&cb()};return}
 setTimeout(()=>{if(current()===id&&!node&&!storyNode&&!modalroot.innerHTML)open(list)},cfg.reduce?0:400);
}
function decorate(id){
 const s=load(),n=countAll(s);
 if(id==='r1'||id==='r2'||id==='report'){const lv=id==='r1'?1:id==='r2'?2:0;const badges=[1,2,3].filter(l=>(lv?l===lv:true)&&levelDone(s,l)).map(l=>`<span class="ib-badge">🏅 ${BADGES[l]}</span>`).join('')+(n===ISTILAH.length&&ISTILAH.every(t=>s.cards[t.id]==='dikuasai')&&!lv?'<span class="ib-badge">🎖️ Analis Forensik Muda</span>':'');
  const html=`<div class="card ib-summary"><b>Istilah yang dipelajari: ${n}/${ISTILAH.length}</b>${lv?` <small class="muted">(Level ${lv}: ${ISTILAH.filter(t=>t.level===lv&&s.cards[t.id]).length}/${ISTILAH.filter(t=>t.level===lv).length})</small>`:''}<p class="muted" style="margin:.3rem 0 0">Info belajar, bukan nilai.</p>${badges?`<div class="row" style="margin-top:.5rem">${badges}</div>`:''}</div>`;
  const host=id==='report'?q('.report'):q('.simplepage .card');if(host)host.insertAdjacentHTML(id==='report'?'beforeend':'afterend',html)}
}
const _navigate=navigate;
navigate=function(id){_navigate(id);try{if(current()===id){decorate(id);maybeShow(id)}}catch(e){console.warn('Istilah Baru:',e)}};

// Jurnal → Kamus (album kartu) dan Pengaturan → toggle.
// Tombol Pengaturan di header sudah memegang fungsi settings() asli sejak game.js dimuat,
// jadi tambahan dipasang dengan mengamati isi modal, bukan dengan mengganti fungsinya.
function kamusHTML(){const s=load(),n=countAll(s);return`<section class="ib-kamus"><div class="row between"><h3>Kamus · Koleksi kartu</h3><span class="chip">${n}/${ISTILAH.length} · ${s.points||0} Poin Analis</span></div><p class="muted">Istilah yang sudah muncul (dibaca atau dilewati) tersimpan di sini. Klik kartu untuk membuka lagi, termasuk Coba sendiri dan Cek cepat.</p>${[1,2,3].map(lv=>`<h4>Level ${lv}${levelDone(s,lv)?` · <span class="ib-badge">🏅 ${BADGES[lv]}</span>`:''}</h4><div class="ib-album">${ISTILAH.filter(t=>t.level===lv).map(t=>s.cards[t.id]?`<button class="ib-slot ${s.cards[t.id]}" data-kamus="${t.id}"><span>${t.art[0]}</span><b>${t.nama}</b><small>${s.cards[t.id]}</small></button>`:`<div class="ib-slot locked"><span>?</span><b>Belum ditemukan</b></div>`).join('')}</div>`).join('')}</section>`}
function enhanceModal(){const box=modalroot.querySelector('.modalbox');if(!box)return;const label=box.getAttribute('aria-label');
 if(label==='Catatan Forensik'&&!box.querySelector('.ib-kamus')){box.insertAdjacentHTML('beforeend',kamusHTML());box.querySelectorAll('[data-kamus]').forEach(x=>x.onclick=()=>open([x.dataset.kamus],()=>{if(modalroot.querySelector('.ib-kamus'))journal()},true))}
 if(label==='Pengaturan'&&!box.querySelector('#istilahToggle')){const p=[...box.querySelectorAll('p.muted')].pop();(p||box).insertAdjacentHTML(p?'beforebegin':'beforeend',`<label class="field"><span><input id="istilahToggle" type="checkbox" ${enabled()?'checked':''}> Tampilkan pop-up Istilah Baru (sekali per istilah, bisa dilewati)</span></label>`);box.querySelector('#istilahToggle').onchange=e=>{cfg.istilah=e.target.checked;save()}}}
new MutationObserver(enhanceModal).observe(modalroot,{childList:true});

// Kasus Baru → semua istilah bisa muncul lagi
document.addEventListener('click',e=>{if(e.target.closest('button[data-act="reset"]'))store({cards:{},points:0})});

window.CASE24_ISTILAH={list:ISTILAH,trigger:TRIGGER,open};
})();
