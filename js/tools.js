/* 2RC Convert — 13 tool, semua berjalan di browser pengunjung. */
'use strict';
const LIB = {
  pdfjs: ['lib/pdf.min.js'],
  pdflib: ['lib/pdf-lib.min.js'],
  xlsx: ['lib/xlsx.full.min.js'],
  mammoth: ['lib/mammoth.browser.min.js'],
  jspdf: ['lib/jspdf.umd.min.js'],
  pptxgen: ['lib/pptxgen.bundle.js'],
  jszip: ['lib/jszip.min.js']
};
function pdfjsReady(){
  if (window.pdfjsLib && !window.pdfjsLib._2rcReady){
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdf.worker.min.js';
    window.pdfjsLib._2rcReady = true;
  }
}
async function openPdf(file){
  pdfjsReady();
  const buf = await file.arrayBuffer();
  try {
    return await window.pdfjsLib.getDocument({ data: buf }).promise;
  } catch (e){
    if (e && e.name === 'PasswordException') throw userError('Berkas ini terkunci kata sandi dan tidak dapat dibuka oleh tool ini. Serahkan kepada tim 2RC melalui pita layanan di bawah halaman ini untuk dibantu.');
    throw userError('Berkas PDF ini tidak dapat dibaca. Kemungkinan berkas rusak atau tidak lengkap.');
  }
}
/* Ekstrak teks per halaman: baris dibangun dari item teks berdasar koordinat. */
async function extractPages(file, ctx, label){
  const pdf = await openPdf(file);
  const pages = [];
  let totalChars = 0;
  for (let p = 1; p <= pdf.numPages; p++){
    if (ctx.isCancelled()) throw new Error('dibatalkan');
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const rows = new Map();
    for (const it of tc.items){
      if (!it.str) continue;
      const y = Math.round(it.transform[5] / 3) * 3;
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push({ x: it.transform[4], str: it.str });
    }
    const ys = Array.from(rows.keys()).sort((a, b)=> b - a);
    const lines = [];
    const itemsByLine = [];
    for (const y of ys){
      const items = rows.get(y).sort((a, b)=> a.x - b.x);
      itemsByLine.push(items);
      lines.push(items.map(i=>i.str).join(' ').replace(/\s+/g, ' ').trim());
    }
    totalChars += lines.join('').length;
    pages.push({ lines, itemsByLine });
    ctx.progress(Math.round(p / pdf.numPages * 100), (label || 'Membaca halaman') + ' ' + p + ' dari ' + pdf.numPages);
    await ctx.tick();
  }
  return { pages, totalChars, numPages: pdf.numPages };
}
const SCAN_MSG = 'PDF ini sepertinya hasil pindaian, sehingga tidak ada teks yang dapat dibaca dan hasil konversi akan kosong. Tool ini hanya dapat mengubah PDF yang berisi teks. Untuk PDF hasil pindaian, serahkan kepada tim 2RC melalui tombol di bawah.';
function xmlEsc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

async function buildDocx(pages){
  const zip = new window.JSZip();
  zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  zip.folder('_rels').file('.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  let body = '';
  pages.forEach((pg, idx)=>{
    if (idx > 0) body += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
    for (const line of pg.lines){
      body += '<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/></w:rPr><w:t xml:space="preserve">' + xmlEsc(line) + '</w:t></w:r></w:p>';
    }
  });
  if (!body) body = '<w:p/>';
  zip.folder('word').file('document.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>');
  return await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

/* ============ PDF ke Word ============ */
window.TOOLS['pdf-ke-word'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Ubah ke Word', libs: LIB.pdfjs.concat(LIB.jszip), compressHint: true,
  async convert(files, opts, ctx){
    const { pages, totalChars } = await extractPages(files[0], ctx, 'Membaca halaman');
    if (totalChars === 0) throw userError(SCAN_MSG);
    ctx.progress(null, 'Membuat dokumen Word…');
    const blob = await buildDocx(pages);
    return { blob, filename: baseName(files[0].name) + '-hasil.docx' };
  }
};
/* ============ PDF ke Excel ============ */
window.TOOLS['pdf-ke-excel'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Ubah ke Excel', libs: LIB.pdfjs.concat(LIB.xlsx), compressHint: true,
  async convert(files, opts, ctx){
    const { pages, totalChars } = await extractPages(files[0], ctx, 'Membaca halaman');
    if (totalChars === 0) throw userError(SCAN_MSG);
    ctx.progress(null, 'Menyusun tabel…');
    const wb = window.XLSX.utils.book_new();
    pages.forEach((pg, pi)=>{
      const xs = [];
      pg.itemsByLine.forEach(items=>items.forEach(i=>xs.push(i.x)));
      xs.sort((a, b)=>a - b);
      const cols = [];
      for (const x of xs){ if (!cols.length || x - cols[cols.length - 1] > 14) cols.push(x); }
      const aoa = pg.itemsByLine.map(items=>{
        const row = new Array(cols.length).fill('');
        for (const it of items){
          let ci = 0, best = 1e9;
          cols.forEach((cx, k)=>{ const d = Math.abs(it.x - cx); if (d < best){ best = d; ci = k; } });
          row[ci] = row[ci] ? row[ci] + ' ' + it.str : it.str;
        }
        return row;
      });
      const ws = window.XLSX.utils.aoa_to_sheet(aoa.length ? aoa : [['']]);
      window.XLSX.utils.book_append_sheet(wb, ws, 'Halaman ' + (pi + 1));
    });
    const out = window.XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    return { blob: new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), filename: baseName(files[0].name) + '-hasil.xlsx' };
  }
};
/* ============ PDF ke PPT ============ */
window.TOOLS['pdf-ke-ppt'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Ubah ke PPT', libs: LIB.pdfjs.concat(LIB.pptxgen), compressHint: true,
  async convert(files, opts, ctx){
    const { pages, totalChars } = await extractPages(files[0], ctx, 'Membaca halaman');
    if (totalChars === 0) throw userError(SCAN_MSG);
    ctx.progress(null, 'Membuat presentasi…');
    const pptx = new window.PptxGenJS();
    pptx.defineLayout({ name: 'WIDE', width: 13.33, height: 7.5 });
    pptx.layout = 'WIDE';
    for (const pg of pages){
      const slide = pptx.addSlide();
      slide.addText(pg.lines.join('\n'), { x: 0.6, y: 0.5, w: 12.1, h: 6.5, fontSize: 14, fontFace: 'Calibri', color: '22384A', valign: 'top' });
    }
    const blob = await pptx.write({ outputType: 'blob' });
    return { blob, filename: baseName(files[0].name) + '-hasil.pptx' };
  }
};
/* ============ PDF ke Teks ============ */
window.TOOLS['pdf-ke-teks'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Ubah ke Teks', libs: LIB.pdfjs, compressHint: true,
  async convert(files, opts, ctx){
    const { pages, totalChars } = await extractPages(files[0], ctx, 'Membaca halaman');
    if (totalChars === 0) throw userError(SCAN_MSG);
    const text = pages.map((pg, i)=> '--- Halaman ' + (i + 1) + ' ---\n' + pg.lines.join('\n')).join('\n\n');
    return { blob: new Blob([text], { type: 'text/plain;charset=utf-8' }), filename: baseName(files[0].name) + '-hasil.txt' };
  }
};

/* ============ Word ke PDF ============ */
window.TOOLS['word-ke-pdf'] = {
  exts: ['docx'], acceptAttr: '.docx', acceptLabel: 'Word (.docx)', convertLabel: 'Ubah ke PDF', libs: LIB.mammoth.concat(LIB.jspdf),
  async convert(files, opts, ctx){
    ctx.progress(null, 'Membaca dokumen Word…');
    const buf = await files[0].arrayBuffer();
    let html;
    try { html = (await window.mammoth.convertToHtml({ arrayBuffer: buf })).value; }
    catch (e){ throw userError('Dokumen Word ini tidak dapat dibaca. Pastikan formatnya .docx dan berkas tidak rusak.'); }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const blocks = [];
    const walk = (node)=>{
      for (const el of node.children){
        const tag = el.tagName;
        if (/^H[1-6]$/.test(tag)) blocks.push({ t: 'h', size: 20 - (+tag[1]) * 1.6, text: el.textContent.trim() });
        else if (tag === 'P') { const s = el.textContent.trim(); if (s) blocks.push({ t: 'p', size: 11.5, text: s }); }
        else if (tag === 'UL' || tag === 'OL'){ Array.from(el.children).forEach((li, i)=> blocks.push({ t: 'p', size: 11.5, text: (tag === 'OL' ? (i + 1) + '. ' : '• ') + li.textContent.trim() })); }
        else if (tag === 'TABLE'){ Array.from(el.rows).forEach(r=> blocks.push({ t: 'p', size: 10.5, text: Array.from(r.cells).map(c=>c.textContent.trim()).join('  |  ') })); }
        else if (el.children.length) walk(el);
        else { const s = el.textContent.trim(); if (s) blocks.push({ t: 'p', size: 11.5, text: s }); }
      }
    };
    walk(doc.body);
    if (!blocks.length) throw userError('Tidak ada teks yang dapat dibaca dari dokumen ini.');
    ctx.progress(null, 'Menyusun PDF…');
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
    const M = 18, W = 210 - M * 2; let y = M;
    for (const b of blocks){
      pdf.setFont('helvetica', b.t === 'h' ? 'bold' : 'normal');
      pdf.setFontSize(b.size);
      const lh = b.size * 0.3528 * 1.45;
      const lines = pdf.splitTextToSize(b.text, W);
      for (const ln of lines){
        if (y + lh > 297 - M){ pdf.addPage(); y = M; }
        pdf.text(ln, M, y); y += lh;
      }
      y += b.t === 'h' ? 2.5 : 1.6;
      await ctx.tick();
      if (ctx.isCancelled()) throw new Error('dibatalkan');
    }
    return { blob: pdf.output('blob'), filename: baseName(files[0].name) + '-hasil.pdf' };
  }
};
/* ============ Excel ke PDF ============ */
window.TOOLS['excel-ke-pdf'] = {
  exts: ['xlsx', 'xls'], acceptAttr: '.xlsx,.xls', acceptLabel: 'Excel (.xlsx, .xls)', convertLabel: 'Ubah ke PDF', libs: LIB.xlsx.concat(LIB.jspdf),
  async convert(files, opts, ctx){
    ctx.progress(null, 'Membaca file Excel…');
    const buf = await files[0].arrayBuffer();
    let wb;
    try { wb = window.XLSX.read(buf, { type: 'array' }); }
    catch (e){ throw userError('Berkas Excel ini tidak dapat dibaca. Pastikan formatnya .xlsx atau .xls dan berkas tidak rusak.'); }
    const { jsPDF } = window.jspdf;
    let pdf = null;
    for (let si = 0; si < wb.SheetNames.length; si++){
      const ws = wb.Sheets[wb.SheetNames[si]];
      let aoa = window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
      aoa = aoa.filter(r=> r.some(c=> String(c).trim() !== ''));
      if (!aoa.length) continue;
      const cols = Math.max.apply(null, aoa.map(r=> r.length));
      aoa = aoa.map(r=> { const x = r.slice(0, cols).map(String); while (x.length < cols) x.push(''); return x; });
      const landscape = cols > 5;
      if (!pdf) pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: landscape ? 'landscape' : 'portrait' });
      else pdf.addPage('a4', landscape ? 'landscape' : 'portrait');
      const pageW = landscape ? 297 : 210, M = 12, W = pageW - M * 2;
      const maxLen = new Array(cols).fill(4);
      aoa.forEach(r=> r.forEach((c, i)=> { maxLen[i] = Math.max(maxLen[i], Math.min(38, c.length)); }));
      const tot = maxLen.reduce((a, b)=> a + b, 0);
      const widths = maxLen.map(l=> Math.max(14, W * l / tot));
      const fs = cols <= 5 ? 10 : (cols <= 8 ? 8.5 : 7.5);
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(fs);
      let y = M + 4;
      pdf.setFont('helvetica', 'bold'); pdf.text(wb.SheetNames[si], M, y); y += 6; pdf.setFont('helvetica', 'normal');
      for (let ri = 0; ri < aoa.length; ri++){
        if (ctx.isCancelled()) throw new Error('dibatalkan');
        const cells = aoa[ri].map((c, i)=> pdf.splitTextToSize(c, widths[i] - 2));
        const rowH = Math.max.apply(null, cells.map(l=> l.length)) * fs * 0.5 + 1.6;
        if (y + rowH > (landscape ? 210 : 297) - M){ pdf.addPage('a4', landscape ? 'landscape' : 'portrait'); y = M + 4; }
        let x = M;
        cells.forEach((lines, i)=>{
          pdf.setDrawColor(190); pdf.rect(x, y - fs * 0.38, widths[i], rowH);
          lines.forEach((ln, li)=> pdf.text(ln, x + 1, y + li * fs * 0.5));
          x += widths[i];
        });
        y += rowH;
        ctx.progress(Math.round((ri + 1) / aoa.length * 100), 'Menyusun tabel ' + wb.SheetNames[si] + '…');
        await ctx.tick();
      }
    }
    if (!pdf) throw userError('Tidak ada data yang dapat dibaca dari berkas Excel ini.');
    return { blob: pdf.output('blob'), filename: baseName(files[0].name) + '-hasil.pdf' };
  }
};
/* ============ PPT ke PDF ============ */
window.TOOLS['ppt-ke-pdf'] = {
  exts: ['pptx'], acceptAttr: '.pptx', acceptLabel: 'PowerPoint (.pptx)', convertLabel: 'Ubah ke PDF', libs: LIB.jszip.concat(LIB.jspdf),
  async convert(files, opts, ctx){
    ctx.progress(null, 'Membaca presentasi…');
    let zip;
    try { zip = await window.JSZip.loadAsync(await files[0].arrayBuffer()); }
    catch (e){ throw userError('Berkas PowerPoint ini tidak dapat dibaca. Pastikan formatnya .pptx dan berkas tidak rusak.'); }
    const names = Object.keys(zip.files).filter(n=> /^ppt\/slides\/slide\d+\.xml$/.test(n))
      .sort((a, b)=> (+a.match(/(\d+)\.xml/)[1]) - (+b.match(/(\d+)\.xml/)[1]));
    if (!names.length) throw userError('Tidak ada slide yang ditemukan di dalam berkas ini.');
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
    const decode = s=> s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'");
    for (let i = 0; i < names.length; i++){
      if (ctx.isCancelled()) throw new Error('dibatalkan');
      const xml = await zip.files[names[i]].async('string');
      const texts = [];
      const re = /<a:t>([^<]*)<\/a:t>/g; let m;
      while ((m = re.exec(xml)) !== null){ const t = decode(m[1]).trim(); if (t) texts.push(t); }
      if (i > 0) pdf.addPage('a4', 'landscape');
      const M = 16, W = 297 - M * 2; let y = M + 6;
      texts.forEach((t, ti)=>{
        pdf.setFont('helvetica', ti === 0 ? 'bold' : 'normal');
        pdf.setFontSize(ti === 0 ? 20 : 12.5);
        const lh = (ti === 0 ? 20 : 12.5) * 0.3528 * 1.45;
        for (const ln of pdf.splitTextToSize(t, W)){ if (y > 210 - M) break; pdf.text(ln, M, y); y += lh; }
        y += ti === 0 ? 4 : 1.6;
      });
      if (!texts.length){ pdf.setFont('helvetica', 'normal'); pdf.setFontSize(12); pdf.text('(Slide tanpa teks)', M, y); }
      ctx.progress(Math.round((i + 1) / names.length * 100), 'Memproses slide ' + (i + 1) + ' dari ' + names.length);
      await ctx.tick();
    }
    return { blob: pdf.output('blob'), filename: baseName(files[0].name) + '-hasil.pdf' };
  }
};
/* ============ PDF ke JPG ============ */
function segOptions(el, label, options, defVal){
  el.innerHTML = '<div class="field"><label>' + label + '</label><div class="seg" role="group">' +
    options.map(o=> '<button type="button" data-val="' + o.val + '"' + (o.val === defVal ? ' class="on"' : '') + '>' + o.text + '</button>').join('') + '</div></div>';
  el.querySelectorAll('.seg button').forEach(b=> b.addEventListener('click', ()=>{
    el.querySelectorAll('.seg button').forEach(x=> x.classList.remove('on')); b.classList.add('on');
    if (el._onseg) el._onseg(b.dataset.val);
  }));
}
function segValue(container){ const b = container.querySelector('.seg button.on'); return b ? b.dataset.val : null; }
window.TOOLS['pdf-ke-jpg'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Ubah ke JPG', libs: LIB.pdfjs.concat(LIB.jszip), compressHint: true,
  renderOptions(el){ segOptions(el, 'Kualitas gambar', [{ val: '2', text: 'Standar' }, { val: '2.5', text: 'Tajam' }], '2'); el.insertAdjacentHTML('beforeend', '<div class="small-note">Tajam: gambar lebih jernih, ukuran file lebih besar, dan proses lebih lama.</div>'); },
  collectOptions(){ const el = document.getElementById('toolOptions'); return { scale: parseFloat(segValue(el) || '2') }; },
  async convert(files, opts, ctx){
    const pdf = await openPdf(files[0]);
    const blobs = [];
    for (let p = 1; p <= pdf.numPages; p++){
      if (ctx.isCancelled()) throw new Error('dibatalkan');
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale: opts.scale || 2 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width; canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const blob = await new Promise(r=> canvas.toBlob(r, 'image/jpeg', 0.92));
      blobs.push(blob);
      canvas.width = 0; canvas.height = 0;
      ctx.progress(Math.round(p / pdf.numPages * 100), 'Menggambar halaman ' + p + ' dari ' + pdf.numPages);
      await ctx.tick();
    }
    const base = baseName(files[0].name);
    if (blobs.length === 1) return { blob: blobs[0], filename: base + '-halaman-1.jpg' };
    const zip = new window.JSZip();
    blobs.forEach((b, i)=> zip.file(base + '-halaman-' + (i + 1) + '.jpg', b));
    const zb = await zip.generateAsync({ type: 'blob' });
    return { blob: zb, filename: base + '-gambar.zip', note: 'Semua halaman dibungkus dalam satu file ZIP berisi ' + blobs.length + ' gambar JPG berurutan.' };
  }
};
/* ============ JPG ke PDF ============ */
window.TOOLS['jpg-ke-pdf'] = {
  exts: ['jpg', 'jpeg', 'png', 'webp'], acceptAttr: '.jpg,.jpeg,.png,.webp', acceptLabel: 'Gambar (JPG, PNG, WebP)', convertLabel: 'Ubah ke PDF', multiple: true, libs: LIB.jspdf,
  async convert(files, opts, ctx){
    const { jsPDF } = window.jspdf;
    let pdf = null;
    for (let i = 0; i < files.length; i++){
      if (ctx.isCancelled()) throw new Error('dibatalkan');
      const url = URL.createObjectURL(files[i]);
      const img = await new Promise((res, rej)=>{ const im = new Image(); im.onload = ()=>res(im); im.onerror = rej; im.src = url; });
      const landscape = img.naturalWidth > img.naturalHeight;
      if (!pdf) pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: landscape ? 'landscape' : 'portrait' });
      else pdf.addPage('a4', landscape ? 'landscape' : 'portrait');
      const pageW = landscape ? 297 : 210, pageH = landscape ? 210 : 297, M = 10;
      const r = Math.min((pageW - M * 2) / img.naturalWidth, (pageH - M * 2) / img.naturalHeight);
      const w = img.naturalWidth * r, h = img.naturalHeight * r;
      const fmt = extOf(files[i].name) === 'png' ? 'PNG' : 'JPEG';
      pdf.addImage(img, fmt, (pageW - w) / 2, (pageH - h) / 2, w, h);
      URL.revokeObjectURL(url);
      ctx.progress(Math.round((i + 1) / files.length * 100), 'Menambahkan gambar ' + (i + 1) + ' dari ' + files.length);
      await ctx.tick();
    }
    return { blob: pdf.output('blob'), filename: baseName(files[0].name) + '-hasil.pdf' };
  }
};
/* ============ Gabung PDF ============ */
window.TOOLS['gabung-pdf'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Gabungkan PDF', multiple: true, minFiles: 2, libs: LIB.pdflib, compressHint: true,
  async convert(files, opts, ctx){
    const { PDFDocument } = window.PDFLib;
    const out = await PDFDocument.create();
    for (let i = 0; i < files.length; i++){
      if (ctx.isCancelled()) throw new Error('dibatalkan');
      let src;
      try { src = await PDFDocument.load(await files[i].arrayBuffer()); }
      catch (e){ throw userError('Berkas "' + files[i].name + '" tidak dapat dibaca. Kemungkinan berkas rusak atau terproteksi kata sandi.'); }
      const pages = await out.copyPages(src, src.getPageIndices());
      pages.forEach(pg=> out.addPage(pg));
      ctx.progress(Math.round((i + 1) / files.length * 100), 'Menggabungkan file ' + (i + 1) + ' dari ' + files.length);
      await ctx.tick();
    }
    const bytes = await out.save();
    return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].name) + '-gabungan.pdf' };
  }
};
/* ============ Pisah PDF ============ */
window.TOOLS['pisah-pdf'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Pisahkan Halaman', libs: LIB.pdflib, compressHint: true,
  renderOptions(el){ el.innerHTML = '<div class="field"><label for="rangeInput">Halaman yang diambil</label><input type="text" id="rangeInput" placeholder="Contoh: 1-3, 5" autocomplete="off"><div class="small-note">Tulis nomor halaman atau rentang yang ingin disimpan sebagai PDF baru.</div></div>'; },
  collectOptions(){ const inp = document.getElementById('rangeInput'); return { range: inp ? inp.value.trim() : '' }; },
  async convert(files, opts, ctx){
    if (!opts.range) throw userError('Tulis halaman yang ingin diambil terlebih dahulu, contoh: 1-3, 5.');
    const { PDFDocument } = window.PDFLib;
    let src;
    try { src = await PDFDocument.load(await files[0].arrayBuffer()); }
    catch (e){ throw userError('Berkas PDF ini tidak dapat dibaca. Kemungkinan berkas rusak atau terproteksi kata sandi.'); }
    const count = src.getPageCount();
    const wanted = new Set();
    for (const part of opts.range.split(',')){
      const t = part.trim(); if (!t) continue;
      const m = t.match(/^(\d+)\s*-\s*(\d+)$/);
      if (m){ const a = +m[1], b = +m[2]; if (a < 1 || b > count || a > b) throw userError('Rentang "' + t + '" tidak sah. Dokumen ini berisi ' + count + ' halaman.'); for (let k = a; k <= b; k++) wanted.add(k - 1); }
      else if (/^\d+$/.test(t)){ const a = +t; if (a < 1 || a > count) throw userError('Halaman "' + t + '" tidak ada. Dokumen ini berisi ' + count + ' halaman.'); wanted.add(a - 1); }
      else throw userError('Format rentang "' + t + '" tidak dikenali. Tulis seperti contoh: 1-3, 5. Dokumen ini berisi ' + count + ' halaman.');
    }
    if (!wanted.size) throw userError('Tidak ada halaman yang dipilih.');
    const idx = Array.from(wanted).sort((a, b)=> a - b);
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, idx);
    pages.forEach(pg=> out.addPage(pg));
    const bytes = await out.save();
    return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].name) + '-halaman.pdf', note: idx.length + ' halaman disimpan ke file hasil.' };
  }
};
/* ============ Kompres PDF ============ */
window.TOOLS['kompres-pdf'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Kompres PDF', libs: LIB.pdfjs.concat(LIB.jspdf), compressHint: false,
  async convert(files, opts, ctx){
    const pdf = await openPdf(files[0]);
    const { jsPDF } = window.jspdf;
    let out = null;
    for (let p = 1; p <= pdf.numPages; p++){
      if (ctx.isCancelled()) throw new Error('dibatalkan');
      const page = await pdf.getPage(p);
      const base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width; canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const data = canvas.toDataURL('image/jpeg', 0.72);
      if (!out) out = new jsPDF({ unit: 'pt', format: [base.width, base.height] });
      else out.addPage([base.width, base.height]);
      out.addImage(data, 'JPEG', 0, 0, base.width, base.height);
      canvas.width = 0; canvas.height = 0;
      ctx.progress(Math.round(p / pdf.numPages * 100), 'Mengompres halaman ' + p + ' dari ' + pdf.numPages);
      await ctx.tick();
    }
    const blob = out.output('blob');
    const note = blob.size >= files[0].size
      ? 'Hasil tidak lebih kecil dari berkas asli untuk berkas ini, karena isinya sudah padat. Berkas hasil tetap dapat diunduh.'
      : 'Ukuran berhasil dikurangi dari ' + fmtSize(files[0].size) + ' menjadi ' + fmtSize(blob.size) + '.';
    return { blob, filename: baseName(files[0].name) + '-kompres.pdf', note };
  }
};
/* ============ Putar PDF ============ */
window.TOOLS['putar-pdf'] = {
  exts: ['pdf'], acceptAttr: '.pdf', acceptLabel: 'PDF', convertLabel: 'Putar PDF', libs: LIB.pdflib, compressHint: true,
  renderOptions(el, files){
    segOptions(el, 'Sudut putaran (semua halaman)', [{ val: '90', text: '90° searah jarum jam' }, { val: '180', text: '180°' }, { val: '270', text: '270° searah jarum jam' }], '90');
    el.insertAdjacentHTML('beforeend', '<div class="rotate-preview"><canvas id="rotPreview" width="220" height="300"></canvas></div>');
    el._onseg = (val)=>{ const c = document.getElementById('rotPreview'); if (c) c.style.transform = 'rotate(' + val + 'deg)'; };
    (async ()=>{
      try {
        await ensureLibs(LIB.pdfjs);
        const pdf = await openPdf(files[0]);
        const page = await pdf.getPage(1);
        const canvas = document.getElementById('rotPreview');
        if (!canvas) return;
        const vp = page.getViewport({ scale: 0.55 });
        canvas.width = vp.width; canvas.height = vp.height;
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      } catch (e){ /* pratinjau gagal tidak menghalangi proses */ }
    })();
  },
  collectOptions(){ const el = document.getElementById('toolOptions'); return { angle: parseInt(segValue(el) || '90', 10) }; },
  async convert(files, opts, ctx){
    const { PDFDocument, degrees } = window.PDFLib;
    let src;
    try { src = await PDFDocument.load(await files[0].arrayBuffer()); }
    catch (e){ throw userError('Berkas PDF ini tidak dapat dibaca. Kemungkinan berkas rusak atau terproteksi kata sandi.'); }
    const pages = src.getPages();
    pages.forEach((pg, i)=>{
      const cur = pg.getRotation().angle || 0;
      pg.setRotation(degrees((cur + (opts.angle || 90)) % 360));
      ctx.progress(Math.round((i + 1) / pages.length * 100), 'Memutar halaman ' + (i + 1) + ' dari ' + pages.length);
    });
    const bytes = await src.save();
    return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].name) + '-putar.pdf' };
  }
};
