# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Personal Portfolio Website — Muhammad Abid Atharmaja

| Informasi | Detail |
|---|---|
| Project Name | Personal Portfolio Website |
| Product Owner | Muhammad Abid Atharmaja |
| Education | XI RPL — SMK Muhammadiyah 1 Yogyakarta |
| Product Type | Personal Portfolio satu halaman (+ Admin Dashboard sederhana di Tahap 3) |
| Project Status | Development — Tahap 1 (UI dan motion) |
| Document Version | 1.3 |
| Framework | Next.js App Router |
| Bahasa Pemrograman | JavaScript (bukan TypeScript) |

---

# 1. PROJECT OVERVIEW

## 1.1 Ringkasan Produk

Personal Portfolio Website adalah website profesional untuk memperkenalkan identitas, kemampuan, dan hasil karya Muhammad Abid Atharmaja di bidang pengembangan perangkat lunak. Website diakses oleh recruiter, calon klien, dan komunitas teknologi.

Pengembangan dilakukan **bertahap**: website publik dengan data statis dirilis lebih dulu, lalu database, lalu Admin Dashboard untuk mengelola konten tanpa mengubah kode.

## 1.2 Tujuan Produk

1. Membangun identitas dan personal branding profesional.
2. Mendapatkan kesempatan PKL dan pekerjaan.
3. Memperkenalkan kemampuan teknis kepada publik.
4. Menampilkan proyek dan hasil pengembangan.
5. Menarik calon klien untuk bekerja sama.
6. Menjadi media belajar pengembangan web full-stack secara bertahap.

## 1.3 Indikator Keberhasilan

- Informasi profil tersampaikan dengan jelas.
- Proyek ditampilkan beserta detailnya.
- Pengunjung dapat menghubungi pemilik.
- Website berjalan baik di berbagai perangkat.
- Performa dan SEO dasar baik.
- Tidak ada bug kritis pada fitur utama.

---

# 2. TARGET USERS

## 2.1 Recruiter dan Perusahaan

Kebutuhan: mengenal latar belakang pemilik, melihat kemampuan teknis, melihat proyek, dan menemukan kontak.
Tujuan: mempertimbangkan pemilik untuk PKL, pekerjaan, atau kolaborasi.

## 2.2 Calon Klien

Kebutuhan: melihat kualitas hasil kerja, memahami jenis pekerjaan yang ditawarkan, dan menghubungi pemilik.
Tujuan: menilai kemampuan pemilik sebelum menggunakan jasanya.

---

# 3. PRODUCT FEATURES

Pengembangan dibagi menjadi tiga tahap. Tahap berikutnya hanya dimulai setelah tahap sebelumnya selesai dan bisa dipamerkan.

## 3.1 Tahap 1 — Website Publik (data statis)

Data ditulis langsung di kode (file JavaScript di `src/data/`), tanpa database. Tahap 1 berbentuk **satu halaman dengan beberapa section**.

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Home (Hero) | Nama, pengenalan singkat, tombol Lihat Proyek dan Hubungi Saya. | Critical |
| About (Tentang Saya) | Pernyataan pribadi dengan prinsip "Kuantitas Memiliki Kualitasnya Tersendiri", disertai kartu foto di bawah judul. | High |
| Education | Timeline rapi satu sumbu: SD Hang Tuah Makassar, momen pindah sekolah kelas 5, SD Negeri Pakisputih, SMP Muhammadiyah 9 Yogyakarta, SMK Muhammadiyah 1 Yogyakarta (saat ini). Tiap entri punya keterangan singkat. | High |
| Tech Stack | Logo dan nama teknologi yang dikelompokkan. Kartu bersifat informasi saja, **tanpa tautan keluar**. | High |
| Work (Proyek Pilihan) | Carousel cincin 3D bergaya pemuat otomatis, dengan modal detail proyek. | Critical |
| Sertifikat | Carousel kartu kaca (glass) berisi gambar sertifikat, dengan lightbox untuk melihat gambar besar. Letaknya di bawah Work. | High |
| Universitas Impian | Panel TSU (Toms State University), tanpa data yang dikarang. | Medium |
| Contact | Informasi kontak (email dan tautan profil). | Critical |
| Sistem Animasi | Judul mengetik, reveal masuk dan keluar saat scroll, scrollspy, indikator progres scroll (lihat 7.5). | High |
| Responsive & SEO dasar | Tampilan rapi di semua layar, metadata. | High |
| Deployment | Online di Vercel dengan domain sendiri. | High |

Catatan: **Skills tidak punya halaman sendiri.** Skills ditampilkan lewat section Tech Stack dan About. Detail proyek ditampilkan lewat modal.

## 3.2 Tahap 2 — Database

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Projects dari database | Daftar dan detail proyek dibaca dari PostgreSQL. | Critical |
| Skills dari database | Skills dibaca dari database. | Medium |
| Form Contact | Pesan pengunjung tersimpan di database, dengan validasi. | Critical |

## 3.3 Tahap 3 — Admin Dashboard

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Admin Authentication | Login dan logout satu administrator. | Critical |
| Admin Dashboard | Ringkasan data. | Medium |
| Project Management | Tambah, ubah, hapus proyek. | Critical |
| Skills Management | Kelola skills. | Medium |
| Message Management | Baca pesan dan ubah statusnya. | High |

## 3.4 Future Development

Dikerjakan hanya setelah Tahap 3 stabil: blog, pengelolaan sertifikat dan pengalaman organisasi lewat dashboard (tampilan sertifikat statis sudah masuk Tahap 1), unduh CV (PDF), filter proyek, analytics, notifikasi email, upload gambar dari dashboard, dark/light mode, pengaturan SEO dari dashboard.

---

# 4. PAGE STRUCTURE & NAVIGATION

## 4.1 Public Website

Tahap 1 memakai satu route `/` dengan section berikut, berurutan dari atas:

| Section | ID | Fungsi |
|---|---|---|
| Home | `home` | Pengenalan utama. |
| About | `about` | Pernyataan pribadi dan foto. |
| Education | `education` | Timeline pendidikan. |
| Tech Stack | `stack` | Teknologi yang dipakai. |
| Work | `work` | Carousel proyek dan modal detail. |
| Sertifikat | `sertifikat` | Carousel sertifikat kartu kaca. |
| Universitas Impian | `impian` | Panel TSU. |
| Contact | `contact` | Kontak pengunjung. |

Navigasi utama: Home, About, Education, Tech Stack, Work, Sertifikat, Contact. Section Universitas Impian tidak masuk navbar. Navigasi harus sederhana, konsisten, dan menandai section aktif saat scroll (scrollspy).

Route terpisah (misalnya `/projects/[slug]`) dapat ditambahkan setelah Tahap 1 bila dibutuhkan untuk SEO.

## 4.2 Admin Dashboard (Tahap 3)

| Halaman | URL | Fungsi |
|---|---|---|
| Login | `/admin/login` | Autentikasi administrator. |
| Dashboard | `/admin` | Ringkasan data. |
| Projects | `/admin/projects` | Daftar dan pengelolaan proyek. |
| Create Project | `/admin/projects/new` | Tambah proyek. |
| Edit Project | `/admin/projects/[id]/edit` | Ubah proyek. |
| Skills | `/admin/skills` | Kelola skills. |
| Messages | `/admin/messages` | Kelola pesan. |

Semua halaman admin wajib dilindungi autentikasi dan otorisasi.

---

# 5. DATABASE REQUIREMENTS (Tahap 2 dan 3)

Database: PostgreSQL dengan Prisma ORM. Hosting: Supabase atau Neon (paket gratis).

## 5.1 Tabel

| Tabel | Fungsi | Kolom Utama |
|---|---|---|
| Admin | Data administrator. | id, email, password_hash, role, created_at |
| Profile | Informasi pemilik. | id, name, headline, bio, location |
| Projects | Data proyek. | id, title, slug, description, thumbnail, repository_url, demo_url, created_at |
| Skills | Data keterampilan. | id, name, category, proficiency |
| ProjectSkills | Relasi proyek dan skills. | project_id, skill_id |
| ContactMessages | Pesan pengunjung. | id, name, email, subject, message, status, created_at |

## 5.2 Aturan Database

- Menggunakan primary key dan foreign key.
- Relasi many-to-many Projects dan Skills lewat ProjectSkills.
- Struktur didefinisikan di Prisma Schema; perubahan struktur wajib lewat migration.
- Validasi data dilakukan sebelum penyimpanan.
- Password tidak boleh disimpan sebagai plaintext.
- Kredensial database disimpan di environment variable (file `.env`) dan **tidak boleh di-commit ke GitHub**.

---

# 6. NON-FUNCTIONAL REQUIREMENTS

## 6.1 Performance

- Waktu muat halaman cepat.
- Menggunakan Next.js Image Optimization.
- Tidak menambah library tanpa alasan teknis.
- Server Components secara default; Client Components hanya bila perlu interaktivitas.
- Query database dioptimalkan.
- Animasi tidak membebani performa.

## 6.2 SEO

- Setiap halaman punya metadata relevan.
- Semantic HTML dan struktur heading benar.
- URL mudah dibaca.
- Gambar punya alt text.
- Menyediakan sitemap.xml, robots.txt, dan Open Graph metadata.

## 6.3 Responsiveness

Berfungsi baik di desktop, laptop, tablet, dan smartphone. Layout, navigasi, tipografi, dan gambar menyesuaikan ukuran layar.

## 6.4 Security

- Autentikasi admin aman, password di-hash dengan standar yang sesuai.
- Validasi input dilakukan di server.
- Halaman admin dilindungi middleware atau otorisasi server.
- Kredensial tidak terekspos.
- Form kontak dilindungi dari spam.
- Semua operasi CRUD memeriksa hak akses.

## 6.5 Maintainability

- Menggunakan **JavaScript** (bukan TypeScript); boleh dipertimbangkan migrasi ke TypeScript setelah Tahap 3.
- Struktur folder konsisten, memisahkan UI, logika bisnis, dan akses database.
- Komponen dipakai ulang secara wajar, tanpa duplikasi kode.
- Menggunakan Git dan GitHub, dengan commit kecil dan pesan yang jelas.

---

# 7. PRODUCT QUALITY PRINCIPLES

## 7.1 Anti-AI-Slop Requirements

Website tidak boleh terlihat seperti template AI tanpa identitas.

1. Hindari layout generik yang terlalu sering dipakai template portfolio AI.
2. Jangan berlebihan memakai gradient, glassmorphism, atau efek neon (pengecualian yang disetujui ada di 7.6).
3. Jangan memenuhi halaman dengan card tanpa alasan fungsional.
4. Hindari rounded corners berlebihan.
5. Animasi tidak boleh hanya dekorasi.
6. Jangan memakai emoji sebagai ikon antarmuka.
7. Hindari elemen visual tanpa fungsi komunikasi.
8. Jangan memakai statistik, testimoni, atau pencapaian palsu.
9. Tidak boleh ada teks placeholder pada hasil akhir.
10. Jangan meniru desain website lain secara langsung.

## 7.2 Design Quality

- Hierarki visual jelas di setiap halaman.
- Tipografi mudah dibaca dan konsisten.
- Spacing terukur dan terstruktur.
- Warna dipakai dengan tujuan.
- Identitas visual konsisten.
- Usability lebih utama daripada dekorasi.

## 7.3 Development Quality

- Jangan membuat komponen lebih kompleks dari kebutuhan.
- Jangan menambah dependency tanpa alasan teknis.
- Jangan mengubah struktur proyek tanpa persetujuan.
- Jangan mengorbankan aksesibilitas demi estetika.
- Pastikan setiap fitur bekerja sesuai requirement.

## 7.4 Content Integrity

- Semua informasi harus berdasarkan data nyata.
- Jangan membuat pengalaman kerja, sertifikat, atau testimoni fiktif.
- Konten yang belum tersedia memakai placeholder yang jelas selama development dan harus diganti sebelum rilis.
- Teks About dan data pendidikan berasal dari pemilik dan tidak boleh diubah atau ditambah oleh AI. Keterangan singkat pendidikan hanya boleh memuat fakta yang bisa dibaca dari data pemilik.
- Sertifikat hanya boleh berisi sertifikat asli milik pemilik. Section Sertifikat disembunyikan jika datanya kosong.
- Section Universitas Impian hanya memuat nama; target tahun, jurusan, dan kutipan tampil hanya jika pemilik mengisinya.
- Data pendidikan dasar ditampilkan publik atas keputusan pemilik.

## 7.5 Motion & Interaction Policy

Tujuan: halaman terasa hidup dan interaktif, bukan polos. Setiap gerakan harus membantu pengunjung memahami atau menikmati konten.

| Area | Efek |
|---|---|
| Judul section | Efek mengetik saat masuk layar, sekali per judul, maksimal sekitar 1,2 detik, tanpa layout shift. Teks lengkap tetap tersedia untuk pembaca layar. |
| Konten saat scroll | Reveal masuk (fade, geser, skala, bertahap) dan fade keluar saat meninggalkan layar ke atas. Terlihat jelas, tidak samar. |
| Education | Item fokus mengikuti scroll dan garis konektor terisi sesuai progres. |
| About | Kartu foto terungkap saat masuk layar dan sedikit miring mengikuti kursor di perangkat yang mendukung hover. |
| Work | Carousel cincin 3D: item aktif di depan, tetangga miring di kiri dan kanan, tombol prev/next berfungsi, drag dan keyboard. |
| Sertifikat | Carousel kartu kaca dengan kartu aktif ditekankan, tilt mengikuti kursor, sorot cahaya mengikuti kursor, parallax gambar, lightbox. |
| Navigasi | Scrollspy pada navbar dan indikator progres scroll tipis di atas layar. |
| Tombol | Umpan balik hover dan tekan yang halus. |

Aturan teknis:

- Animasi memakai `transform` dan `opacity`. Efek `backdrop-filter` bersifat statis dan jumlahnya dibatasi.
- Tanpa library animasi (Framer Motion, GSAP) kecuali disetujui Product Owner. Gunakan CSS, IntersectionObserver, dan `requestAnimationFrame`.
- Wajib menghormati `prefers-reduced-motion`: semua konten tampil penuh tanpa gerakan.
- Konten tetap terbaca jika JavaScript gagal (progressive enhancement).
- Tidak ada animasi berulang tanpa akhir yang hanya dekorasi. Kursor berkedip pada efek mengetik hanya tampil selama dan sesaat setelah mengetik.
- Target 60 fps. Tidak ada animasi pada properti layout. Hentikan pembaruan saat tab tidak terlihat.
- Gunakan skill `ui-animation` sebagai panduan gerakan.

## 7.6 Pengecualian Desain (disetujui Product Owner, 2026-12-19)

1. **Glassmorphism hanya pada section Sertifikat.** Kartu kaca: latar semi-transparan, blur terbatas, border tipis, tanpa glow neon. Di section lain larangan tetap berlaku.
2. Di balik kartu kaca boleh ada latar halus (cahaya papaya orange redup dan tekstur garis tipis) agar efek kaca terlihat. Bukan blob dan bukan neon.
3. Efek mengetik pada judul section diizinkan.
4. Kartu yang tampak serupa diizinkan di carousel Sertifikat selama kartu aktif ditekankan lewat ukuran dan kecerahan.

Larangan lain di 7.1 tetap berlaku, termasuk eyebrow text, overline, dan garis dekoratif di samping teks. Garis fungsional (konektor timeline, border komponen, outline fokus, indikator progres) diperbolehkan.

---

# 8. USER FLOWS

## 8.1 Recruiter
1. Membuka homepage dan membaca pengenalan.
2. Membaca About dan melihat Tech Stack.
3. Melihat Work, memilih proyek, membaca detail di modal.
4. Melihat Sertifikat.
5. Menghubungi pemilik lewat Contact.

## 8.2 Calon Klien
1. Membuka website dan melihat hasil kerja.
2. Membuka detail proyek.
3. Mengirim pesan lewat Contact (Tahap 2) atau menghubungi lewat email/tautan (Tahap 1).

## 8.3 Administrator (Tahap 3)
1. Login di `/admin/login`.
2. Sistem memvalidasi autentikasi.
3. Memilih menu pengelolaan, lalu menambah, mengubah, atau menghapus data.
4. Sistem memvalidasi dan menyimpan perubahan.
5. Konten terbaru tampil di website publik.

---

# 9. DEVELOPMENT ROADMAP

Estimasi realistis untuk pemula, dengan ritme belajar sambil mengerjakan. Jadwal bersifat fleksibel; yang penting setiap tahap selesai dan bisa ditunjukkan.

| Tahap | Waktu (perkiraan) | Hasil |
|---|---|---|
| Setup | Minggu 1 | Next.js (JavaScript), GitHub, PRD, DESIGN, struktur folder. |
| Tahap 1 | Minggu 2-4 | Semua section publik (Home, About, Education, Tech Stack, Work, Sertifikat, Universitas Impian, Contact) dengan data statis, sistem animasi, responsif, SEO dasar. |
| Deploy | Akhir Tahap 1 | Online di Vercel + domain. Sudah bisa dikirim ke tempat PKL. |
| Tahap 2 | Minggu 4-5 | PostgreSQL, Prisma, migration, data dari database, form kontak. |
| Tahap 3 | Minggu 6-8 | Login admin, dashboard, CRUD proyek dan skills, pesan. |
| QA | Setelah Tahap 3 | Testing, debugging, optimasi. |

## Aturan Pengembangan

- Setiap fitur punya requirement yang jelas.
- Implementasi mengikuti PRD dan DESIGN.md.
- Perubahan dicatat lewat Git (commit kecil, sering).
- Commit "checkpoint" sebelum meminta AI mengubah banyak file.
- Fitur diuji sebelum dinyatakan selesai.
- Jangan mengerjakan fitur tambahan sebelum tahap berjalan selesai.
- Perubahan scope butuh persetujuan Product Owner.

---

# 10. DEFINITION OF DONE

## 10.1 Tahap 1 — Website Publik
- [ ] Home berfungsi dengan dua tombol aksi yang benar.
- [ ] About memuat teks pemilik tanpa perubahan kata, dengan kartu foto di bawah judul.
- [ ] Education rapi satu sumbu, semua entri punya keterangan singkat, momen pindah sekolah tampil jelas.
- [ ] Tech Stack tanpa tautan keluar dan tanpa efek yang menyiratkan bisa diklik.
- [ ] Work: tombol prev/next bisa diklik mouse dan disentuh, drag dan keyboard berfungsi, sisi kiri-kanan tidak kosong.
- [ ] Sertifikat: carousel kartu kaca berfungsi, lightbox berfungsi, section tersembunyi jika data kosong.
- [ ] Universitas Impian tampil tanpa data karangan.
- [ ] Judul mengetik, reveal masuk dan keluar, scrollspy, dan indikator progres bekerja.
- [ ] `prefers-reduced-motion` dan mode tanpa JavaScript menampilkan semua konten.
- [ ] Navigasi berfungsi, responsif di 375px sampai 1920px, tanpa overflow horizontal.
- [ ] Metadata SEO dasar tersedia.
- [ ] Tidak ada konten fiktif atau placeholder.
- [ ] Berhasil di-deploy ke Vercel dan domain terhubung.

## 10.2 Tahap 2 — Database
- [ ] PostgreSQL berjalan dan Prisma terintegrasi.
- [ ] Migration berhasil.
- [ ] Projects dan Skills tampil dari database.
- [ ] Form Contact menyimpan pesan, dengan validasi.
- [ ] Environment variable terkonfigurasi di lokal dan Vercel.
- [ ] File `.env` tidak ada di repository.

## 10.3 Tahap 3 — Admin Dashboard
- [ ] Admin dapat login dan logout.
- [ ] Halaman admin terlindungi.
- [ ] Dashboard menampilkan ringkasan data.
- [ ] Admin dapat membuat, mengedit, dan menghapus proyek.
- [ ] Admin dapat mengelola skills.
- [ ] Admin dapat membaca pesan dan mengubah statusnya.
- [ ] Hak akses admin sudah diuji.

## 10.4 Quality Assurance
- [ ] Seluruh fitur utama sudah diuji.
- [ ] Tidak ada error kritis di runtime.
- [ ] Tampilan desktop dan mobile sudah diperiksa.
- [ ] Tidak ada elemen visual dekoratif yang tidak diperlukan.
- [ ] Repository GitHub tersusun rapi.

---

# 11. TECHNOLOGY STACK & CONSTRAINTS

## 11.1 Technology Stack

| Teknologi | Fungsi |
|---|---|
| Next.js (App Router) | Framework utama |
| React | UI library |
| JavaScript | Bahasa pemrograman |
| Tailwind CSS | Styling |
| PostgreSQL | Database (mulai Tahap 2) |
| Supabase / Neon | Hosting database |
| Prisma ORM | Akses database |
| Git & GitHub | Version control |
| Vercel | Deployment |
| Custom Domain | Alamat website |

## 11.2 Lingkungan Pengembangan

- Windows, VS Code, Node.js 22, npm.
- Terminal: PowerShell atau terminal bawaan VS Code.
- Alat bantu AI dijalankan lewat Morphy dengan model gratis (OpenRouter, OpenCode), dan juga ChatGPT.
- Skill AI terpasang: `ui-animation` (panduan gerakan UI). Library animasi (Framer Motion, GSAP) tidak dipakai tanpa persetujuan Product Owner.

## 11.3 Project Constraints

- Developer pemula, jadi arsitektur harus sederhana, aman, dan mudah dipelihara.
- Hanya satu administrator pada versi pertama.
- Bahasa utama website: Bahasa Indonesia.
- Tidak memakai layanan berbayar tanpa persetujuan pemilik.
- Pembayaran tidak termasuk dalam cakupan.
- Fitur tambahan dikerjakan setelah tahap berjalan selesai.

---

# 12. AGENT EXECUTION GUIDELINES

Aturan kerja untuk AI Agent yang membantu proyek ini.

1. PRD adalah sumber utama kebutuhan produk; DESIGN.md adalah sumber utama keputusan desain.
2. Gunakan **JavaScript**, jangan konversi ke TypeScript tanpa persetujuan.
3. Kerjakan **satu tahap dan satu tugas kecil** per permintaan; jangan mengerjakan tahap berikutnya.
4. Jangan mengubah requirement atau struktur proyek tanpa persetujuan Product Owner.
5. Jangan membuat keputusan berdasarkan asumsi; jika info penting kurang, tanyakan dulu.
6. Jangan mengarang informasi pribadi atau konten portofolio.
7. Jangan menambah dependency tanpa alasan dan persetujuan.
8. Jangan membuka, mencetak, atau meng-commit file `.env` dan kredensial.
9. Jelaskan secara singkat apa yang diubah dan mengapa, dengan bahasa yang mudah dipahami pemula.
10. Uji hasil kerja (jalankan `npm run dev` atau `npm run build`) sebelum menyerahkan.
11. Untuk gerakan dan animasi, gunakan skill `ui-animation` dan ikuti 7.5. Jangan menambah library animasi.
12. Pelanggaran terhadap 7.1 hanya boleh dilakukan sesuai pengecualian di 7.6, dan tidak boleh diperluas ke section lain.

---

# RIWAYAT PERUBAHAN

- **1.3 (2026-12-19):** Tahap 1 menjadi satu halaman dengan section. Menambah Education, Tech Stack, Sertifikat, Universitas Impian. Menambah Motion & Interaction Policy (7.5) dan pengecualian desain (7.6). Memperbarui About, Definition of Done, dan aturan agen.
- **1.2:** JavaScript menggantikan TypeScript, scope dipecah menjadi tiga tahap.

---

**DOCUMENT END**

PRD Version: 1.3
Project: Personal Portfolio Website
Owner: Muhammad Abid Atharmaja
