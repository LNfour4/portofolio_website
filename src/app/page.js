export default function Home() {
  const projects = [
    { title: "Website Sekolah", desc: "Landing page profil sekolah." },
    { title: "Katalog Produk", desc: "Halaman katalog dengan filter." },
    { title: "Portofolio Pribadi", desc: "Website yang lagi lu bangun ini." },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-sm text-sky-400">Halo, saya</p>
        <h1 className="mt-2 text-5xl font-bold">Muhammad Abid Atharmaja</h1>
        <p className="mt-4 text-lg text-slate-300">
          Siswa RPL SMK Muhammadiyah 1 Yogyakarta yang suka membangun website.
          Sedang mencari PKL dan klien.
        </p>
        <a
          href="mailto:cikitaathar@gmail.com"
          className="mt-8 inline-block rounded-lg bg-sky-500 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-400"
        >
          Hubungi saya
        </a>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="text-2xl font-semibold">Proyek</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.title} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}