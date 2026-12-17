"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";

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

function ProjectImage({ project, className = "", sizes }) {
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-[#141413] ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(234,229,220,0.018)_0px,rgba(234,229,220,0.018)_1px,transparent_1px,transparent_8px)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_25%_20%,rgba(214,107,39,0.08),transparent_72%)]"
        aria-hidden="true"
      />
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot proyek ${project.title}`}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
          sizes={sizes}
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-5 sm:p-6">
          <div className="h-px w-16 bg-primary/40" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose, triggerRef }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const requestClose = useCallback(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      onClose();
      return;
    }
    setVisible(false);
    window.setTimeout(() => {
      onClose();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const triggerNode = triggerRef?.current || null;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (triggerNode) {
        triggerNode.focus();
      }
    };
  }, [requestClose, triggerRef]);

  if (!project) return null;

  const hasDescription = Boolean(project.description);
  const hasGoal = Boolean(project.goal);
  const hasRole = Boolean(project.role);
  const hasTech = Array.isArray(project.techStack) && project.techStack.length > 0;
  const hasDemo = Boolean(project.demoUrl);
  const hasRepo = Boolean(project.repoUrl);

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-end justify-center bg-background/78 p-0 transition-opacity duration-300 motion-reduce:transition-none sm:items-center sm:p-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail proyek ${project.title}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        className={`max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-subtle bg-[#141413] shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-start justify-between gap-6 border-b border-subtle px-5 py-5 sm:px-8">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-text-muted uppercase">
              Detail Proyek
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary uppercase sm:text-4xl">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            className="inline-flex shrink-0 items-center border border-subtle px-4 py-2 text-xs tracking-[0.14em] text-text-secondary uppercase transition-colors duration-200 hover:border-primary/60 hover:text-text-primary"
          >
            Tutup
          </button>
        </div>

        <div className="grid gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <ProjectImage
            project={project}
            className="border border-subtle"
            sizes="(min-width: 1024px) 52vw, 100vw"
          />
          <div className="flex flex-col">
            {hasDescription && (
              <p className="text-base leading-7 text-text-secondary">
                {project.description}
              </p>
            )}

            <div className="mt-8 space-y-6 border-t border-subtle pt-6">
              {hasGoal && (
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-text-muted uppercase">
                    Masalah / Tujuan
                  </p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                    {project.goal}
                  </p>
                </div>
              )}
              {hasRole && (
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-text-muted uppercase">
                    Peran &amp; Kontribusi
                  </p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                    {project.role}
                  </p>
                </div>
              )}
              {hasTech && (
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-text-muted uppercase">
                    Tech Stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {project.techStack.map((item) => (
                      <li
                        key={`${project.slug}-${item}`}
                        className="text-xs tracking-[0.12em] text-text-secondary uppercase"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {(hasDemo || hasRepo) && (
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-subtle pt-5">
                {hasDemo && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-text-primary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-primary"
                  >
                    Live Demo
                  </a>
                )}
                {hasRepo && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-text-secondary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-text-primary"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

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
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const carouselRef = useRef(null);
  const slideRefs = useRef([]);
  const triggerRef = useRef(null);

  const scrollToProject = useCallback((index) => {
    const node = slideRefs.current[index];
    const root = carouselRef.current;
    if (!node || !root) return;
    root.scrollTo({ left: node.offsetLeft, behavior: "smooth" });
    setActiveProjectIndex(index);
  }, []);

  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;
    const slides = slideRefs.current.filter(Boolean);
    if (slides.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            if (!Number.isNaN(index)) setActiveProjectIndex(index);
          }
        });
      },
      { root, threshold: 0.6 }
    );

    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  const openProject = (project, index, triggerNode) => {
    triggerRef.current = triggerNode;
    setSelectedProject(project);
    setActiveProjectIndex(index);
  };
  const closeProject = useCallback(() => setSelectedProject(null), []);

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
          <div className="mx-auto flex min-h-[72svh] max-w-6xl flex-col justify-center px-6 py-16 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between gap-6">
              <div>
                <SectionLabel index="05" label="Featured Work" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
                  Proyek Pilihan
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <p className="hidden font-display text-sm tracking-[0.14em] text-text-muted sm:block">
                  <span className="text-primary">
                    {String(activeProjectIndex + 1).padStart(2, "0")}
                  </span>{" "}
                  / {String(projects.length).padStart(2, "0")}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToProject(
                        activeProjectIndex === 0
                          ? projects.length - 1
                          : activeProjectIndex - 1
                      )
                    }
                    aria-label="Proyek sebelumnya"
                    className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <span aria-hidden="true">&#8592;</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToProject(
                        activeProjectIndex === projects.length - 1
                          ? 0
                          : activeProjectIndex + 1
                      )
                    }
                    aria-label="Proyek berikutnya"
                    className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={carouselRef}
              tabIndex={0}
              aria-label="Daftar proyek pilihan"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  scrollToProject(Math.min(activeProjectIndex + 1, projects.length - 1));
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  scrollToProject(Math.max(activeProjectIndex - 1, 0));
                }
              }}
              className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 outline-none [scrollbar-width:none] focus-visible:ring-1 focus-visible:ring-primary/50 [&::-webkit-scrollbar]:hidden"
            >
              {projects.map((project, index) => {
                const isActive = index === activeProjectIndex;
                return (
                  <article
                    key={project.slug}
                    data-index={index}
                    ref={(node) => {
                      slideRefs.current[index] = node;
                    }}
                    className="w-[88%] shrink-0 snap-start sm:w-[74%] lg:w-[72%]"
                  >
                    <button
                      type="button"
                      onClick={(event) => openProject(project, index, event.currentTarget)}
                      aria-label={`Buka detail proyek ${project.title}`}
                      className={`group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                        isActive ? "" : ""
                      }`}
                    >
                      <div className="overflow-hidden border border-subtle/80 transition-colors duration-300 group-hover:border-primary/50 group-focus-visible:border-primary/60">
                        <ProjectImage
                          project={project}
                          sizes="(min-width: 1024px) 58vw, (min-width: 640px) 74vw, 88vw"
                        />
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary uppercase transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-3xl">
                          {project.title}
                        </h3>
                        <span
                          className={`h-px w-10 shrink-0 transition-all duration-300 group-hover:w-14 group-hover:bg-primary ${
                            isActive ? "bg-primary/70" : "bg-subtle"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-6">
              <div className="flex items-center gap-2" aria-label="Posisi carousel">
                {projects.map((project, index) => (
                  <button
                    key={`${project.slug}-indicator`}
                    type="button"
                    onClick={() => scrollToProject(index)}
                    aria-label={`Ke proyek ${index + 1}`}
                    aria-current={index === activeProjectIndex ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                      index === activeProjectIndex
                        ? "w-7 bg-primary"
                        : "w-2.5 bg-subtle hover:bg-text-muted"
                    }`}
                  />
                ))}
              </div>
              <p className="font-display text-sm tracking-[0.14em] text-text-muted sm:hidden">
                <span className="text-primary">
                  {String(activeProjectIndex + 1).padStart(2, "0")}
                </span>{" "}
                / {String(projects.length).padStart(2, "0")}
              </p>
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

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={closeProject}
          triggerRef={triggerRef}
        />
      )}
    </div>
  );
}