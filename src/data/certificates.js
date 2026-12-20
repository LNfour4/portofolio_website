// Data sertifikat (workshop / lomba) untuk tab "Sertifikat" di section Work.
// Ganti placeholder di bawah dengan sertifikat asli saat sudah ada.
//
// Cara menambah sertifikat asli (5 langkah):
// 1) Siapkan gambar sertifikat (foto/scan jelas, tidak miring/gelap).
// 2) Simpan file gambar ke folder: public/certificates/
//    Contoh nama file: workshop-frontend-2026.jpg
// 3) Tambahkan/update objek di array certificates di bawah ini.
// 4) Isi id, title, image. Field lain boleh "" jika belum ada.
// 5) Jalankan npm run dev lalu cek tab Sertifikat di section Work.
//
// Anjuran gambar: sisi terpanjang ~1600px, format JPG/WebP, ukuran < ~400KB.

export const certificates = [
  {
    id: "sertifikat-1",
    title: "Sertifikat akan ditambahkan",
    issuer: "Penerbit",
    year: "—",
    type: "",
    image: "",
    verifyUrl: "",
    isPlaceholder: true,
  },
  {
    id: "sertifikat-2",
    title: "Sertifikat akan ditambahkan",
    issuer: "Penerbit",
    year: "—",
    type: "",
    image: "",
    verifyUrl: "",
    isPlaceholder: true,
  },
  {
    id: "sertifikat-3",
    title: "Sertifikat akan ditambahkan",
    issuer: "Penerbit",
    year: "—",
    type: "",
    image: "",
    verifyUrl: "",
    isPlaceholder: true,
  },
];
