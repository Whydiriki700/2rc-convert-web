/* 2RC Convert — mesin zona bersama. Semua proses di browser pengunjung. */
'use strict';
const MAX_BYTES = 5 * 1024 * 1024;
const SHOPEE_URL = 'https://shopee.co.id/product/797551016/23484858095';
const CTA_TEXT = 'Chat dulu, kirim bahannya, baru checkout.';

const _loaded = {};
function loadScript(src){
  if (_loaded[src]) return _loaded[src];
  _loaded[src] = new Promise((res, rej)=>{
    const s = document.createElement('script');
    s.src = src; s.onload = ()=>res(); s.onerror = ()=>rej(new Error('Gagal memuat pustaka.'));
    document.head.appendChild(s);
  });
  return _loaded[src];
}
async function ensureLibs(list){ for (const src of list) await loadScript(src); }

function fmtSize(b){
  if (b < 1024) return b + ' B';
  if (b < 1024*1024) return (b/1024).toFixed(1).replace('.', ',') + ' KB';
  return (b/(1024*1024)).toFixed(1).replace('.', ',') + ' MB';
}
function baseName(name){ return name.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]/g, '-').trim() || 'file'; }
function extOf(name){ const m = name.toLowerCase().match(/\.([a-z0-9]+)$/); return m ? m[1] : ''; }
function downloadBlob(blob, filename){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 4000);
}
const tick = ()=>new Promise(r=>setTimeout(r, 0));
const ICON_FILE = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>';
const ICON_UPLOAD = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22384A" stroke-width="1.6"><path d="M12 16V4m0 0l-4 4m4-4l4 4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>';
const ICON_CHECK = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5"/></svg>';

/* Definisi tool didaftarkan oleh tools.js ke window.TOOLS[id] */
window.TOOLS = window.TOOLS || {};

function initZone(toolId){
  const def = window.TOOLS[toolId];
  const zone = document.getElementById('zone');
  if (!def || !zone) return;
  let files = [];
  let result = null;
  let cancelled = false;

  zone.innerHTML = '';
  const root = document.createElement('div');
  zone.appendChild(root);

  function render(html){
    root.innerHTML = '<div class="zone-state">' + html + '</div>';
  }
  function ctaButton(cls){
    return '<a class="btn btn-brand ' + (cls||'') + '" href="' + SHOPEE_URL + '" target="_blank" rel="noopener">' + CTA_TEXT + '</a>';
  }

  /* ---------- Keadaan kosong ---------- */
  function showIdle(){
    result = null; cancelled = false;
    render(
      '<div class="drop" id="drop" tabindex="0" role="button" aria-label="Pilih berkas">' +
        ICON_UPLOAD +
        '<div class="big">Tarik berkas ke sini</div>' +
        '<div>atau</div>' +
        '<button type="button" class="btn btn-brand" id="pickBtn">Pilih Berkas</button>' +
        '<div class="fmt">' + def.acceptLabel + ' · maksimum 5 MB untuk hasil gratis</div>' +
      '</div>' +
      '<input type="file" id="fileInput" hidden ' + (def.multiple ? 'multiple ' : '') + 'accept="' + def.acceptAttr + '">' +
      '<div id="zoneMsg" aria-live="polite"></div>'
    );
    const drop = document.getElementById('drop');
    const input = document.getElementById('fileInput');
    document.getElementById('pickBtn').addEventListener('click', e=>{ e.stopPropagation(); input.click(); });
    drop.addEventListener('click', ()=>input.click());
    drop.addEventListener('keydown', e=>{ if (e.key==='Enter'||e.key===' '){ e.preventDefault(); input.click(); } });
    let dragCount = 0;
    drop.addEventListener('dragenter', e=>{ e.preventDefault(); dragCount++; drop.classList.add('drag'); drop.querySelector('.big').textContent = 'Lepaskan berkas di sini'; });
    drop.addEventListener('dragleave', ()=>{ dragCount--; if (dragCount<=0){ dragCount=0; drop.classList.remove('drag'); drop.querySelector('.big').textContent = 'Tarik berkas ke sini'; } });
    drop.addEventListener('dragover', e=>e.preventDefault());
    drop.addEventListener('drop', e=>{ e.preventDefault(); dragCount=0; handleFiles(e.dataTransfer.files); });
    input.addEventListener('change', ()=>{ handleFiles(input.files); input.value=''; });
    drop.addEventListener('paste', e=>{ if (e.clipboardData && e.clipboardData.files.length) handleFiles(e.clipboardData.files); });
  }

  function zoneMsg(html){ const m = document.getElementById('zoneMsg'); if (m) m.innerHTML = html; }

  function handleFiles(fileList){
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;
    const errors = [];
    const valid = [];
    for (const f of incoming){
      const ext = extOf(f.name);
      if (!def.exts.includes(ext)){ errors.push('Berkas "' + f.name + '" berformat .' + (ext || '?') + '. Tool ini menerima ' + def.acceptLabel + '.'); continue; }
      if (f.size === 0){ errors.push('Berkas "' + f.name + '" kosong (0 byte).'); continue; }
      valid.push(f);
    }
    if (!def.multiple) files = valid.slice(0, 1);
    else files = files.concat(valid);
    if (!files.length){
      showIdle();
      zoneMsg('<div class="msg msg-err" role="alert">' + errors.join('<br>') + '</div>');
      return;
    }
    showSelected(errors);
  }

  /* ---------- Keadaan file terpilih ---------- */
  function showSelected(errors){
    errors = errors || [];
    const oversize = files.filter(f=>f.size > MAX_BYTES);
    let html = '';
    files.forEach((f, i)=>{
      html += '<div class="filechip"><span class="fi">' + ICON_FILE + '</span>' +
        '<span class="fname" title="' + f.name.replace(/"/g,'&quot;') + '">' + f.name + '</span>' +
        '<span class="fsize">' + fmtSize(f.size) + '</span><span class="sp"></span>' +
        (def.multiple ? '<button type="button" class="icon-btn" data-up="' + i + '" aria-label="Naikkan">↑</button><button type="button" class="icon-btn" data-down="' + i + '" aria-label="Turunkan">↓</button>' : '') +
        '<button type="button" class="icon-btn" data-del="' + i + '" aria-label="Hapus file">✕</button></div>';
    });
    if (def.multiple) html += '<div class="small-note">Urutan berkas di daftar ini adalah urutan isi berkas hasil.</div><button type="button" class="btn-text" id="addMore">+ Tambah berkas</button><input type="file" id="fileInput2" hidden multiple accept="' + def.acceptAttr + '">';
    if (errors.length) html += '<div class="msg msg-err" role="alert">' + errors.join('<br>') + '</div>';
    html += '<div id="toolOptions"></div>';
    if (oversize.length){
      const f = oversize[0];
      html += '<div class="msg msg-warn">File "' + f.name + '" berukuran ' + fmtSize(f.size) + ', melewati batas gratis 5 MB. Batas ini menjaga tool tetap cepat diproses di peramban Anda.' +
        (def.compressHint ? '<br>Pilihan pertama: <a href="kompres-pdf.html">Kompres Dulu</a> berkas ini dengan tool Kompres PDF kami, tetap gratis, lalu kembali ke halaman ini.' : '') +
        '<br>Atau serahkan kepada tim 2RC untuk dikerjakan dan diperiksa satu per satu.</div>' +
        '<div class="zone-actions">' + ctaButton('btn-big') + '<button type="button" class="btn-text" id="resetBtn">Ubah berkas lain</button></div>';
    } else {
      html += '<div class="zone-actions"><button type="button" class="btn btn-brand btn-big" id="convertBtn">' + def.convertLabel + '</button>' +
        '<button type="button" class="btn-text" id="resetBtn">Ganti berkas</button></div>';
    }
    html += '<div id="zoneMsg" aria-live="polite"></div>';
    render(html);
    root.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click', ()=>{ files.splice(+b.dataset.del, 1); files.length ? showSelected() : showIdle(); }));
    root.querySelectorAll('[data-up]').forEach(b=>b.addEventListener('click', ()=>{ const i=+b.dataset.up; if (i>0){ const t=files[i-1]; files[i-1]=files[i]; files[i]=t; showSelected(); } }));
    root.querySelectorAll('[data-down]').forEach(b=>b.addEventListener('click', ()=>{ const i=+b.dataset.down; if (i<files.length-1){ const t=files[i+1]; files[i+1]=files[i]; files[i]=t; showSelected(); } }));
    const add = document.getElementById('addMore');
    if (add){ const inp = document.getElementById('fileInput2'); add.addEventListener('click', ()=>inp.click()); inp.addEventListener('change', ()=>{ handleFiles(inp.files); inp.value=''; }); }
    const rb = document.getElementById('resetBtn'); if (rb) rb.addEventListener('click', ()=>{ files=[]; showIdle(); });
    if (def.renderOptions) def.renderOptions(document.getElementById('toolOptions'), files);
    const cb = document.getElementById('convertBtn');
    if (cb) cb.addEventListener('click', runConvert);
  }

  /* ---------- Proses ---------- */
  function showProcessing(){
    render(
      '<div class="filechip"><span class="fi">' + ICON_FILE + '</span><span class="fname">' + (files.length > 1 ? files.length + ' berkas dipilih' : files[0].name) + '</span><span class="sp"></span></div>' +
      '<div class="progress-rel"><div class="progress-bar progress-indet" id="pbar" role="progressbar"></div></div>' +
      '<div class="stage-label" id="stageLabel">Menyiapkan tool…</div>' +
      '<div class="small-note">Jangan tutup halaman ini selama proses berjalan.</div>' +
      '<div class="zone-actions"><button type="button" class="btn-text" id="cancelBtn">Batalkan</button></div>'
    );
    document.getElementById('cancelBtn').addEventListener('click', ()=>{ cancelled = true; });
  }
  function setProgress(pct, label){
    const bar = document.getElementById('pbar'); const lab = document.getElementById('stageLabel');
    if (lab && label) lab.textContent = label;
    if (bar){
      if (pct === null || pct === undefined){ bar.classList.add('progress-indet'); bar.style.width = '35%'; }
      else { bar.classList.remove('progress-indet'); bar.style.width = Math.max(2, Math.min(100, pct)) + '%'; bar.setAttribute('aria-valuenow', Math.round(pct)); }
    }
  }

  async function runConvert(){
    if (def.minFiles && files.length < def.minFiles){
      zoneMsg('<div class="msg msg-err" role="alert">Tool ini memerlukan minimal ' + def.minFiles + ' berkas. Saat ini baru ' + files.length + ' berkas dipilih.</div>');
      return;
    }
    const opts = def.collectOptions ? def.collectOptions() : {};
    if (opts && opts.error){ zoneMsg('<div class="msg msg-err" role="alert">' + opts.error + '</div>'); return; }
    cancelled = false;
    showProcessing();
    await tick();
    try {
      if (def.libs && def.libs.length){ setProgress(null, 'Menyiapkan tool…'); await ensureLibs(def.libs); }
      const ctx = { progress: setProgress, isCancelled: ()=>cancelled, tick };
      result = await def.convert(files, opts, ctx);
      if (cancelled){ showSelected(); return; }
      showSuccess();
    } catch (err){
      if (cancelled){ showSelected(); return; }
      showError(err);
    }
  }

  /* ---------- Sukses ---------- */
  function showSuccess(){
    const r = result;
    render(
      '<div class="success-head"><span class="ok-circle">' + ICON_CHECK + '</span><div><h3 style="font-size:19px">Berhasil diubah</h3><div class="stage-label">' + r.filename + ' · ' + fmtSize(r.blob.size) + '</div></div></div>' +
      (r.note ? '<div class="msg msg-warn" style="margin-top:14px">' + r.note + '</div>' : '') +
      '<div class="zone-actions"><button type="button" class="btn btn-brand btn-big" id="dlBtn">Unduh Hasil · ' + (r.filename.split('.').pop() || '').toUpperCase() + ' · ' + fmtSize(r.blob.size) + '</button>' +
      '<button type="button" class="btn-text" id="againBtn">Ubah berkas lain</button></div>' +
      '<div class="small-note">Berkas diproses di perangkat Anda sendiri dan tidak diunggah ke server. Berkas Anda tidak tersimpan di mana pun. Setelah tab ini ditutup, berkas terhapus dari perangkat ini.</div>' +
      '<div class="moment-card"><h3>Memerlukan hasil yang rapi seperti aslinya?</h3>' +
      '<p>Versi gratis sesuai untuk berkas sederhana. Untuk berkas besar, banyak berkas, atau hasil yang harus rapi, serahkan kepada tim 2RC. Listing Convert File 2RC telah terjual 848+ kali di Shopee.</p>' + ctaButton('') + '</div>'
    );
    document.getElementById('dlBtn').addEventListener('click', ()=>{ downloadBlob(r.blob, r.filename); if (!document.getElementById('savedNote')){ const n = document.createElement('div'); n.id = 'savedNote'; n.className = 'small-note'; n.textContent = 'Tersimpan di folder Unduhan perangkat Anda.'; document.getElementById('dlBtn').closest('.zone-actions').after(n); } });
    document.getElementById('againBtn').addEventListener('click', ()=>{ files=[]; showIdle(); });
  }

  /* ---------- Gagal ---------- */
  function showError(err){
    const msg = (err && err.userMessage) ? err.userMessage :
      'Maaf, berkas ini tidak dapat diubah. Kemungkinan berkas rusak atau terproteksi kata sandi. Silakan coba buka berkas di perangkat lain, lalu simpan ulang.';
    render(
      '<div class="msg msg-err" role="alert" style="margin:0 0 6px">' + msg + '</div>' +
      '<p style="font-size:14px;color:var(--ink-soft)">Apabila berkas tetap tidak dapat diproses di sini, tim 2RC dapat mengerjakannya secara manual untuk Anda.</p>' +
      '<div class="zone-actions"><button type="button" class="btn btn-brand" id="retryBtn">Coba Lagi</button>' +
      '<button type="button" class="btn-text" id="resetBtn2">Pilih Berkas Lain</button>' + ctaButton('') + '</div>'
    );
    document.getElementById('retryBtn').addEventListener('click', runConvert);
    document.getElementById('resetBtn2').addEventListener('click', ()=>{ files=[]; showIdle(); });
  }

  window.addEventListener('dragover', e=>e.preventDefault());
  window.addEventListener('drop', e=>e.preventDefault());
  showIdle();
}
function userError(message){ const e = new Error(message); e.userMessage = message; return e; }
