/* Generator halaman statis 2RC Convert. Jalankan: node generate.mjs */
import { writeFileSync } from 'node:fs';

const SHOPEE = 'https://shopee.co.id/product/797551016/23484858095';
const CTA = 'Chat dulu, kirim bahannya, baru checkout.';

const ICONS = {
  doc: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  sheet: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 16h16M10 4v16M16 4v16"/></svg>',
  slide: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v3m-4 2h8"/></svg>',
  image: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/></svg>',
  merge: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 4v6a4 4 0 0 0 4 4h4m0 0l-3-3m3 3l-3 3M16 4v6"/></svg>',
  split: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="7" r="2.4"/><circle cx="7" cy="17" r="2.4"/><path d="M9 8.5L20 19M9 15.5L20 5"/></svg>',
  shrink: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  rotate: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/></svg>',
  text: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5h14M12 5v14"/></svg>'
};

const FAMILIES = [
  { name: 'PDF ke Office', tools: ['pdf-ke-word', 'pdf-ke-excel', 'pdf-ke-ppt'] },
  { name: 'Office dan Gambar', tools: ['word-ke-pdf', 'excel-ke-pdf', 'ppt-ke-pdf', 'pdf-ke-jpg', 'jpg-ke-pdf'] },
  { name: 'Kelola PDF', tools: ['gabung-pdf', 'pisah-pdf', 'kompres-pdf', 'putar-pdf', 'pdf-ke-teks'] }
];

const FAQ_STD = (a, b) => [
  ['Apakah tool ini benar-benar gratis?', 'Ya. Semua tool gratis untuk berkas sampai 5 MB, tanpa pendaftaran dan tanpa batas jumlah pemakaian per hari.'],
  ['Apakah berkas saya aman?', 'Berkas diproses langsung di peramban pada perangkat Anda dan tidak diunggah ke server. Berkas tidak disimpan dan tidak dapat dilihat oleh siapa pun.'],
  ['Mengapa hasil konversi dapat berbeda dari berkas asli?', 'Konversi otomatis membaca isi berkas dengan mesin dan menyusunnya kembali. Dokumen sederhana umumnya rapi, sedangkan tabel rapat, kolom ganda, dan tata letak khusus dapat bergeser. Untuk hasil yang wajib rapi seperti aslinya, tersedia layanan Convert File 2RC yang dikerjakan manusia melalui Shopee.'],
  ['Berkas saya lebih dari 5 MB. Apa yang harus dilakukan?', 'Anda dapat mengecilkan berkas terlebih dahulu, atau menyerahkan kepada tim 2RC melalui Shopee untuk dikerjakan dan diperiksa satu per satu.'],
  ['Apakah dapat digunakan dari ponsel?', 'Dapat. Semua proses berjalan di peramban ponsel, tanpa aplikasi tambahan.']
];

const T = {
  'pdf-ke-word': { name: 'PDF ke Word', chip: 'PDF → DOCX', icon: 'doc', desc: 'Ubah PDF menjadi dokumen Word yang dapat diedit.', h1: 'PDF ke Word Gratis Online', promise: 'Ubah PDF menjadi dokumen Word yang dapat diedit. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Tool ini paling sesuai untuk PDF berisi teks. Tata letak rumit seperti kolom ganda dan tabel rapat dapat berubah dan perlu dirapikan.', use: 'Sesuai untuk laporan, surat, skripsi, dan dokumen kantor yang perlu diubah isinya, serta katalog produk yang ingin disusun ulang teksnya.', faq: FAQ_STD(), related: ['word-ke-pdf', 'pdf-ke-excel', 'pdf-ke-teks', 'gabung-pdf'] },
  'pdf-ke-excel': { name: 'PDF ke Excel', chip: 'PDF → XLSX', icon: 'sheet', desc: 'Ubah PDF menjadi spreadsheet Excel.', h1: 'PDF ke Excel Gratis Online', promise: 'Ubah PDF menjadi spreadsheet Excel yang dapat diolah kembali. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Hasil adalah bahan awal tabel yang disusun dari posisi teks pada halaman, bukan tabel jadi. Periksa kembali angka penting sebelum digunakan.', use: 'Sesuai untuk laporan penjualan, daftar harga, dan data toko yang tercetak di PDF dan perlu diolah kembali menjadi angka.', faq: FAQ_STD(), related: ['excel-ke-pdf', 'pdf-ke-word', 'pdf-ke-teks', 'kompres-pdf'] },
  'pdf-ke-ppt': { name: 'PDF ke PPT', chip: 'PDF → PPTX', icon: 'slide', desc: 'Ubah PDF menjadi presentasi PowerPoint.', h1: 'PDF ke PPT Gratis Online', promise: 'Ubah PDF menjadi presentasi PowerPoint. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Setiap halaman PDF menjadi satu slide berisi teksnya. Hasil bukan desain slide per elemen, sehingga susun kembali tampilan slide sesuai kebutuhan Anda.', use: 'Sesuai untuk bahan presentasi, materi penawaran, dan dokumen yang ingin disampaikan kembali dalam bentuk slide.', faq: FAQ_STD(), related: ['ppt-ke-pdf', 'pdf-ke-word', 'pdf-ke-jpg', 'gabung-pdf'] },
  'word-ke-pdf': { name: 'Word ke PDF', chip: 'DOCX → PDF', icon: 'doc', desc: 'Ubah dokumen Word menjadi PDF.', h1: 'Word ke PDF Gratis Online', promise: 'Ubah dokumen Word menjadi PDF yang siap dibagikan. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Hasil mendekati tampilan asli untuk dokumen sederhana. Dokumen dengan tata letak kompleks, header khusus, atau kotak teks dapat berubah.', use: 'Sesuai untuk surat lamaran, laporan, proposal, dan dokumen resmi yang perlu dikirim dalam format PDF.', faq: FAQ_STD(), related: ['pdf-ke-word', 'excel-ke-pdf', 'gabung-pdf', 'kompres-pdf'] },
  'excel-ke-pdf': { name: 'Excel ke PDF', chip: 'XLSX → PDF', icon: 'sheet', desc: 'Ubah spreadsheet Excel menjadi PDF.', h1: 'Excel ke PDF Gratis Online', promise: 'Ubah spreadsheet Excel menjadi PDF yang rapi untuk dibagikan. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Nilai sel dibaca apa adanya. Lebar kolom dan area cetak pada hasil dapat berbeda dari tampilan di Excel.', use: 'Sesuai untuk laporan keuangan, daftar harga, dan rekap penjualan yang perlu dikirim kepada atasan atau pelanggan.', faq: FAQ_STD(), related: ['pdf-ke-excel', 'word-ke-pdf', 'gabung-pdf', 'kompres-pdf'] },
  'ppt-ke-pdf': { name: 'PPT ke PDF', chip: 'PPTX → PDF', icon: 'slide', desc: 'Ubah presentasi PowerPoint menjadi PDF.', h1: 'PPT ke PDF Gratis Online', promise: 'Ubah presentasi PowerPoint menjadi PDF berisi teks slide. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Tool ini membaca teks dari setiap slide dan menyusunnya menjadi halaman PDF sederhana. Gambar, bentuk, dan tata letak slide tidak ikut terbawa.', use: 'Sesuai untuk membagikan isi materi presentasi dalam bentuk dokumen ringan, misalnya bahan rapat dan ringkasan penawaran.', faq: FAQ_STD(), related: ['pdf-ke-ppt', 'word-ke-pdf', 'pdf-ke-jpg', 'gabung-pdf'] },
  'pdf-ke-jpg': { name: 'PDF ke JPG', chip: 'PDF → JPG', icon: 'image', desc: 'Ubah halaman PDF menjadi gambar JPG.', h1: 'PDF ke JPG Gratis Online', promise: 'Ubah setiap halaman PDF menjadi gambar JPG. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Setiap halaman menjadi satu gambar. Apabila PDF berisi banyak halaman, semua gambar dibungkus dalam satu file ZIP dengan nama berurutan.', use: 'Sesuai untuk keperluan formulir dan unggahan berkas, mengambil gambar dari katalog produk, serta membagikan halaman dokumen melalui pesan singkat.', faq: FAQ_STD(), related: ['jpg-ke-pdf', 'kompres-pdf', 'pisah-pdf', 'gabung-pdf'] },
  'jpg-ke-pdf': { name: 'JPG ke PDF', chip: 'JPG → PDF', icon: 'image', desc: 'Ubah gambar menjadi satu file PDF.', h1: 'JPG ke PDF Gratis Online', promise: 'Ubah satu atau banyak gambar menjadi satu file PDF. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Setiap gambar menjadi satu halaman PDF mengikuti urutan pada daftar. Urutan dapat diatur dengan tombol panah sebelum diproses.', use: 'Sesuai untuk menyatukan foto dokumen, foto KTP dan berkas lamaran, serta foto produk menjadi satu PDF yang rapi.', faq: FAQ_STD(), related: ['pdf-ke-jpg', 'gabung-pdf', 'kompres-pdf', 'pisah-pdf'] },
  'gabung-pdf': { name: 'Gabung PDF', chip: 'PDF + PDF → PDF', icon: 'merge', desc: 'Satukan banyak PDF menjadi satu berkas.', h1: 'Gabung PDF Gratis Online', promise: 'Satukan banyak berkas PDF menjadi satu berkas dalam urutan yang Anda tentukan. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Urutan berkas pada daftar adalah urutan halaman pada hasil. Atur urutan dengan tombol panah atau seret sebelum menggabungkan.', use: 'Sesuai untuk menyatukan berkas lamaran, laporan berkala, dan dokumen administrasi yang terpisah menjadi satu file.', faq: FAQ_STD(), related: ['pisah-pdf', 'kompres-pdf', 'jpg-ke-pdf', 'putar-pdf'] },
  'pisah-pdf': { name: 'Pisah PDF', chip: 'PDF → PDF', icon: 'split', desc: 'Ambil halaman tertentu dari PDF.', h1: 'Pisah PDF Gratis Online', promise: 'Ambil halaman tertentu dari PDF dan simpan sebagai file baru. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Tulis halaman atau rentang yang ingin diambil, contohnya 1-3, 5. Halaman di luar rentang tidak ikut disimpan ke file hasil.', use: 'Sesuai untuk mengambil halaman yang diperlukan saja dari laporan panjang, kontrak, atau modul, tanpa mengirim seluruh dokumen.', faq: FAQ_STD(), related: ['gabung-pdf', 'kompres-pdf', 'pdf-ke-jpg', 'putar-pdf'] },
  'kompres-pdf': { name: 'Kompres PDF', chip: 'PDF → PDF', icon: 'shrink', desc: 'Perkecil ukuran berkas PDF.', h1: 'Kompres PDF Gratis Online', promise: 'Perkecil ukuran berkas PDF agar mudah diunggah dan dikirim. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Ukuran diperkecil dengan menggambar ulang halaman sebagai gambar, sehingga teks pada hasil tidak dapat dipilih atau disalin lagi. Apabila ukuran tidak berkurang, hal itu akan dinyatakan apa adanya pada hasil.', use: 'Sesuai untuk berkas lamaran, formulir, dan unggahan yang dibatasi ukuran, serta dokumen yang perlu dikirim melalui pesan singkat.', faq: FAQ_STD(), related: ['gabung-pdf', 'pisah-pdf', 'pdf-ke-word', 'jpg-ke-pdf'] },
  'putar-pdf': { name: 'Putar PDF', chip: 'PDF → PDF', icon: 'rotate', desc: 'Putar halaman PDF dan simpan hasilnya.', h1: 'Putar PDF Gratis Online', promise: 'Putar seluruh halaman PDF 90, 180, atau 270 derajat dan simpan hasilnya. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Putaran berlaku untuk semua halaman dan tersimpan permanen pada file hasil. Pratinjau halaman pertama membantu memastikan arah putaran.', use: 'Sesuai untuk memperbaiki dokumen hasil pindaian yang terbalik atau miring sebelum dikirim atau dicetak.', faq: FAQ_STD(), related: ['gabung-pdf', 'pisah-pdf', 'kompres-pdf', 'pdf-ke-jpg'] },
  'pdf-ke-teks': { name: 'PDF ke Teks', chip: 'PDF → TXT', icon: 'text', desc: 'Ambil seluruh teks dari PDF.', h1: 'PDF ke Teks Gratis Online', promise: 'Ambil seluruh teks dari PDF menjadi file teks biasa. Gratis, tanpa daftar, dan berkas tidak pernah meninggalkan perangkat Anda.', expect: 'Hanya teks yang terbaca yang diambil, mengikuti urutan baca halaman. PDF hasil pindaian yang berisi gambar tidak menghasilkan teks.', use: 'Sesuai untuk menyalin isi dokumen tanpa mengetik ulang, mengambil bahan tulisan, dan memeriksa isi PDF dengan cepat.', faq: FAQ_STD(), related: ['pdf-ke-word', 'pdf-ke-excel', 'pisah-pdf', 'gabung-pdf'] }
};

const head = (title, desc) => `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/poppins-800.woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">
</head>
<body>`;

const header = `<header class="site" id="siteHeader">
  <div class="wrap header-in">
    <a class="logo-link" href="index.html" aria-label="2RC Digital Creative"><img src="assets/logo-2rc-header.png" alt="2RC Digital Creative"></a>
    <nav class="main">
      <a href="index.html#semua-tool">Semua Tool</a>
      <a href="index.html#cara-kerja">Cara Kerja</a>
      <a class="btn btn-brand" href="${SHOPEE}" target="_blank" rel="noopener">Layanan via Shopee</a>
    </nav>
  </div>
</header>`;

const ctaBand = (heading, text) => `<div class="wrap"><div class="cta-band">
  <div><h2>${heading}</h2><p>${text}</p></div>
  <a class="btn btn-brand btn-big" href="${SHOPEE}" target="_blank" rel="noopener">${CTA}</a>
</div></div>`;

const footer = `<footer class="site">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <img src="assets/logo-2rc-header.png" alt="2RC Digital Creative">
        <p style="font-size:14px;color:var(--ink-soft);max-width:300px">Elevating Brands. Digital First.</p>
        <p style="font-size:14px">WhatsApp 0815-5403-4879<br>2rcdigitalcreative@gmail.com<br>@2rc.digitalcreative</p>
      </div>
      <div>
        <div class="eyebrow" style="margin-bottom:8px">Layanan 2RC</div>
        <p style="font-size:14px;max-width:280px">Butuh hasil yang dikerjakan manusia? 2RC juga melayani edit video, perapian dokumen, dan desain.</p>
        <p style="font-size:14px;margin-top:8px"><a href="https://whydiriki700.github.io/2rc-website/">Kunjungi situs utama 2RC Digital Creative</a></p>
      </div>
      <div>
        <div class="eyebrow" style="margin-bottom:8px">Semua Tool</div>
        <div class="foot-tools">${Object.keys(T).map(s => `<a href="${s}.html">${T[s].name}</a>`).join('')}</div>
      </div>
    </div>
    <div class="foot-meta">© 2026 2RC Digital Creative. Semua tool memproses berkas langsung di peramban Anda; tidak ada berkas yang diunggah atau disimpan.</div>
  </div>
</footer>
<script>document.addEventListener('scroll',()=>{document.getElementById('siteHeader').classList.toggle('scrolled',window.scrollY>8)},{passive:true});</script>`;

function toolPage(slug){
  const t = T[slug];
  const steps = slug === 'gabung-pdf'
    ? ['Pilih atau jatuhkan berkas PDF yang ingin digabungkan.', 'Atur urutan berkas pada daftar sesuai kebutuhan.', 'Tekan Gabungkan PDF, lalu unduh hasilnya.']
    : slug === 'pisah-pdf'
    ? ['Pilih atau jatuhkan berkas PDF.', 'Tulis halaman atau rentang yang ingin diambil.', 'Tekan Pisahkan Halaman, lalu unduh hasilnya.']
    : ['Pilih atau jatuhkan berkas yang ingin diubah.', 'Tekan tombol konversi dan tunggu proses selesai.', 'Unduh hasil konversi Anda.'];
  return head(`${t.h1} — 2RC Digital Creative`, `${t.promise}`) + header + `
<main class="wrap">
  <div class="crumb"><a href="index.html">Beranda</a> / ${t.name}</div>
  <div class="tool-head">
    <h1>${t.h1.replace('Gratis', '<span class="brand-word">Gratis</span>')}</h1>
    <p class="promise">${t.promise}</p>
    <p class="expect">${t.expect}</p>
  </div>
  <div class="zone" id="zone"></div>
  <div class="trust-strip">
    <span>Berkas tidak pernah keluar dari perangkat Anda (diproses langsung di peramban, tanpa unggah ke server)</span><span>·</span><span>Gratis sampai 5 MB</span><span>·</span><span>Tanpa daftar, tanpa instal</span>
  </div>
  <section class="content-sec">
    <h2>Cara Menggunakan</h2>
    <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
  </section>
  <section class="content-sec">
    <h2>Yang Perlu Diketahui</h2>
    <p>Tool ini gratis untuk satu berkas per proses dengan ukuran maksimum 5 MB. Berkas diproses di peramban pada perangkat Anda, bukan di server, sehingga tidak ada berkas yang tersimpan. Hasil konversi otomatis dapat berbeda tata letaknya dari berkas asli, terutama untuk dokumen bertabel rapat atau bertata letak khusus. Untuk hasil yang harus rapi seperti aslinya, gunakan layanan Convert File 2RC yang dikerjakan manusia melalui Shopee.</p>
    <p>${t.use}</p>
  </section>
  <section class="content-sec faq">
    <h2>Pertanyaan yang Sering Diajukan</h2>
    ${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </section>
  <section class="content-sec">
    <h2>Tool Terkait</h2>
    <div class="related">${t.related.map(r => `<a href="${r}.html">${T[r].name}</a>`).join('')}<a href="index.html#semua-tool">Lihat semua 13 tool</a></div>
  </section>
</main>
<div style="height:26px"></div>
${ctaBand('File besar atau hasil convert perlu dirapikan?', 'Serahkan kepada tim 2RC. Berkas dikerjakan manusia dan diperiksa satu per satu sampai rapi, melalui listing Convert File yang telah terjual 848+ kali di Shopee.')}
${footer}
<script src="js/common.js"></script>
<script src="js/tools.js"></script>
<script>initZone('${slug}');</script>
</body>
</html>`;
}

function homePage(){
  const cards = (list) => list.map(s => { const t = T[s]; return `<a class="card" href="${s}.html"><span class="ic">${ICONS[t.icon]}</span><h3>${t.name}</h3><span class="chip">${t.chip}</span><p>${t.desc}</p></a>`; }).join('');
  return head('Convert File Gratis Online — 2RC Digital Creative', '13 tool convert file gratis dari 2RC Digital Creative. PDF ke Word, Word ke PDF, gabung PDF, kompres PDF, dan lainnya. Berkas diproses di peramban Anda, tanpa daftar, gratis sampai 5 MB.') + header + `
<main class="wrap">
  <section class="hero">
    <div class="eyebrow">2RC Digital Creative — Tool File Gratis</div>
    <h1 style="margin-top:12px">Convert File Cepat, <span class="brand-word">Gratis</span>, Tanpa Upload ke Server.</h1>
    <p class="sub">13 tool PDF dan dokumen. Berkas tidak pernah keluar dari perangkat Anda, diproses langsung di peramban, tanpa unggah ke server.</p>
    <div class="trust-strip"><span>Berkas tidak pernah keluar dari perangkat Anda (diproses langsung di peramban, tanpa unggah ke server)</span><span>·</span><span>Gratis sampai 5 MB</span><span>·</span><span>Tanpa daftar, tanpa instal</span></div>
  </section>
  <div id="semua-tool"></div>
  ${FAMILIES.map(f => `<section class="block"><div class="sec-head"><span class="eyebrow">${f.name}</span><span class="rule"></span></div><div class="grid">${cards(f.tools)}</div></section>`).join('')}
  <section class="block" id="cara-kerja">
    <div class="sec-head"><span class="eyebrow">Cara Kerja</span><span class="rule"></span></div>
    <div class="steps">
      <div class="step"><span class="num">1</span><div><h3>Pilih tool</h3><p>Tentukan konversi yang Anda perlukan dari 13 tool di atas.</p></div></div>
      <div class="step"><span class="num">2</span><div><h3>Taruh berkas</h3><p>Pilih atau jatuhkan berkas. Proses berjalan di peramban Anda.</p></div></div>
      <div class="step"><span class="num">3</span><div><h3>Unduh hasil</h3><p>Berkas hasil langsung tersimpan di perangkat Anda.</p></div></div>
    </div>
  </section>
</main>
${ctaBand('File besar atau hasil convert berantakan?', 'Serahkan kepada tim 2RC. Berkas dikerjakan manusia dan diperiksa satu per satu sampai rapi, melalui listing Convert File yang telah terjual 848+ kali di Shopee.')}
${footer}
</body>
</html>`;
}

writeFileSync('index.html', homePage());
for (const slug of Object.keys(T)) writeFileSync(slug + '.html', toolPage(slug));
writeFileSync('vercel.json', JSON.stringify({
  headers: [
    { source: '/lib/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/css/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] },
    { source: '/js/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] }
  ]
}, null, 2));
console.log('generated', Object.keys(T).length, 'tool pages + index');
