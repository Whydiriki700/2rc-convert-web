# SPEC DESAIN — SITUS CONVERT FILE 2RC DIGITAL CREATIVE

Design lead: Visual Designer. Dasar brand WAJIB: `~/workspace/your_files/2rc-desain-acuan/TASTE-DESAIN-2RC.md` (krem #F6F5F3, slate navy #22384A, oranye #F26B1D, hijau tua #226543, Poppins/Montserrat, logo resmi). Spec ini yang memimpin; FE mengaudit implementasi, PM menyederhanakan alur, eksekusi mengikuti spec persis.

## 1. Konsep tema

**"Meja kerja digital yang terang dan jujur."** Situs tool utilitas yang terasa seperti meja kerja rapi di siang hari: terang, lapang, semua alat terlihat sekali lirik, tanpa dekorasi yang memperlambat. Tiga kata sifat pengunci: **CEPAT** (zona upload adalah pahlawan di setiap halaman, tanpa langkah perantara), **BERSIH** (satu warna aksi, ruang kosong lega, hierarki tegas), **TERPERCAYA** (kejujuran teknis ditampilkan sebagai fitur: file diproses di browser pengunjung, tidak diunggah ke server, tidak disimpan).

Diferensiator dari tool convert besar: mereka gelap/penuh iklan/berlapis; situs ini terang khas 2RC, tanpa iklan pihak ketiga di zona kerja, dan punya jalan keluar manusiawi (layanan manusia via Shopee) yang ditawarkan secara jujur saat tool memang tidak sanggup, bukan pop-up yang memaksa.

Bahasa antarmuka: Bahasa Indonesia penuh, langsung, tanpa basa-basi (mengikuti gaya copy acuan 2RC), dan WAJIB baku profesional mengikuti §14 (aturan bahasa Master); seluruh contoh teks di spec ini tunduk pada §14.

## 2. Palet dan token warna final

| Token | Nilai | Pakai |
|---|---|---|
| --bg | #F6F5F3 | Latar semua halaman (krem acuan) |
| --surface | #FFFFFF | Kartu, zona upload, panel hasil |
| --ink | #22384A | Teks utama, headline, ikon garis |
| --ink-soft | rgba(34,56,74,.68) | Teks sekunder, keterangan |
| --line | rgba(34,56,74,.14) | Garis pemisah, tepi kartu |
| --brand | #F26B1D | SATU-SATUNYA warna aksi: tombol utama, kata kunci headline, keadaan dragover, fokus |
| --brand-ink | #FFFFFF | Teks di atas --brand |
| --green | #226543 | Sukses, kartu keluarga bergantian, lingkaran centang |
| --green-soft | rgba(34,101,67,.10) | Latar zona sukses |
| --navy-band | #22384A | Pita CTA layanan manusia (blok gelap satu-satunya, mengikuti pola pita CTA navy acuan) |
| --danger | #B3261E | HANYA teks/baris gagal, tidak pernah tombol |
| --warn-soft | rgba(242,107,29,.10) | Latar pemberitahuan batas 5 MB |

Aturan keras: tidak ada latar gelap penuh (kecuali pita CTA), tidak ada neon, tidak ada gradasi mencolok (gradasi dilarang di permukaan kerja; satu-satunya pengecualian tidak ada), tidak ada warna di luar tabel ini. Kuning mustard acuan TIDAK dipakai di situs ini (itu aksen ilustrasi carousel, bukan UI).

## 3. Tipografi

- Headline: **Poppins** 700/800, Title Case atau kapital terbatas, rapat (letter-spacing -0.01em), satu kata kunci berwarna --brand per headline.
- Isi dan UI: **Montserrat** 400/500/600, slate navy, line-height 1.55.
- Label kecil/eyebrow: Montserrat 600 kapital, letter-spacing .12em, --ink-soft.
- Skala: H1 halaman tool 32px desktop / 26px mobile; H1 beranda 44/32; H2 section 26/22; isi 16; keterangan 13-14.
- Angka ukuran file dan nama format: Montserrat 600, bukan monospace asing.

## 4. Layout beranda

Dari atas ke bawah, satu kolom tengah maks 1120px, jarak section 56-72px:

1. **Header ramping** (lengket, latar --bg dengan garis bawah --line saat digulir): logo resmi kiri (gambar logo-profil, tinggi 36px, tidak digambar ulang), kanan: tautan "Semua Tool", "Cara Kerja", dan tombol pil oranye "Layanan via Shopee". Header tidak membawa menu berlapis.
2. **Hero**: eyebrow "2RC DIGITAL CREATIVE — TOOL FILE GRATIS", H1 "Convert File Cepat, <span oranye>Gratis</span>, Tanpa Unggah ke Server." Subjudul satu baris: "13 tool PDF dan dokumen. Berkas diproses langsung di peramban Anda, aman, dan tidak disimpan." Di bawahnya strip kepercayaan tiga butir berikon garis: "Diproses di Peramban" / "Gratis sampai 5 MB" / "Tanpa Pendaftaran". Hero TIDAK berisi zona upload generik (setiap tool punya halamannya; hero mengantar ke grid).
3. **Grid tool 13 kartu** dalam 3 keluarga, masing-masing dengan kepala section kecil (eyebrow + garis):
   - "PDF ke Office": PDF ke Word, PDF ke Excel, PDF ke PPT.
   - "Office & Gambar": Word ke PDF, Excel ke PDF, PPT ke PDF, PDF ke JPG, JPG ke PDF.
   - "Kelola PDF": Gabung PDF, Pisah PDF, Kompres PDF, Putar PDF, PDF ke Teks.
4. **Section Cara Kerja** (pola editorial acuan): 3 langkah bernomor dalam lingkaran (bergantian --green dan --ink): Pilih tool → Taruh file → Unduh hasil. Satu baris per langkah.
5. **Pita CTA layanan manusia** (blok --navy-band selebar kontainer, sudut membulat 16px): teks putih "Berkas besar atau hasil konversi tidak rapi? Serahkan kepada tim 2RC untuk dikerjakan secara manual hingga rapi." + tombol pil oranye dengan teks terkunci persis: **"Chat dulu, kirim bahannya, baru checkout."** (lihat §8).
6. **Footer**: logo kecil, tagline resmi "Elevating Brands. Digital First.", kontak WhatsApp 0815-5403-4879, email 2rcdigitalcreative@gmail.com, handle @2rc.digitalcreative, daftar 13 tool sebagai tautan teks (baik untuk SEO), hak cipta.

## 5. Kartu tool

- Kartu --surface, tepi 1px --line, radius 14px, padding 18px; seluruh kartu adalah tautan (target sentuh utuh).
- Isi: ikon garis --ink 28px di kiri atas (gaya line icon acuan, satu keluarga ikon untuk 13 tool), nama tool Poppins 600 17px ("PDF ke Word"), di bawahnya lencana format panah: chip kecil "PDF → DOCX" (Montserrat 600 11px, latar --bg, tepi --line), keterangan satu baris 13px --ink-soft ("Mengubah PDF menjadi dokumen Word yang dapat disunting.").
- Pemetaan format hasil (tertulis di chip): PDF ke Word = DOCX, PDF ke Excel = XLSX, PDF ke PPT = PPTX, Word ke PDF = PDF, Excel ke PDF = PDF, PPT ke PDF = PDF, PDF ke JPG = JPG, JPG ke PDF = PDF, Gabung/Pisah/Kompres/Putar = PDF, PDF ke Teks = TXT.
- Hover (desktop): tepi menjadi --brand + kartu naik 2px, 160ms token gerak; fokus keyboard: cincin --brand 2px. Tidak ada bayangan berat; bayangan hover maks 0 6px 18px rgba(34,56,74,.08).
- Grid: 3 kolom desktop, 2 kolom tablet/mobile (lihat §10).

## 6. Layout halaman tool

Satu halaman per tool, struktur identik untuk ke-13 tool (konsistensi = kecepatan belajar pengguna):

1. **Breadcrumb teks**: Beranda / {nama tool} (13px, --ink-soft).
2. **H1** nama tool + satu baris janji spesifik tool ("Hasilnya berupa dokumen Word yang dapat disunting, bukan gambar."). Tanpa hero besar; zona kerja langsung terlihat tanpa gulir di 390x844 maupun desktop umum.
3. **Zona kerja** (kartu --surface radius 16px, padding 20px) berisi bergantian keadaan §7: zona upload → status proses → hasil. Zona ini satu-satunya permukaan putih besar di halaman.
4. **Baris kepercayaan** di bawah zona kerja, tiga butir kecil seperti hero (diproses di browser / batas 5 MB / file tidak disimpan) + satu baris catatan kejujuran per tool bila relevan (mis. PDF hasil scan gambar tidak bisa jadi teks rapi; arahkan ke §8).
5. **Pita CTA layanan manusia** (sama seperti beranda §4.5) di bawah baris kepercayaan.
6. **Tool terkait**: satu baris "Tool lain" berisi 4 kartu kecil dari keluarga yang sama/berdekatan + tautan "Lihat semua 13 tool".

### 6.1 Zona upload
- Kotak garis putus 2px --line-kuat (rgba(34,56,74,.35)), radius 14px, latar --bg, tinggi min 190px, isi tengah: ikon garis unggah --ink 36px, teks utama Poppins 600 18px "Tarik berkas ke sini", teks sekunder "atau", tombol pil --brand "Pilih Berkas", keterangan format + batas: "PDF · maksimum 5 MB untuk hasil gratis".
- Menerima drag-drop, klik tombol (input file), dan tempel (paste) bila peramban mendukung; ketiganya jalan masuk yang sama.
- Untuk Gabung PDF dan JPG ke PDF: zona menerima banyak file; daftar file terpilih tampil sebagai baris-baris yang bisa diurutkan seret dan dihapus per baris (ikon ×), tombol proses aktif setelah ≥2 file (Gabung) / ≥1 (JPG ke PDF).
- Untuk Pisah PDF: sesudah file dipilih tampil masukan rentang halaman ("Contoh: 1-3, 5") di dalam zona, sebelum tombol proses.

### 6.2 Status proses
- Sesudah berkas sah: zona berganti ke status: nama berkas + ukuran (chip), bilah progres --brand di atas rel --line (tinggi 6px, radius penuh), label tahap berbahasa awam berganti mengikuti tahap nyata ("Membaca berkas…", "Mengubah halaman…", "Menyiapkan unduhan…"), persen hanya bila benar-benar terukur dari langkah proses; bila tidak terukur tampilkan bilah tak tentu yang bergerak halus (bukan persen karangan).
- Tombol "Batalkan" teks --ink-soft selalu tersedia selama proses.
- Proses client-side bisa cepat; status tidak boleh berkedip lewat: tahap tampil min 300ms sebelum berganti ke hasil supaya transisinya terbaca.

### 6.3 Hasil
- Zona berganti ke sukses: lingkaran centang --green (pola acuan) 44px, teks "Berhasil diubah", nama berkas hasil + ukuran hasil, tombol utama pil --brand "Unduh Hasil" (min 48px), tombol sekunder teks "Ubah Berkas Lain" (mengembalikan zona ke keadaan kosong).
- Hasil TIDAK kedaluwarsa oleh timer yang terlihat; tidak ada hitung mundur, tidak ada pop-up unduh palsu. Unduhan dimulai oleh ketukan pengguna (kejujuran + kebijakan peramban).
- Di bawah tombol, satu baris kecil: "Hasil kurang rapi? Hal ini umum terjadi pada PDF hasil pindaian atau tabel yang rumit." + tautan ke pita CTA di bawahnya (bukan tombol kedua yang menyaingi Unduh).

## 7. Keadaan (semua di dalam zona kerja yang sama)

1. **Kosong**: §6.1 persis; tidak ada skeleton, tidak ada konten contoh palsu.
2. **Dragover**: tepi zona menjadi --brand padat 2px + latar --warn-soft + teks utama berganti "Lepaskan file di sini"; kembali halus 160ms saat drag keluar.
3. **File terpilih (belum proses)**: chip file (ikon format, nama terpotong ellipsis tengah, ukuran), tombol utama "Convert Sekarang" (label memakai nama tool: "Ubah ke Word"), tombol teks "Ganti file". Untuk tool satu file, memilih file baru mengganti yang lama.
4. **Loading/proses**: §6.2. Kursor dan zona tidak dikunci total; hanya tombol proses yang nonaktif.
5. **Sukses**: §6.3.
6. **Gagal format salah**: pesan di dalam zona, ikon peringatan --danger, bahasa awam ("Berkas ini bukan PDF. Silakan pilih berkas dengan ekstensi .pdf."), tombol "Pilih Berkas Lain". Tanpa kode error mentah.
7. **Gagal proses**: "Maaf, berkas ini tidak dapat diubah. Kemungkinan berkas rusak atau dilindungi kata sandi." + dua jalan: "Coba Lagi" dan tautan "Serahkan kepada tim 2RC" yang menggulir ke pita CTA.
8. **Di atas batas 5 MB**: BUKAN keadaan gagal. Zona menampilkan pemberitahuan --warn-soft: "Ukuran berkas {x} MB, melebihi batas gratis 5 MB." + penjelasan satu baris bahwa batas ini agar tool tetap cepat di peramban Anda + tombol utama mengarah ke layanan: teks tombol terkunci §8, menggulir/mengarah ke pita CTA (atau tautan Shopee yang sama dengan pita). Berkas tidak diproses paksa, tidak ada tawaran "bayar untuk membuka" di dalam zona.

## 8. CTA layanan manusia (terkunci)

- Teks CTA persis, tidak diubah satu huruf pun: **"Chat dulu, kirim bahannya, baru checkout."**
- Muncul di: pita --navy-band (beranda + setiap halaman tool), keadaan di atas batas (§7.8), dan tautan teks pada keadaan gagal proses (§7.7, bentuk tautan bukan tombol).
- Di pita, teks itu adalah LABEL TOMBOL pil --brand; kalimat pendukung pita boleh berbeda konteks (beranda vs halaman tool) tapi label tombol tidak.
- CTA tidak pernah muncul sebagai pop-up, interstitial, atau penghalang unduh hasil gratis. Funnel berjalan lewat kejujuran batas dan kualitas, bukan jebakan.

## 9. Gerak dan transisi

- Token tunggal: ease-out cubic-bezier(0.22,1,0.36,1), durasi 120-320ms, tanpa overshoot, untuk SEMUA gerak (hover kartu 160ms, dragover 160ms, pertukaran keadaan zona 200ms fade+geser 4px, bilah progres mengikuti nilai nyata, header lengket tanpa animasi).
- Pertukaran keadaan zona (kosong→proses→hasil) memakai pudar silang 200ms, bukan lompatan; konten tidak berubah ukuran secara menyentak (zona menjaga tinggi min yang sama untuk kosong dan proses).
- Dilarang: animasi berulang yang tidak berhenti (selain bilah tak tentu saat proses), parallax, animasi masuk per kartu saat gulir, putaran logo.
- prefers-reduced-motion: semua transisi menjadi seketika; bilah tak tentu menjadi bilah statis berlabel tahap; tidak ada gerak otomatis sama sekali.

## 10. Aturan mobile

- Lebar kontainer 100% dengan padding sisi 16px; zona kerja terlihat tanpa gulir pada 390x844 (H1 + janji dipadatkan di mobile: H1 26px, janji satu baris terpotong wajar).
- Grid kartu: 2 kolom (kartu menyusut: ikon 24px, nama 15px, keterangan boleh hilang di <380px, chip format tetap).
- Semua target sentuh min 44px; tombol utama min 48px dan selebar zona di mobile.
- Zona upload min 170px; drag-drop bukan satu-satunya jalan (tombol Pilih File selalu utama di mobile).
- Pita CTA: teks dan tombol bertumpuk vertikal, tombol selebar penuh.
- Tidak ada elemen fixed melayang yang menutupi zona kerja (tidak ada tombol WhatsApp melayang di halaman tool; kontak hidup di footer dan pita).
- Tipografi tidak di bawah 13px; masukan rentang halaman Pisah PDF font-size ≥16px (anti zoom iOS).

## 11. Do / Don't

DO:
- Satu warna aksi (--brand) untuk semua tindakan utama; --green hanya untuk sukses dan aksen keluarga.
- Tampilkan batas 5 MB sejak zona kosong (kejujuran di depan), bukan kejutan sesudah proses.
- Pakai logo resmi sebagai gambar; pakai ikon satu keluarga garis.
- Jaga halaman tool seragam ke-13 tool; beda hanya di nama, janji satu baris, dan masukan khusus (rentang Pisah, multi-file Gabung/JPG ke PDF).
- Tulis pesan gagal berbahasa awam + jalan keluar nyata.

DON'T:
- Latar gelap penuh, neon, gradasi mencolok, warna di luar token §2.
- Pop-up, interstitial, hitung mundur unduh, tombol unduh palsu/ganda, iklan di dalam zona kerja.
- Skeleton/placeholder berisi data contoh yang menyerupai hasil asli.
- Mengarang persen progres, klaim "tanpa batas", atau janji hasil sempurna untuk PDF scan.
- Mengganti teks CTA §8, memakai nomor kontak lama 0857-1924-8010, atau menggambar ulang logo.
- Menambah tool/langkah di luar 13 tool dan alur spec ini tanpa amendemen design lead.

## 12. Amendemen design lead — hasil sparring model kedua (Gemini, bahan mentah; keputusan craft tetap di design lead)

DITERIMA dan mengikat:
1. Copy kepercayaan dilapis bahasa awam: baris kepercayaan (beranda §4.2 dan halaman tool §6.4) memimpin dengan kalimat awam "Berkas tidak pernah keluar dari perangkat Anda." diikuti mekanisme "(diproses langsung di peramban, tanpa unggah ke server)" + ikon gembok garis. Istilah teknis tidak berdiri sendiri.
2. Keadaan di atas batas (§7.8) mendapat jalan tengah sebelum CTA: bila berkas adalah PDF dan tool saat ini bukan Kompres PDF, tampilkan pilihan "Kompres Dulu" yang mengarah ke tool Kompres PDF. Tetap inline di zona, BUKAN modal.
3. Tombol unduh hasil (§6.3) memuat format + ukuran hasil pada labelnya: "Unduh Hasil · DOCX · 1,2 MB". Sesudah unduh dimulai, muncul catatan inline di bawah tombol: "Tersimpan di folder Unduhan perangkat Anda." (bukan toast melayang).
4. Keadaan gagal dipecah: (a) terproteksi kata sandi = pesan sendiri ("Berkas ini terkunci kata sandi dan tidak dapat dibuka oleh tool ini.") + arah ke pita CTA; tool TIDAK menyediakan masukan kata sandi (di luar lingkup 13 tool). (b) rusak/gagal lain mempertahankan §7.7 dengan tambahan saran konkret ("coba buka berkas di perangkat lain, lalu simpan ulang").
5. Klarifikasi §6.2: lantai tampil tahap 300ms hanya berlaku bila tahap itu benar-benar terjadi; bila proses selesai lebih cepat, langsung ke hasil tanpa penahanan buatan.
6. Performa font tanpa mengganti font brand: muat hanya Poppins 600/700/800 + Montserrat 400/500/600, font-display: swap, preload font headline.
7. Mobile: tombol "Pilih File" di zona upload menjadi elemen utama visual dengan tinggi min 52px (§10); keterangan kartu tool hilang di <430px dan nama kartu boleh 2 baris dengan tinggi kartu diseragamkan dalam satu baris grid.

DITOLAK dengan alasan:
- Mengganti font ke Inter/Plus Jakarta Sans: melanggar acuan brand wajib (Poppins/Montserrat terkunci).
- Search bar tool di beranda: 13 tool tidak membutuhkan pencarian; menambah langkah, bukan mengurangi. Hero tetap ramping dan grid langsung mengikuti.
- Modal untuk file di atas batas dan CTA hanya di footer: funnel layanan manusia adalah brief produk; bentuknya tetap pita jujur di bawah zona kerja + inline, tidak pernah modal/pop-up.
- Zona kerja sudah --surface putih murni di atas krem (sesuai §2/§6); krem tetap latar halaman sesuai acuan.

## 13. Addendum 2 — lintasan sparring Gemini kedua (jawaban varian model yang sama, ditinjau terpisah)

DITERIMA:
- Micro-copy kepastian hapus data di bawah tombol unduh (§6.3), berdampingan dengan catatan hasil: "Berkas Anda tidak tersimpan di mana pun. Setelah tab ini ditutup, berkas terhapus dari perangkat ini." (klaim ini benar untuk pemrosesan client-side murni; eksekusi wajib memastikan tidak ada unggahan/penyimpanan tersembunyi yang membatalkannya.)

SUDAH TERTUTUP oleh spec/amendemen §12 (tidak berubah): bahasa awam kepercayaan, progres tanpa penahanan buatan, diagnosis gagal spesifik, urut-seret multi-file (§6.1), tombol unduh di dalam zona sukses berlingkaran centang hijau (bukan tombol melayang ala iklan).

DITOLAK:
- Menaikkan batas gratis ke 15-20 MB: batas 5 MB adalah brief produk Master (desain funnel), bukan keputusan design lead; tidak diubah oleh spec ini. Observasinya (file scan Indonesia sering 6-15 MB) diteruskan ke tab utama sebagai bahan pertimbangan produk Master, bukan amendemen.
- Tombol unduh diganti hijau/navy: melanggar aturan satu warna aksi §11; konteks zona sukses hijau + label format/ukuran sudah membedakannya dari tombol jebakan iklan.
- Menampilkan rating/total order Shopee di pita: hanya boleh bila datanya nyata dari toko; keputusan isi pita di luar spec desain, diteruskan ke tab utama sebagai opsi bersyarat data asli.

## 14. Aturan bahasa (perintah Master, mengikat semua permukaan situs)

Seluruh teks yang tampil di situs (judul, tombol, label, teks bantu, pesan keadaan, footer, meta/SEO yang terlihat pengguna) memakai Bahasa Indonesia yang rapi, profesional, dan baku.

1. Sapaan pengguna selalu "Anda". Dilarang "kamu", "Anda sekalian" yang kaku, dan sapaan slang apa pun.
2. Istilah baku yang wajib dipakai: berkas (bukan "file" di teks berjalan), unggah, unduh, peramban, pindaian, konversi/mengonversi, maksimum, silakan, tidak dapat (diutamakan atas "tidak bisa" pada pesan resmi).
3. Dilarang: bahasa kampung, slang, gaya bahasa pasaran/marketplace (mis. "kak", "gan", "yuk gas", "auto-", "sat set"), partikel percakapan (ya, dong, kok, sih, nih) di akhir kalimat, singkatan informal (maks, info, lgsg), dan campuran Inggris yang punya padanan baku (upload→unggah, download→unduh, scan→pindaian, convert→konversi pada teks berjalan).
4. Pengecualian yang tetap: nama produk "Convert File", nama 13 tool sesuai brief (mis. "PDF ke Word"), nama format (PDF, DOCX, XLSX, PPTX, JPG, TXT), dan teks CTA terkunci §8 persis apa adanya.
5. Kalimat pendek, satu pesan per kalimat, tanda baca baku. Pesan gagal tetap sopan dan diawali "Maaf," bila menyangkut kegagalan dari sisi tool.
6. Seluruh contoh teks di spec ini sudah diselaraskan dengan aturan ini; teks final apa pun yang ditulis pelaksana/PM/FE wajib lulus cek aturan ini, dan QC design lead memeriksa bahasa sebagai salah satu gerbang lolos.
