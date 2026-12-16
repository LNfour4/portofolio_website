const projects = [
  {
    number: "01",
    title: "Website Sekolah",
    category: "Landing Page",
    description:
      "Halaman profil sekolah dengan informasi utama yang tersusun rapi dan mudah dibaca.",
  },
  {
    number: "02",
    title: "Katalog Produk",
    category: "Web App",
    description:
      "Daftar produk dengan tampilan bersih agar pengunjung cepat menemukan item yang dicari.",
  },
  {
    number: "03",
    title: "Portofolio Pribadi",
    category: "Personal Website",
    description:
      "Website ini, tempat saya merapikan identitas, karya, dan cara menghubungi saya.",
  },
];

const skills = ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS"];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <p className="font-sans text-sm tracking-[0.18em] text-primary uppercase">
          Muhammad Abid Atharmaja
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-6xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-7xl lg:text-8xl">
          Membangun web
          <span className="block text-text-secondary">dengan rapi.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
          Siswa RPL SMK Muhammadiyah 1 Yogyakarta. Saya mengerjakan website yang
          jelas, fungsional, dan nyaman dipakai. Saat ini terbuka untuk PKL dan
          proyek freelance.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="mailto:cikitaathar@gmail.com"
            className="inline-flex items-center bg-primary px-6 py-3 text-sm font-semibold tracking-wide text-background transition-opacity hover:opacity-90"
          >
            Hubungi saya
          </a>
          <p className="text-sm text-text-muted">cikitaathar@gmail.com</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-subtle px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <h2 className="font-display text-3xl font-semibold tracking-tight uppercase sm:text-4xl">
            Keahlian
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-text-secondary">
            {skills.map((skill) => (
              <li key={skill} className="text-base sm:text-lg">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-subtle px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm tracking-[0.18em] text-text-muted uppercase">
              Karya pilihan
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight uppercase sm:text-5xl">
              Proyek
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-6 text-text-muted sm:block">
            Beberapa proyek yang saya kerjakan selama belajar dan membangun.
          </p>
        </div>

        <div className="mt-12">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-4 border-t border-subtle py-8 md:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.1fr)] md:items-start md:gap-8"
            >
              <p className="font-display text-lg text-primary">{project.number}</p>
              <div>
                <p className="text-xs tracking-[0.16em] text-text-muted uppercase">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight uppercase sm:text-4xl">
                  {project.title}
                </h3>
              </div>
              <p className="max-w-xl text-base leading-7 text-text-secondary md:pt-7">
                {project.description}
              </p>
            </article>
          ))}
          <div className="border-t border-subtle" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-t border-subtle pt-16 lg:grid-cols-[220px_1fr]">
          <h2 className="font-display text-3xl font-semibold tracking-tight uppercase sm:text-4xl">
            Kontak
          </h2>
          <div>
            <p className="max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              Punya kebutuhan website atau ingin berdiskusi soal PKL? Kirim pesan,
              saya akan membalas.
            </p>
            <a
              href="mailto:cikitaathar@gmail.com"
              className="mt-6 inline-block font-display text-2xl tracking-tight text-primary underline decoration-subtle underline-offset-8 transition-opacity hover:opacity-80 sm:text-3xl"
            >
              cikitaathar@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}