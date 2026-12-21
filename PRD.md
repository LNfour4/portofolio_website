# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Personal Portfolio Website — Muhammad Abid Atharmaja

| Informasi | Detail |
|---|---|
| Project Name | Personal Portfolio Website |
| Product Owner | Muhammad Abid Atharmaja |
| Education | XI RPL — SMK Muhammadiyah 1 Yogyakarta |
| Product Type | Personal Portfolio (+ Admin Dashboard sederhana di Tahap 3) |
| Project Status | Development — Tahap 1 |
| Document Version | 1.4 |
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

Data ditulis langsung di kode (file JavaScript), tanpa database.

| Fitur | Deskripsi | Prioritas |
|---|---|---|
| Homepage | Pengenalan singkat, ringkasan skills, dan tombol kontak. | Critical |
| About | Profil, latar belakang, dan daftar skills. | High |
| Projects | Daftar proyek. | Critical |
| Project Detail | Informasi lengkap setiap proyek. | High |
| Sertifikat | Carousel gambar landscape (rasio 297:210), 5 slot, satu entri bisa berisi beberapa gambar, dibuka di lightbox. | High |
| Contact | Informasi kontak (email dan tautan profil). | Critical |
| Responsive & SEO dasar | Tampilan rapi di semua layar, metadata tiap halaman. | High |
| Deployment | Online di Vercel dengan domain sendiri. | High |

Catatan: **Skills tidak punya halaman sendiri.** Skills ditampilkan sebagai bagian dari Homepage dan About.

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

Dikerjakan hanya setelah Tahap 3 stabil: blog, pengelolaan sertifikat dari admin, pengalaman organisasi, unduh CV (PDF), filter proyek, analytics, notifikasi email, upload gambar dari dashboard, dark/light mode, pengaturan SEO dari dashboard.

---

# 4. PAGE STRUCTURE & NAVIGATION

## 4.1 Public Website

| Halaman | URL | Fungsi |
|---|---|---|
| Home | `/` | Pengenalan utama dan ringkasan skills. |
| About | `/about` | Profil, latar belakang, dan skills. |
| Projects | `/projects` | Seluruh proyek. |
| Project Detail | `/projects/[slug]` | Detail proyek. |
| Contact | `/contact` | Kontak pengunjung. |

Navigasi utama: Home, About, Projects, Contact. Harus sederhana dan konsisten di semua halaman.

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
| Certificates | Satu sertifikat atau satu kelompok sertifikat (Tahap 3). | id, title, issuer, year, sort_order, created_at |
| CertificateImages | Gambar sertifikat; relasi satu-ke-banyak dari Certificates (Tahap 3). | id, certificate_id, src, alt, sort_order |
| ContactMessages | Pesan pengunjung. | id, name, email, subject, message, status, created_at |

## 5.2 Aturan Database

- Menggunakan primary key dan foreign key.
- Relasi many-to-many Projects dan Skills lewat ProjectSkills.
- Relasi satu-ke-banyak Certificates dan CertificateImages; satu entri boleh punya beberapa gambar.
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
2. Jangan berlebihan memakai gradient, glassmorphism, atau efek neon.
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
- Jangan membuat pengalaman kerja, sertifikat, atau testimoni fiktif. Sertifikat yang belum ada ditampilkan sebagai slot kosong netral (tanpa teks palsu).
- Konten yang belum tersedia memakai placeholder yang jelas selama development dan harus diganti sebelum rilis.

---

# 8. USER FLOWS

## 8.1 Recruiter
1. Membuka homepage dan membaca pengenalan.
2. Membuka About dan melihat skills.
3. Membuka Projects, memilih proyek, membaca detail.
4. Menghubungi pemilik lewat Contact.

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
| Tahap 1 | Minggu 2-3 | Home, About, Projects, Project Detail, Contact (data statis), responsif, SEO dasar. |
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
- [ ] Homepage berfungsi dan menampilkan ringkasan skills.
- [ ] Halaman About tersedia (termasuk skills).
- [ ] Halaman Projects dan Project Detail dapat diakses.
- [ ] Halaman Contact menampilkan kontak yang benar.
- [ ] Navigasi berfungsi di semua halaman.
- [ ] Sertifikat menampilkan 5 slot gambar landscape dan lightbox tanpa data fiktif.
- [ ] Responsif di desktop dan mobile.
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
| HTML5 | Markup dasar halaman |
| Next.js (App Router) | Framework utama |
| React | UI library |
| JavaScript | Bahasa pemrograman |
| Tailwind CSS | Styling |
| PostgreSQL | Database (mulai Tahap 2) |
| MySQL | Database relasional |
| Supabase / Neon | Hosting database |
| Prisma ORM | Akses database |
| Git & GitHub | Version control |
| Vercel | Deployment |
| Custom Domain | Alamat website |

## 11.2 Lingkungan Pengembangan

- Windows, VS Code, Node.js 22, npm.
- Terminal: PowerShell atau terminal bawaan VS Code.
- Alat bantu AI dijalankan lewat Morphy dengan model gratis (OpenRouter, OpenCode).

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

## Changelog

| Tanggal | Versi | Perubahan |
|---|---|---|
| 2026-12-21 | 1.3 | Sertifikat: carousel gambar landscape 297:210, 5 slot, struktur data images[] untuk satu/kelompok sertifikat, lightbox, slot kosong netral, dan relasi database satu-ke-banyak untuk admin Tahap 3. |
| 2026-12-21 | 1.4 | Tech Stack: menambah HTML5 dan MySQL pada data stack beserta logo SVG berwarna. |

---

**DOCUMENT END**

PRD Version: 1.4
Project: Personal Portfolio Website
Owner: Muhammad Abid Atharmaja
