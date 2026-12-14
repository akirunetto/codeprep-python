# Product Requirements Document (PRD)
## CodePrep UAS — Computational Thinking (Python)

### 1. Ringkasan Produk & Tujuan
**CodePrep UAS (Python Edition)** adalah aplikasi web pembelajaran interaktif berbasis *client-side* untuk persiapan Ujian Akhir Semester (UAS) mata kuliah **Computational Thinking (Python)**. Aplikasi ini mengadaptasi desain, tata letak, dan pengalaman pengguna (*UI/UX*) dari base codebase `web-belajar-bapro` (`codeprep-uas.vercel.app`) agar tutor dan mahasiswa dapat langsung menggunakannya untuk sesi *live tutoring* maupun belajar mandiri.

- **Target Pengguna:**
  1. **Tutor:** Menyampaikan ringkasan materi, analogi konsep, contoh kode interaktif, jebakan error umum, serta pembahasan latihan/soal UAS secara terstruktur saat sesi belajar.
  2. **Mahasiswa (Client):** Mempelajari materi per bab, mencoba eksekusi kode Python langsung di browser, mengerjakan studi kasus *In-Class Exercise* & *Homework*, serta berlatih simulasi CBT UAS 15 soal.
- **Sumber Konten Tunggal:** Seluruh materi, analogi, contoh kode, latihan, dan bank soal bersumber dari file `materials.md`.

---

### 2. Arsitektur & Adaptasi dari Base Code (`web-belajar-bapro`)
1. **Pertahankan Design System & Layout Shell:**
   - Gunakan struktur navigasi utama (Sidebar/Topbar daftar modul, indikator progres belajar berbasis `localStorage`, *dark/light mode*, tipografi, serta komponen kartu/kode) yang sudah ada pada repositori `web-belajar-bapro`.
   - Ganti konten/kurikulum sebelumnya (Bahasa C) menjadi kurikulum **Computational Thinking — Python (Materi 9–14 + UAS Practice & Capstone OOP)**.
2. **Zero-Backend / Static Deployment Ready:**
   - Seluruh data konten disimpan secara lokal (parsed dari `materials.md` atau di-bundle dalam modul data terstruktur) agar siap dijalankan lokal (`npm run dev`) untuk sesi sore ini dan langsung di-deploy ke Vercel tanpa konfigurasi server tambahan.

---

### 3. Fitur Utama & Spesifikasi Fungsional

#### 3.1. Dashboard & UAS Readiness Overview
- **Progress Tracker:** Menampilkan persentase bab yang telah ditandai selesai (`localStorage`), jumlah latihan yang dikerjakan, dan skor terbaik dari Simulasi UAS.
- **UAS Topic Map (Peta Topik Ujian):** Akses cepat ke seluruh cakupan kisi-kisi resmi UAS:
  - Flowchart & Pseudocode
  - Python Basics (`print`, `input`, variabel, operator aritmatika, PEMDAS, *typecasting*)
  - Conditional Selection (`if-elif-else`, operator perbandingan, `and`/`or`, *ternary*)
  - Data Collections (`List`, `Tuple`, `Dictionary`, *indexing*, *slicing*, *methods*)
  - Looping & Iteration (`while` *counter-controlled* vs *sentinel-controlled*, `for`, `range()`)
  - Functions (`def`, parameter/argumen, *default value*, `return`, *local/global scope*, rekursi, `lambda` + `map`)
  - Object-Oriented Programming (`class`, `__init__`, `self`, *object*, *inheritance*, `super()`, *method overriding*)

#### 3.2. Interactive Module Reader (Materi 9 – 14)
Setiap halaman materi wajib memiliki struktur visual yang konsisten dan mudah dipindai saat *screen-sharing*:
1. **Quick Summary Card (Cheat Sheet):** Ringkasan sintaks inti siap salin di bagian paling atas bab.
2. **Penjelasan Konsep & Tabel Perbandingan:** Penyajian terstruktur (misal: tabel perbandingan *List vs Tuple vs Dictionary*, *Counter vs Sentinel Loop*, dan *Procedural vs OOP*).
3. **Analogi Dunia Nyata (Analogy Callout):** Kartu visual khusus yang menampilkan analogi setiap bab (misal: *Penerjemah Bahasa Asing*, *Gerbong Kereta Barang*, *Prasasti Batu Terukir*, *Bengkel Mobil*, *Blueprint Mobil*).
4. **Interactive Python Code Playground (Pyodide):**
   - Setiap blok kode contoh dilengkapi tombol **Run Code**, **Copy**, dan **Reset**.
   - Menggunakan **Pyodide** (Python WebAssembly di browser) dengan *custom handler* untuk fungsi `input()` (menampilkan dialog/prompt input interaktif agar contoh kode yang memakai `input()` berjalan mulus tanpa *freeze*).
   - Menampilkan panel **Console Output** serta *fallback* output statis yang telah terverifikasi jika Pyodide masih memuat.
5. **Exam Pitfalls & Debugging Spotlight (Jebakan Ujian):**
   - Komponen perbandingan interaktif **Kode Salah (Error/Bug)** vs **Kode Benar (Fix)** untuk kesalahan yang sering diujikan di UAS (contoh: `input()` belum di-typecast menjadi `int`/`float`, mengubah elemen `Tuple` memicu `TypeError`, lupa `counter += 1` pada `while`, memanggil fungsi sebelum `def`, menimpa nama fungsi dengan variabel, lupa `self` atau `super().__init__()`).

#### 3.3. Practice Lab & Capstone OOP Simulator (12 Studi Kasus + Project Brief)
- **Daftar Latihan Terkurasi (Materi 9–14):**
  - Menyajikan seluruh **6 In-Class Exercises** dan **6 Homework Assignments** dari materi kuliah dengan filter per bab dan kategori (*In-Class* vs *Homework*).
  - Setiap kartu latihan berisi: **Deskripsi Soal & Requirement**, **Starter Code** yang bisa langsung dijalankan/diedit di *playground*, **Petunjuk Bertahap (Hints)**, dan **Referensi Solusi** (*collapsible/hidden by default*).
- **Highlight Capstone / Project Sandbox (OOP & Final Project):**
  - Bagian khusus untuk simulasi program interaktif penuh seperti **University Student Simulator** (Materi 14 In-Class) dan **Vehicle Management System** (Materi 14 Homework), ditambah slot modular *Custom Final Project Brief* agar tutor dapat menempelkan spesifikasi proyek tambahan bila diperlukan.

#### 3.4. UAS CBT Simulator (15 Soal Resmi `Final_Exam_Practice_EN`)
- **Dua Mode Pengerjaan:**
  1. **Mode Latihan (Guided Practice):** Mahasiswa memilih jawaban (A–E) dan langsung mendapatkan status Benar/Salah beserta **pembahasan langkah demi langkah** (termasuk penelusuran nilai variabel).
  2. **Mode Simulasi Ujian (Exam Mode):** Timer hitung mundur, navigasi nomor soal (1–15), penanda soal ragu-ragu, dan halaman rekap skor akhir beserta rincian review setiap nomor.
- **Filter Topik Soal:** Memungkinkan latihan fokus pada kategori tertentu (Flowchart/Pseudocode, Basics, Conditionals, Collections, Loops, Functions/Lambda, OOP).
- **Bilingual Support pada Pembahasan:** Soal dan opsi ditampilkan sesuai naskah asli ujian (Bahasa Inggris), sedangkan penjelasan konsep tersedia dalam Bahasa Indonesia yang jelas dan ringkas.

---

### 4. Persyaratan Non-Fungsional
- **Responsivitas:** Optimal pada layar desktop/laptop (untuk *screen-share* sesi bimbingan) maupun tablet/mobile.
- **Performa:** Navigasi antar-bab instan tanpa *page reload*; inisialisasi Pyodide dilakukan secara *lazy/background* agar halaman langsung terbuka cepat.
- **Maintainability:** Struktur data materi dan soal dipisahkan rapi dari komponen UI sehingga mudah ditambah soal atau catatan baru kapan saja.