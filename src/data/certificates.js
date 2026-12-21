/**
 * Data sertifikat untuk section #sertifikat.
 *
 * Satu entri = satu sertifikat ATAU satu kelompok sertifikat
 * (contoh: 1 lomba menghasilkan beberapa sertifikat).
 * Komponen hanya membaca array ini lewat import, jadi nanti sumber data bisa diganti
 * (mis. admin panel/database) tanpa mengubah tampilan.
 *
 * Cara menambah sertifikat tunggal (5 langkah):
 * 1) Ubah berkas sertifikat jadi gambar (JPG/WebP). Jangan pakai PDF langsung.
 *    Cara: buka PDF lalu ekspor/screenshot halaman jadi JPG atau WebP,
 *    lebar sekitar 1600px, ukuran di bawah ~400KB.
 * 2) Simpan gambar ke folder: public/certificates/
 *    Contoh nama: workshop-frontend-2026.jpg
 * 3) Isi salah satu entri di bawah (atau tambah entri baru):
 *    - id: unik, huruf kecil + tanda minus, contoh "workshop-frontend-2026"
 *    - title/issuer/year: opsional, hanya tampil di lightbox (boleh "")
 *    - images: isi 1 objek { src: "/certificates/nama-file.jpg", alt: "Sertifikat ..." }
 * 4) Untuk kelompok (1 lomba, beberapa sertifikat): isi images dengan beberapa objek.
 *    Gambar pertama jadi sampul kartu; semua gambar bisa dilihat di lightbox.
 *    Contoh:
 *    images: [
 *      { src: "/certificates/lomba-a-1.jpg", alt: "Sertifikat juara 2 Lomba A" },
 *      { src: "/certificates/lomba-a-2.jpg", alt: "Sertifikat partisipasi Lomba A" },
 *    ]
 * 5) Jalankan npm run dev lalu cek section Sertifikat.
 *
 * Catatan untuk admin panel/database nanti (Tahap 3, belum dibuat sekarang):
 * - Tabel Certificate: id, title, issuer, year, sortOrder
 * - Tabel CertificateImage: id, certificateId, src, alt, sortOrder (relasi satu-ke-banyak)
 */
export const certificates = [
  { id: "cert-1", title: "", issuer: "", year: "", images: [] },
  { id: "cert-2", title: "", issuer: "", year: "", images: [] },
  { id: "cert-3", title: "", issuer: "", year: "", images: [] },
  { id: "cert-4", title: "", issuer: "", year: "", images: [] },
  { id: "cert-5", title: "", issuer: "", year: "", images: [] },
];
