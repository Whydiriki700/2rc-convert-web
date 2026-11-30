# Audit UI dan Implementasi — Situs Convert File 2RC Digital Creative

Frontend Engineer, 2026-11-30. Untuk build di tab utama; konsep tema dipimpin Visual Designer, alur oleh Product Manager. Acuan brand: ~/workspace/your_files/2rc-desain-acuan/TASTE-DESAIN-2RC.md (krem #F6F5F3, slate navy #22384A, oranye #F26B1D, hijau tua #226543, Poppins/Montserrat, logo kiri atas kecil, tanpa latar gelap penuh, tanpa gradasi/neon). Produk: 13 tool convert client-side, batas gratis 5 MB per file, CTA terkunci persis "Chat dulu, kirim bahannya, baru checkout." ke listing Convert File Shopee.

## 1. Pola interaksi unggah yang paling tidak rawan gagal

Satu zona unggah per halaman tool, dengan aturan berikut:

1. **Dua jalan masuk selalu**: seret-dan-jatuhkan DAN klik-untuk-memilih. Mayoritas pengguna Indonesia datang dari HP, dan di HP tidak ada seret file; zona yang hanya menerima drop adalah kegagalan terbanyak pola ini. Klik membuka pemilih file asli lewat `<label>`/tombol sungguhan yang membungkus `input[type=file]` tersembunyi visual. Jalan ketiga murah: tempel dari clipboard (Ctrl+V) boleh ditambah, tidak wajib.
2. **`accept` per tool + validasi manual sesudah pilih.** Atribut `accept` hanya petunjuk pemilih, bukan jaminan. Sesudah file dipilih, validasi berurutan dan berhenti di kegagalan pertama: (a) ekstensi/MIME sesuai tool, (b) ukuran ≤ 5 MB. Keduanya diperiksa di tahap PILIH, bukan sesudah proses, supaya pengguna tidak pernah menunggu proses untuk mengetahui file-nya ditolak. Pesan penolakan menyebut angka nyata: "File ini 8,2 MB. Batas gratis 5 MB."
3. **Kartu pratinjau berkas**: ikon menurut jenis, nama file (potong tengah bila panjang), ukuran terformat lokal (KB/MB, koma desimal), tombol hapus (X) per file. Untuk PDF, jumlah halaman boleh menyusul secara async sesudah pdf.js membaca metadata, tanpa memblokir. Untuk JPG ke PDF, tampilkan thumbnail dari `URL.createObjectURL` dan cabut URL itu saat file dihapus.
4. **Tombol Konversi eksplisit selalu.** Jangan memproses otomatis saat file dipilih: pengguna harus bisa menukar/menghapus file dulu, dan di tool banyak-file urutan harus bisa diatur dulu. Tombol adalah CTA oranye utama halaman.
5. **Antrean Gabung PDF (dan tool banyak-file lain)**: daftar vertikal dengan (a) urutan = urutan hasil, dinyatakan dalam teks ("Urutan file di daftar ini = urutan halaman di hasil"), (b) susun ulang lewat seret di desktop DAN tombol panah naik/turun per baris, karena seret tidak bekerja untuk sentuh dan keyboard, (c) hapus per baris, (d) tombol "Tambah file" tetap tersedia, (e) minimal 2 file ditegakkan dengan pesan, bukan tombol mati tanpa penjelasan, (f) batas 5 MB berlaku per file dan total antrean ditampilkan; total besar adalah risiko memori, tampilkan apa adanya.
6. **Jebakan peristiwa yang wajib ditutup**: cegah `dragover`/`drop` bawaan di window supaya file yang jatuh di luar zona tidak menavigasi browser keluar halaman; hitung dragenter/dragleave dengan penyeimbang supaya bingkai aktif zona tidak berkedip; reset `input.value` sesudah dibaca supaya memilih file yang sama dua kali tetap memicu perubahan; keadaan seret aktif harus visual jelas (bingkai oranye + teks berubah).

## 2. Keadaan UI wajib per tahap (tidak boleh ada tahap tanpa keadaan)

Aturan bahasa yang mengikat semua keadaan di bawah ini (perintah Master 2026-11-30): seluruh pesan antarmuka memakai Bahasa Indonesia yang rapi, profesional, dan baku. Dilarang bahasa kampung dan slang di pesan UI mana pun. Contoh pesan di berkas ini mengikuti aturan itu dan build wajib mempertahankannya saat menulis variasi pesan baru.

1. **Idle**: zona unggah dengan ikon garis, instruksi utama "Tarik file ke sini, atau klik untuk memilih", dan di bawahnya format + batas yang dinyatakan di muka ("PDF · maks 5 MB · gratis"). Tidak ada batas yang baru diketahui pengguna di tengah jalan.
2. **File dipilih**: kartu pratinjau tampil, tombol Konversi aktif dan menonjol, kesalahan validasi tampil inline di tahap ini juga (kartu berubah keadaan error dengan pesan spesifik di bawahnya), file bisa dihapus/ditukar tanpa muat ulang.
3. **Menyiapkan tool** (sub-keadaan nyata, jangan dilompati): library berat dimuat malas saat aksi pertama (lihat butir 5); selama itu tombol bertuliskan "Menyiapkan tool…" dengan penanda sibuk. Halaman tidak boleh terasa mati di klik pertama.
4. **Memproses**: progres terukur bila library memungkinkan, dan di tool berbasis halaman itu hampir selalu mungkin: persen + label tahap ("Membaca halaman 3 dari 12", "Menggabungkan…", "Membuat file hasil…"). Di titik yang memang tidak terukur, pakai penanda tak-terukur yang jujur, bukan persen karangan. Masukan dikunci, tombol Konversi nonaktif, dan ada catatan satu baris "Jangan tutup halaman ini selama proses berjalan." Syarat implementasi: loop per halaman wajib menyerahkan napas ke peramban (await per halaman/chunk) supaya progres benar-benar tergambar dan halaman tidak terlihat membeku di HP; proses yang membekukan UI 10 detik akan ditinggal pengguna dan dilaporkan sebagai situs rusak.
5. **Sukses**: keadaan berhasil yang jelas (ikon centang, hijau brand #226543), nama + ukuran file hasil, tombol **Unduh** sebagai aksi utama terbesar, tombol sekunder "Konversi file lain" yang mereset ke idle tanpa muat ulang, dan satu baris kepercayaan yang benar secara teknis: "File diproses di perangkat kamu sendiri, tidak diunggah ke server." Satu catatan kecil yang jujur: hasil hanya ada di memori halaman, memuat ulang halaman menghilangkannya.
6. **Gagal**: pesan spesifik per kelas kegagalan dalam Bahasa Indonesia manusiawi, bukan pengecualian mentah dan bukan "terjadi kesalahan" sendirian. Kelas minimum: jenis file salah, melebihi 5 MB, file rusak/tidak terbaca, PDF terkunci kata sandi, PDF hasil scan tanpa teks (khusus tool berbasis teks, lihat butir 3A), file kosong, kegagalan library. Kartu file tetap ada supaya pengguna bisa menghapus dan mencoba file lain. Setiap keadaan gagal menampilkan jalan keluar layanan berbayar sebagai teks pendamping yang wajar (bukan pop-up, bukan interstisial): file yang terlalu besar/rumit untuk tool gratis memang adalah calon layanan Convert File, dan CTA terkunci ditempatkan di sini apa adanya.

## 3. Jebakan teknis per keluarga tool dan cara UI mengomunikasikannya dengan jujur

Prinsip komunikasi yang kupagari untuk semua keluarga: tiga lapis kejujuran. (1) Satu baris ekspektasi di bawah judul tool, dibingkai positif dan spesifik. (2) Deteksi dini yang faktual (scan, terkunci, kosong) disampaikan sebagai catatan netral, bukan alarm merah. (3) Catatan sesudah hasil + jalan ke layanan berbayar untuk kasus berat. Yang dilarang: janji "hasil sama persis seperti file asli" di tool mana pun, karena tidak ada satu pun keluarga di bawah ini yang bisa memenuhinya di browser.

### 3A. PDF ke Office (PDF ke Word/Excel/PPT, PDF ke Teks) — berbasis ekstraksi teks pdf.js
- pdf.js mengekstrak run teks, bukan tata letak. Kolom ganda akan tercampur urutan bacanya, tabel tidak punya struktur, font menjadi font bawaan hasil, gambar tidak ikut (atau ikut tanpa posisi yang bisa dipertanggungjawabkan). UI: baris ekspektasi "Paling bagus untuk PDF berisi teks. Tata letak rumit (kolom, tabel rapat) bisa berubah dan perlu dirapikan."
- **PDF ke Excel adalah tool paling rapuh di set ini**: tidak ada deteksi tabel sungguhan; sel dibangun dari pengelompokan koordinat x/y. Baris ekspektasi wajib menyebut hasil adalah bahan awal tabel, bukan tabel jadi.
- **Kegagalan nomor satu: PDF hasil scan.** PDF scan adalah gambar; teks yang terekstrak nol dan hasil konversi kosong. Wajib dideteksi (jumlah teks terekstrak = 0) dan dikatakan terus terang sebelum pengguna mengunduh file kosong: "PDF ini sepertinya hasil scan, tidak ada teks yang bisa dibaca, jadi hasil konversi akan kosong." OCR client-side tidak ada di tumpukan ini (dan tesseract.js terlalu berat untuk dijanjikan diam-diam); jalan keluarnya adalah CTA layanan. Mendeteksi dan berkata jujur di sini adalah pembeda kepercayaan terbesar situs ini.
- PDF terkunci kata sandi: pdf.js melempar PasswordException; pesan spesifik "PDF ini dilindungi kata sandi…" dengan jalan keluar.
- PDF ke PPT: hasil realistis adalah satu kotak teks per halaman, bukan desain slide yang bisa diedit per elemen. Baris ekspektasi: "Setiap halaman PDF menjadi satu slide berisi teksnya."

### 3B. Office ke PDF (Word/Excel/PPT ke PDF) — berbasis render pendekatan
- Tidak ada renderer tata letak Office yang setia di browser. Word ke PDF lewat mammoth berarti konversi semantik ke HTML (judul, paragraf, daftar, tabel dasar bertahan; header/footer, kotak teks, kolom, dan pemenggalan halaman asli hilang), lalu HTML itu yang dirender ke PDF. Excel ke PDF lewat SheetJS berarti nilai sel dibaca, bukan tata letak cetak: lebar kolom, area cetak, dan rumus tampil sebagai nilai. **PPT ke PDF adalah tool terlemah di seluruh set**: tumpukan yang terdaftar tidak punya pembaca/render slide pptx (PptxGenJS menulis pptx, tidak membacanya); yang bisa dibangun adalah ekstraksi teks slide ke halaman PDF sederhana. Ketiga tool ini wajib membawa baris ekspektasi yang sama jenisnya: "Hasil mendekati tampilan asli untuk dokumen sederhana; dokumen dengan layout kompleks bisa berubah." Khusus PPT, jangan pernah menulis "mengubah slide menjadi PDF" tanpa kualifikasi itu.
- Font pengganti mengubah metrik teks: baris bergeser, halaman bisa bertambah/berkurang. Ini bukan bug build, ini sifat jalurnya; komunikasikan lewat baris ekspektasi, bukan lewat pesan error.
- Dokumen panjang dirender berurutan halaman demi halaman dan kanvas dibebaskan sesudah dipakai; menggambar semua halaman sekaligus adalah jalur kehabisan memori di HP.

### 3C. PDF ke JPG — berbasis render canvas pdf.js
- Pilihan kualitas = skala render. Bawaan skala 2 (sekitar 150 DPI) dan pemilih sederhana dua tingkat ("Standar / Tajam") dengan akibat yang ditulis dalam kata pengguna: "Tajam: gambar lebih jernih, file lebih besar, proses lebih lama." Jangan tampilkan angka DPI mentah sebagai satu-satunya penjelasan.
- Batas memori itu nyata dan diam-diam mematikan: satu halaman A4 pada skala besar bisa melewati batas kanvas/bitmap HP Android murah dan tab tertutup tanpa pesan apa pun. Pagarku: skala dibatasi (maks setara ±200 DPI), render strictly satu halaman pada satu waktu, blob halaman sebelumnya tidak ditahan lebih lama dari perlu.
- Banyak halaman = banyak file. Mengunduh satu per satu akan diblokir peramban sesudah unduhan kedua/ketiga. Pagarku: hasil banyak halaman dibungkus SATU file ZIP (tambah JSZip, dimuat malas hanya di halaman ini) dengan nama berurutan `nama-halaman-1.jpg`, dst.; unduhan tunggal untuk satu halaman tetap JPG langsung. Tombolnya berkata "Unduh semua (ZIP)".

### 3D. Lintas keluarga (berlaku untuk 13 tool)
- **pdf.js worker wajib versi sama dan di-host sendiri** di Vercel bersama halamannya. Ketidakcocokan versi worker adalah kegagalan senyap paling klasik pdf.js; CDN pihak ketiga juga merusak janji privasi dan keandalan. Semua library dipin versi persisnya.
- **Klaim "tanpa server" harus benar di kode**, bukan hanya di teks: tidak ada analitik yang mengirim nama file, tidak ada pelaporan error yang membawa isi/nama file keluar. Klaim UI yang kupagari: "File tidak pernah meninggalkan perangkat kamu" hanya boleh tampil karena memang bisa dibuktikan dari perilaku jaringan halaman (QC memeriksanya, lihat butir 7).
- **Nama file hasil disanitasi**: nama asal dibersihkan dari karakter bermasalah, sufiks jelas (`-hasil.docx`, `-gabungan.pdf`, `halaman-3.jpg`), ekstensi selalu benar menurut tool.
- **Putar PDF**: sudut dipilih eksplisit per dokumen (90/180/270) dengan pratinjau halaman pertama yang ikut berputar secara visual sebelum proses; pengguna tidak boleh menebak arah. **Pisah PDF**: masukan rentang dalam teks ("1-3, 5, 8") dengan validasi terhadap jumlah halaman nyata dan pesan yang menyebut rentang sah ("Dokumen ini 10 halaman"). **Kompres PDF**: ekspektasi paling rawan janji berlebih; hasil realistis client-side adalah render ulang halaman sebagai gambar terkompresi, yang menurunkan kualitas visual dan menghilangkan teks terpilih. Baris ekspektasinya wajib jujur: "Ukuran turun dengan menggambar ulang halaman sebagai gambar; teks tidak bisa dipilih lagi di hasil." Bila hasil ternyata tidak lebih kecil, katakan apa adanya di keadaan sukses ("Hasil tidak lebih kecil dari aslinya untuk file ini") dan tetap beri unduhan, jangan berpura-pura berhasil mengecilkan.
- Safari iOS adalah peramban risiko tertinggi untuk unduhan blob dan batas kanvas; ia masuk QC wajib dengan perangkat nyata, bukan emulator.

## 4. Kebutuhan performa

1. **Satu halaman statis per tool; library hanya milik halaman itu.** Halaman PDF ke JPG tidak memuat SheetJS, halaman Excel tidak memuat pdf.js. Tidak ada bundle SPA yang mengirim 13 library ke semua pengunjung. Ini juga keputusan SEO: halaman ringan memuat cepat dari pencarian Google di HP murah.
2. **Muat malas library berat pada aksi pertama** (dynamic import saat file dipilih / tombol Konversi ditekan), dengan keadaan "Menyiapkan tool…" dari butir 2. Konten halaman (judul, penjelasan, FAQ) harus sudah terbaca dan terindeks tanpa menunggu library.
3. **Anggaran kasar per halaman**: HTML+CSS awal di bawah ±100 KB; font Poppins + Montserrat subset latin, `display=swap`, idealnya di-host sendiri sebagai woff2 (Google Fonts boleh, tapi host-sendiri lebih andal dan konsisten dengan klaim privasi); logo 1024x1024 TIDAK disajikan mentah, buat turunan web kecil (mis. 256px, terkompresi) dari berkas logo resmi.
4. pdf.js + worker-nya adalah muatan terbesar yang sah; ia hanya ada di halaman yang memakai pdf.js, ter-cache panjang oleh header Vercel karena nama file berversi.
5. Tidak ada framework berat yang dibutuhkan alur ini; vanilla JS per halaman menjaga anggaran dan menghilangkan satu kelas kegagalan. Bila build memilih generator statis, pastikan outputnya tetap halaman per tool dengan pemisahan library seperti di atas.

## 5. Aksesibilitas minimum

1. Zona unggah bisa dioperasikan keyboard penuh: tombol/label sungguhan, cincin fokus terlihat (slate/oranye), Enter/Spasi membuka pemilih. Seret tidak pernah jadi satu-satunya jalan untuk fungsi apa pun (termasuk susun ulang antrean: panah naik/turun).
2. Perubahan keadaan diumumkan: wilayah `aria-live="polite"` untuk "File ditambahkan", "Konversi selesai", dan progres berkala; kesalahan memakai `role="alert"`. Progres terukur memakai `role="progressbar"` dengan nilai, dan persen selalu tampil sebagai teks (tidak hanya warna/bar).
3. Kontras terukur terhadap krem #F6F5F3: slate #22384A untuk teks isi (lolos). Oranye #F26B1D di atas krem hanya ±3:1, jadi oranye hanya untuk elemen besar/tebal: teks tombol CTA putih tebal ≥16px di atas oranye (ambang teks besar), kata kunci headline besar. Teks isi dan tautan kecil tidak memakai oranye. Teks error memakai merah tua yang lolos di krem (mis. #B3261E), teks sukses memakai hijau brand #226543 untuk teks besar/tebal; informasi tidak pernah disampaikan hanya lewat warna (selalu ada ikon + teks).
4. Sasaran sentuh ≥44px: tombol utama, X hapus, panah susun ulang, pemilih kualitas.
5. Hormati `prefers-reduced-motion`: animasi putar/progres diganti penanda statis + teks persen.
6. Semua label dan pesan dalam Bahasa Indonesia; pesan error terhubung ke kartu file yang bersangkutan, bukan melayang tanpa konteks.

## 6. Catatan brand untuk build (masukan ke spec Visual Designer, bukan menggantikannya)

Pola acuan yang paling cocok: halaman indeks tool memakai pola Grid Kartu (13 kartu tool, sudut membulat, ikon garis oranye, label singkat) di atas krem; halaman tool memakai pola Poster Tipografi Minimal yang difokuskan: logo kiri atas kecil, headline Title Case dengan satu kata oranye, zona unggah sebagai satu-satunya elemen besar, di bawahnya penjelasan singkat + batas jujur + FAQ (yang sekaligus melayani SEO dan kejujuran butir 3). CTA layanan tampil sebagai pita slate navy dengan tombol pil oranye, mengikuti pola pita CTA acuan, dengan teks CTA terkunci persis. Tidak ada mode gelap untuk situs ini; acuan melarang latar gelap penuh.

## 7. Checklist QC UI untuk build (gerbang lulus)

Per tool, dengan berkas uji nyata:
- [ ] Berkas sah untuk tiap tool menghasilkan unduhan yang TERBUKA BENAR di aplikasi tujuannya (Word/Excel/PowerPoint/LibreOffice, penampil PDF, penampil gambar), bukan sekadar unduhan selesai.
- [ ] PDF hasil scan di tool berbasis teks memicu pesan scan dan tidak menghasilkan unduhan kosong yang berpura-pura sukses.
- [ ] PDF terkunci kata sandi menghasilkan pesan terkunci yang spesifik.
- [ ] File 5,1 MB ditolak di tahap pilih dengan pesan berisi ukuran nyata; file tepat 5 MB diterima.
- [ ] File jenis salah (mis. .png ke tool PDF) ditolak di tahap pilih.
- [ ] Jatuhkan file di luar zona: halaman tidak berpindah, tidak ada yang hilang.
- [ ] Pilih file yang sama dua kali berturut-turut: keduanya terdaftar.
- [ ] Gabung PDF: susun ulang lewat panah dan lewat seret mengubah urutan hasil (dibuktikan dari isi PDF hasil), hapus baris bekerja, 1 file ditolak dengan pesan minimal-2.
- [ ] Pisah PDF: rentang tidak sah ("7-99" pada dokumen 10 halaman) ditolak dengan pesan menyebut jumlah halaman nyata.
- [ ] PDF ke JPG banyak halaman menghasilkan satu ZIP berisi halaman berurutan bernama benar; kualitas Tajam terukur lebih besar dari Standar.
- [ ] Kompres PDF yang hasilnya tidak mengecil menampilkan pengakuan jujur itu di keadaan sukses.
- [ ] Progres bergerak terlihat selama proses PDF 12+ halaman di HP Android murah; halaman tidak membeku total; tidak ada tab yang mati di PDF ke JPG kualitas Tajam.
- [ ] Keadaan gagal tidak pernah menampilkan teks pengecualian mentah/stack/kode error library.
- [ ] Klaim privasi dibuktikan: panel jaringan peramban selama satu konversi penuh menunjukkan nol permintaan keluar yang membawa file/nama file.
- [ ] Peramban uji: Chrome Android (perangkat murah nyata), Safari iOS nyata (unduhan blob benar-benar tersimpan), Chrome desktop, Firefox desktop.
- [ ] Keyboard saja: satu konversi penuh per tool bisa diselesaikan tanpa tetikus, fokus terlihat di semua langkah.
- [ ] Pembaca layar (TalkBack/VoiceOver) mengumumkan file ditambahkan, progres, selesai, dan gagal.
- [ ] Muat ulang di tengah proses: halaman kembali ke idle bersih, tidak ada keadaan hantu.
- [ ] Setiap halaman tool memuat tanpa library tool lain di panel jaringan (lazy load terbukti), dan konten penjelasan terbaca sebelum library selesai dimuat.
- [ ] Seluruh pesan antarmuka (keadaan kosong, memproses, sukses, gagal, pesan batas berkas, label tahap) memakai Bahasa Indonesia yang rapi, profesional, dan baku; tidak ada bahasa kampung atau slang di pesan UI mana pun (aturan Master 2026-11-30). Pemeriksaan dilakukan dengan membaca teks final yang terpasang, bukan draf.
- [ ] CTA terkunci tampil persis "Chat dulu, kirim bahannya, baru checkout." dan menuju listing Convert File Shopee yang benar, di keadaan sukses maupun gagal.
- [ ] Logo tampil dari turunan web kecil (bukan berkas 1024 mentah), tajam di layar retina, pojok kiri atas, tidak menutupi isi.

Ditulis oleh Frontend Engineer, 2026-11-30. Build mengikuti spec Visual Designer + alur Product Manager di dalam pagar audit ini.
