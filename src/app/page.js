"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Tech Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const focusAreas = [
  {
    title: "Frontend Development",
    note: "Membangun tampilan web yang rapi dan terstruktur.",
  },
  {
    title: "Responsive UI",
    note: "Menyesuaikan layout agar nyaman di mobile sampai desktop.",
  },
  {
    title: "Web Dasar yang Kuat",
    note: "Menyusun HTML, CSS, dan JavaScript dengan fondasi yang jelas.",
  },
];

const stackGroups = [
  {
    label: "Languages",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    label: "Frameworks",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    label: "Tools",
    items: ["Git", "VS Code"],
  },
];

const projects = [
  {
    number: "01",
    title: "Website Sekolah",
    category: "Landing Page",
    description:
      "Halaman profil sekolah yang menampilkan informasi utama dengan struktur yang jelas. Fokus pada susunan konten, hierarki teks, dan tampilan yang mudah dipahami pengunjung.",
    stack: ["HTML", "CSS"],
    featured: true,
  },
  {
    number: "02",
    title: "Katalog Produk",
    category: "Web App",
    description:
      "Daftar produk dengan tampilan bersih agar pengunjung cepat menemukan item yang dicari.",
    stack: ["JavaScript", "CSS"],
    featured: false,
  },
  {
    number: "03",
    title: "Portofolio Pribadi",
    category: "Personal Website",
    description:
      "Website ini, tempat saya merapikan identitas, karya, dan cara menghubungi saya.",
    stack: ["Next.js", "Tailwind CSS"],
    featured: false,
  },
];

function SectionLabel({ index, label }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-display text-sm tracking-[0.18em] text-primary">
        {index}
      </span>
      <span className="h-px w-10 bg-subtle" aria-hidden="true" />
      <span className="text-xs tracking-[0.2em] text-text-muted uppercase">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-subtle/80 bg-background/92 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="font-display text-xl font-semibold tracking-[0.08em] text-text-primary uppercase"
          >
            Abid<span className="text-primary">.</span>
          </a>

          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm tracking-[0.12em] text-text-secondary uppercase transition-colors hover:text-text-primary md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
            <span className="flex w-4 flex-col gap-1" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>

          <ul className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative py-1 text-[13px] tracking-[0.08em] transition-colors duration-200 ${
                      isActive
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-200 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {menuOpen && (
          <div
            id="mobile-nav"
            className="border-t border-subtle bg-background md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4 sm:px-8">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between border-b border-subtle/60 py-3 text-sm tracking-[0.1em] uppercase transition-colors ${
                        isActive
                          ? "text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 bg-primary"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative scroll-mt-20 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_35%,rgba(214,107,39,0.12),transparent_72%)]" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(234,229,220,0.018)_0px,rgba(234,229,220,0.018)_1px,transparent_1px,transparent_7px)]" />
            <div className="absolute left-0 top-[12%] h-[76%] w-px bg-subtle/70" />
          </div>

          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:px-12 lg:py-28">
            <div className="relative">
              <div
                className="absolute -left-4 top-2 hidden h-24 w-px bg-primary/70 sm:-left-6 sm:block lg:-left-8"
                aria-hidden="true"
              />
              <p className="text-xs tracking-[0.24em] text-text-muted uppercase">
                Portfolio / 2026
              </p>
              <h1 className="mt-6 max-w-4xl font-display text-[3.5rem] leading-[0.88] font-semibold tracking-tight text-text-primary uppercase sm:text-7xl lg:text-[6.5rem]">
                Muhammad Abid
                <span className="block text-text-secondary">Atharmaja</span>
              </h1>
              <p className="mt-8 max-w-xl font-display text-2xl leading-tight tracking-tight text-text-primary sm:text-3xl">
                Membangun web dengan presisi.
              </p>
              <p className="mt-6 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
                Web Developer — Siswa RPL SMK Muhammadiyah 1 Yogyakarta. Saya
                mengerjakan website yang jelas, fungsional, dan nyaman dipakai.
                Terbuka untuk PKL dan proyek freelance.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#work"
                  className="inline-flex items-center bg-primary px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-background transition-opacity duration-200 hover:opacity-90"
                >
                  Lihat Proyek
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 text-sm tracking-[0.06em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
                >
                  <span>Hubungi Saya</span>
                  <span
                    className="h-px w-8 bg-text-muted transition-all duration-200 group-hover:w-12 group-hover:bg-primary"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="relative flex items-end lg:pl-10">
              <div className="w-full border border-subtle bg-surface/55 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-6 border-b border-subtle pb-5">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] text-text-muted uppercase">
                      Fokus saat ini
                    </p>
                    <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary uppercase sm:text-3xl">
                      Web Development
                    </p>
                  </div>
                  <p className="font-display text-sm text-primary">01</p>
                </div>
                <dl className="mt-6 space-y-5">
                  <div className="grid grid-cols-[96px_1fr] gap-4 text-sm sm:grid-cols-[120px_1fr]">
                    <dt className="text-text-muted">Lokasi</dt>
                    <dd className="text-text-secondary">Yogyakarta, Indonesia</dd>
                  </div>
                  <div className="grid grid-cols-[96px_1fr] gap-4 text-sm sm:grid-cols-[120px_1fr]">
                    <dt className="text-text-muted">Pendidikan</dt>
                    <dd className="text-text-secondary">
                      SMK Muhammadiyah 1 Yogyakarta — RPL
                    </dd>
                  </div>
                  <div className="grid grid-cols-[96px_1fr] gap-4 text-sm sm:grid-cols-[120px_1fr]">
                    <dt className="text-text-muted">Ketersediaan</dt>
                    <dd className="text-text-primary">PKL &amp; freelance</dd>
                  </div>
                </dl>
                <div className="mt-8 border-t border-subtle pt-5">
                  <p className="text-[11px] tracking-[0.18em] text-text-muted uppercase">
                    Stack utama
                  </p>
                  <p className="mt-3 leading-7 text-text-secondary">
                    Next.js <span className="text-subtle">/</span> React{" "}
                    <span className="text-subtle">/</span> Tailwind CSS{" "}
                    <span className="text-subtle">/</span> JavaScript
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionLabel index="02" label="About" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Tentang Saya
                </h2>
              </div>
              <div className="max-w-3xl">
                <p className="text-lg leading-8 text-text-secondary sm:text-xl">
                  Saya Muhammad Abid Atharmaja, siswa Rekayasa Perangkat Lunak di
                  SMK Muhammadiyah 1 Yogyakarta yang sedang membangun jalur
                  sebagai web developer.
                </p>
                <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary">
                  Saya suka mengerjakan website dengan tampilan yang rapi,
                  struktur yang jelas, dan fungsi yang benar-benar berguna.
                  Fokus saya sekarang adalah memperkuat fondasi frontend sambil
                  menyiapkan diri untuk PKL dan peluang kerja nyata.
                </p>

                <div className="mt-10 border-t border-subtle pt-8">
                  <p className="text-xs tracking-[0.18em] text-text-muted uppercase">
                    Fokus &amp; keahlian inti
                  </p>
                  <ul className="mt-6 divide-y divide-subtle/70">
                    {focusAreas.map((area) => (
                      <li
                        key={area.title}
                        className="grid gap-2 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6"
                      >
                        <p className="font-display text-xl font-semibold tracking-tight text-text-primary">
                          {area.title}
                        </p>
                        <p className="text-base leading-7 text-text-secondary">
                          {area.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="scroll-mt-20 border-t border-subtle">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionLabel index="03" label="Education" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Pendidikan
                </h2>
              </div>
              <div className="max-w-3xl">
                <article className="grid gap-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-8">
                  <div className="pt-1">
                    <p className="font-display text-lg tracking-[0.04em] text-primary">
                      Saat ini
                    </p>
                  </div>
                  <div className="relative border-l border-subtle pl-7 sm:pl-8">
                    <span
                      className="absolute -left-[5px] top-2 h-2.5 w-2.5 border border-primary bg-background"
                      aria-hidden="true"
                    />
                    <p className="text-xs tracking-[0.16em] text-text-muted uppercase">
                      Sekolah Menengah Kejuruan
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                      SMK Muhammadiyah 1 Yogyakarta
                    </h3>
                    <p className="mt-2 text-base text-text-secondary">
                      Rekayasa Perangkat Lunak (RPL)
                    </p>
                    <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary">
                      Mempelajari dasar pengembangan perangkat lunak, pembuatan
                      website, dan praktik membangun proyek sebagai bekal PKL
                      dan dunia kerja.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionLabel index="04" label="Tech Stack" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Teknologi
                </h2>
                <p className="mt-5 max-w-xs text-sm leading-6 text-text-muted">
                  Tools yang saya pakai untuk belajar dan membangun proyek web.
                </p>
              </div>
              <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
                {stackGroups.map((group) => (
                  <div key={group.label}>
                    <p className="border-b border-subtle pb-4 text-xs tracking-[0.18em] text-text-muted uppercase">
                      {group.label}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-base leading-7 text-text-secondary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 border-t border-subtle">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel index="05" label="Featured Work" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Proyek Pilihan
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-text-muted">
                Beberapa proyek yang saya kerjakan selama belajar dan membangun.
              </p>
            </div>

            <div className="mt-12">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className={`grid gap-6 border-t border-subtle py-10 lg:gap-10 lg:py-12 ${
                    project.featured
                      ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
                      : "lg:grid-cols-[88px_minmax(0,0.8fr)_minmax(0,1.2fr)]"
                  }`}
                >
                  <div className={project.featured ? "order-1 lg:order-2" : ""}>
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-display text-lg tracking-[0.06em] text-primary">
                        {project.number}
                      </p>
                      <p className="text-[11px] tracking-[0.18em] text-text-muted uppercase">
                        {project.category}
                      </p>
                    </div>
                    <h3
                      className={`mt-4 font-display font-semibold tracking-tight text-text-primary uppercase ${
                        project.featured
                          ? "text-4xl sm:text-5xl"
                          : "text-3xl sm:text-4xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-7 text-text-secondary">
                      {project.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="text-xs tracking-[0.12em] text-text-muted uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.featured ? (
                    <div className="order-2 lg:order-1">
                      <div className="relative flex min-h-[260px] flex-col justify-between border border-subtle bg-surface/60 p-6 sm:min-h-[340px] sm:p-8">
                        <div
                          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(234,229,220,0.016)_0px,rgba(234,229,220,0.016)_1px,transparent_1px,transparent_8px)]"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_20%_20%,rgba(214,107,39,0.1),transparent_70%)]"
                          aria-hidden="true"
                        />
                        <div className="relative flex items-center justify-between gap-4">
                          <p className="text-[11px] tracking-[0.2em] text-text-muted uppercase">
                            Preview Proyek
                          </p>
                          <span className="h-px w-16 bg-primary/60" aria-hidden="true" />
                        </div>
                        <div className="relative mt-10">
                          <p className="font-display text-5xl font-semibold tracking-tight text-text-primary/10 uppercase sm:text-7xl">
                            01
                          </p>
                          <p className="mt-4 max-w-xs text-sm leading-6 text-text-muted">
                            Landing page profil sekolah dengan struktur informasi
                            yang jelas dan rapi.
                          </p>
                        </div>
                        <div className="relative mt-10 flex items-end justify-between gap-4 border-t border-subtle/80 pt-4">
                          <p className="font-display text-xl tracking-tight text-text-secondary uppercase">
                            {project.title}
                          </p>
                          <p className="text-xs tracking-[0.14em] text-text-muted uppercase">
                            {project.stack.join(" / ")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="hidden text-sm leading-6 text-text-muted lg:block lg:pt-10">
                      Proyek latihan untuk memperkuat dasar pengembangan web.
                    </p>
                  )}
                </article>
              ))}
              <div className="border-t border-subtle" />
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionLabel index="06" label="Contact" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Kontak
                </h2>
              </div>
              <div>
                <p className="max-w-2xl font-display text-4xl leading-[1.05] font-semibold tracking-tight text-text-primary uppercase sm:text-5xl lg:text-6xl">
                  Mari membangun
                  <span className="block text-text-secondary">sesuatu yang rapi.</span>
                </p>
                <p className="mt-8 max-w-xl text-base leading-7 text-text-secondary">
                  Punya kebutuhan website atau ingin berdiskusi soal PKL? Kirim
                  pesan lewat email, saya akan membalas.
                </p>
                <a
                  href="mailto:cikitaathar@gmail.com"
                  className="mt-8 inline-block font-display text-2xl tracking-tight text-primary underline decoration-subtle underline-offset-8 transition-colors duration-200 hover:text-text-primary sm:text-3xl"
                >
                  cikitaathar@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-subtle">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.06em] text-text-primary uppercase">
              Muhammad Abid Atharmaja
            </p>
            <p className="mt-2 text-sm text-text-muted">
              Web Developer — Yogyakarta
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs tracking-[0.06em] text-text-muted">
              © 2026 Muhammad Abid Atharmaja
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}