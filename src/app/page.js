"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { techStack } from "@/data/techStack";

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



function ProjectPreview({ project, sizes, className = "" }) {
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-background ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(234,229,220,0.02)_0px,rgba(234,229,220,0.02)_1px,transparent_1px,transparent_8px)]"
        aria-hidden="true"
      />
      {project.image ? (
        <Image
          src={project.image}
          alt={`Preview proyek ${project.title}`}
          fill
          className="object-cover"
          sizes={sizes}
        />
      ) : null}
    </div>
  );
}

function ProjectFolder({ project }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px] pt-8 sm:pt-10">
      <div className="relative mx-[8%]">
        <div className="origin-bottom transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
          <div className="border border-subtle/70 border-b-0 bg-surface">
            <ProjectPreview
              project={project}
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 42vw, 78vw"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-7 sm:-mt-8">
        <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
        <div className="relative border border-subtle/80 bg-surface px-5 pb-5 pt-5 transition-colors duration-200 group-hover:border-primary/35 group-focus-visible:border-primary/45">
          <h3 className="font-display text-2xl font-semibold text-text-primary uppercase transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-[1.75rem]">
            {project.title}
          </h3>
        </div>
      </div>
    </div>
  );
}

function ProjectEmptyState() {
  return (
    <div className="mt-8">
      <div className="mx-auto w-full max-w-[420px] pt-8 sm:pt-10">
        <div className="relative mx-[8%]">
          <div className="border border-subtle/70 border-b-0 bg-surface">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
              <div
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(234,229,220,0.02)_0px,rgba(234,229,220,0.02)_1px,transparent_1px,transparent_8px)]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-7 sm:-mt-8">
          <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
          <div className="border border-subtle/80 bg-surface px-5 pb-5 pt-5">
            <h3 className="font-display text-2xl font-semibold text-text-primary uppercase">
              Proyek sedang disiapkan
            </h3>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Detail proyek nyata akan ditambahkan ketika siap ditampilkan.
            </p>
          </div>
        </div>
      </div>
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
        className={`max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-subtle bg-surface shadow-[0_16px_48px_rgba(0,0,0,0.38)] transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-start justify-between gap-6 border-b border-subtle px-5 py-5 sm:px-8">
          <h3 className="font-display text-3xl font-semibold tracking-tight text-text-primary uppercase sm:text-4xl">
            {project.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            className="inline-flex shrink-0 items-center border border-subtle px-4 py-2 text-[13px] tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary"
          >
            Tutup
          </button>
        </div>

        <div className="grid gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <ProjectPreview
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
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">
                    Masalah / Tujuan
                  </p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                    {project.goal}
                  </p>
                </div>
              )}
              {hasRole && (
                <div>
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">
                    Peran &amp; Kontribusi
                  </p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                    {project.role}
                  </p>
                </div>
              )}
              {hasTech && (
                <div>
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">
                    Tech Stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {project.techStack.map((item) => (
                      <li
                        key={`${project.slug}-${item}`}
                        className="text-[13px] tracking-[0.02em] text-text-secondary"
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

const projectTicks = Array.from({ length: 24 }, (_, index) => index);

function ProjectRotaryCarousel({ onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [rotation, setRotation] = useState(0);
  const pointerStartRef = useRef(null);

  const move = useCallback((step) => {
    setDirection(step);
    setActiveIndex((current) => (current + step + projects.length) % projects.length);
    setRotation((current) => current + step * 36);
  }, []);

  const goTo = useCallback(
    (index) => {
      if (index === activeIndex) return;
      const step = index > activeIndex ? 1 : -1;
      setDirection(step);
      setActiveIndex(index);
      setRotation((current) => current + step * 36);
    },
    [activeIndex]
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerUp = (event) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    move(deltaX < 0 ? 1 : -1);
  };

  const handlePointerCancel = () => {
    pointerStartRef.current = null;
  };

  const active = projects[activeIndex];

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Rotasi proyek pilihan"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="mt-10 outline-none [touch-action:pan-y] focus-visible:ring-1 focus-visible:ring-primary/50"
    >
      <div className="relative mx-auto aspect-square w-full max-w-[420px] [perspective:900px] sm:max-w-[480px] lg:max-w-[540px]">
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 h-full w-full text-text-muted"
          aria-hidden="true"
        >
          <g
            className="rotary-ring"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <circle
              cx="200"
              cy="200"
              r="184"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="1 9"
            />
            <circle
              cx="200"
              cy="200"
              r="176"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="6"
              strokeDasharray="42 18"
            />
          </g>
          <g
            className="rotary-ring rotary-ring-inner"
            style={{ transform: `rotate(${-rotation * 1.5}deg)` }}
          >
            <circle
              cx="200"
              cy="200"
              r="150"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <circle
              cx="200"
              cy="200"
              r="138"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeDasharray="8 22"
            />
          </g>
          <g
            className="rotary-ring rotary-ring-offset text-primary"
            style={{ transform: `rotate(${rotation * 0.6}deg)` }}
          >
            {projectTicks.map((tick) => (
              <line
                key={tick}
                x1="200"
                y1="52"
                x2="200"
                y2={tick % 3 === 0 ? "70" : "62"}
                stroke="currentColor"
                strokeOpacity={tick % 3 === 0 ? "0.7" : "0.32"}
                strokeWidth={tick % 3 === 0 ? "2" : "1"}
                transform={`rotate(${tick * 15} 200 200)`}
              />
            ))}
          </g>
          <circle
            cx="200"
            cy="200"
            r="116"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const offset = isActive ? 0 : direction * 26;
            return (
              <article
                key={project.slug}
                aria-hidden={!isActive}
                className={`project-carousel-panel absolute inset-x-2 top-1/2 mx-auto max-w-[320px] sm:inset-x-8 sm:max-w-[380px] ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                style={{
                  transform: `translateY(-50%) translateX(${offset}px) translateZ(${
                    isActive ? 0 : -28
                  }px) rotate(${isActive ? 0 : direction * 3}deg) scale(${isActive ? 1 : 0.96})`,
                }}
              >
                <button
                  type="button"
                  onClick={(event) => onOpen(project, event.currentTarget)}
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`Buka detail proyek ${project.title}`}
                  className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <ProjectFolder project={project} />
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {active.title}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Proyek sebelumnya"
            className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span aria-hidden="true">&#8592;</span>
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Proyek berikutnya"
            className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>

        <p className="font-display text-sm tracking-[0.02em] tabular-nums text-text-muted">
          <span className="text-primary">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>{" "}
          / {String(projects.length).padStart(2, "0")}
        </p>

        <div className="flex items-center gap-2" aria-label="Posisi carousel proyek">
          {projects.map((project, index) => (
            <button
              key={`${project.slug}-indicator`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ke proyek ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-2.5 w-2.5 transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                index === activeIndex
                  ? "scale-125 bg-primary"
                  : "bg-subtle hover:bg-text-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const hasProjects = projects.length > 0;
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
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <nav className="mx-auto max-w-5xl border border-subtle/80 bg-background/88 shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-sm">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <a
              href="#home"
              className="font-display text-lg font-semibold tracking-[0.02em] text-text-primary sm:text-xl"
            >
              Abid<span className="text-primary">.</span>
            </a>

            <button
              type="button"
              className="inline-flex items-center gap-3 text-[13px] tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span>{menuOpen ? "Tutup" : "Menu"}</span>
              <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
                <span className={`h-px w-full bg-current transition-transform duration-200 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
                <span className={`h-px w-full bg-current transition-transform duration-200 ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
              </span>
            </button>

            <ul className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`group relative py-1 text-[13px] tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                        isActive
                          ? "text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-primary transition-transform duration-200 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {menuOpen && (
            <div
              id="mobile-nav"
              className="border-t border-subtle/80 bg-background/96 md:hidden"
            >
              <ul className="flex flex-col px-4 py-3 sm:px-6">
                {navItems.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeSection === id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between border-b border-subtle/50 py-3 text-[13px] tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                          isActive
                            ? "text-text-primary"
                            : "text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`h-px w-5 origin-right bg-primary transition-transform duration-200 ${
                            isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>
      </header>

      <main>
        <section id="home" className="relative flex min-h-svh scroll-mt-24 items-end overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,16,16,0.28)_0%,rgba(16,16,16,0)_36%,rgba(16,16,16,0.4)_100%)]"
            aria-hidden="true"
          />

          <div className="hero-reveal relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-10 pt-32 sm:px-8 sm:pb-12 sm:pt-36 lg:px-12 lg:pb-14 lg:pt-40">
            <div className="flex items-start justify-end gap-6">
              <p className="hidden text-[12px] tracking-[0.02em] text-text-muted sm:block">
                Yogyakarta, Indonesia
              </p>
            </div>

            <div className="mt-10 max-w-5xl sm:mt-14 lg:mt-16">
              <h1 className="font-display text-[3.5rem] leading-[0.9] font-semibold tracking-[-0.02em] text-text-primary uppercase sm:text-7xl md:text-8xl lg:text-[7.5rem]">
                Muhammad Abid
                <span className="mt-1 block text-text-secondary sm:mt-2">
                  Atharmaja
                </span>
              </h1>
              <p className="mt-8 max-w-2xl font-display text-2xl leading-tight tracking-tight text-text-primary sm:mt-10 sm:text-3xl">
                Membangun web dengan presisi
              </p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
                Web Developer — siswa RPL SMK Muhammadiyah 1 Yogyakarta. Saya
                mengerjakan website yang jelas, fungsional, dan nyaman dipakai.
                Terbuka untuk PKL dan proyek freelance.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a
                  href="#work"
                  className="inline-flex items-center bg-primary px-7 py-3.5 text-sm font-semibold tracking-[0.02em] text-background transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Lihat Proyek
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center text-sm tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>

            <div className="mt-14 flex items-end justify-between gap-6 border-t border-subtle/60 pt-6 sm:mt-16 lg:mt-20">
              <a
                href="#work"
                className="inline-flex items-center text-[13px] tracking-[0.02em] text-text-muted transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                Lihat karya terpilih
              </a>
              <p className="text-[12px] tracking-[0.02em] text-text-muted sm:hidden">
                Yogyakarta, Indonesia
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-text-primary uppercase sm:text-5xl">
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
                  <h3 className="font-display text-2xl font-semibold text-text-primary">
                    Fokus &amp; keahlian inti
                  </h3>
                  <ul className="mt-5 divide-y divide-subtle/70">
                    {focusAreas.map((area) => (
                      <li
                        key={area.title}
                        className="grid gap-2 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6"
                      >
                        <p className="font-display text-2xl font-semibold text-text-primary">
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
            <h2 className="font-display text-3xl font-semibold text-text-primary uppercase sm:text-4xl">
              Pendidikan
            </h2>
            <article className="mt-10 grid max-w-3xl gap-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-8">
              <div className="pt-1">
                <p className="font-display text-lg text-primary">Saat ini</p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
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
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-semibold text-text-primary uppercase sm:text-4xl">
                  Teknologi
                </h2>
                <p className="mt-5 max-w-xs text-sm leading-6 text-text-muted">
                  Teknologi yang saya pakai untuk belajar dan membangun proyek web.
                </p>
              </div>

              <div className="space-y-10">
                {techStack.map((group, groupIndex) => (
                  <div key={group.category}>
                    <h3 className="font-display text-2xl font-semibold text-text-primary">
                      {group.category}
                    </h3>
                    <ul
                      className={`mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4 ${
                        groupIndex === 1
                          ? "xl:grid-cols-3"
                          : "xl:grid-cols-4"
                      }`}
                    >
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`Dokumentasi ${item.name}`}
                            className="group flex min-h-[132px] flex-col items-center justify-center rounded-sm border border-subtle/80 bg-surface px-4 py-6 text-center outline-none transition-colors duration-200 hover:border-primary/40 focus-visible:border-primary/60 focus-visible:ring-1 focus-visible:ring-primary/50"
                          >
                            <div className="flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
                              <Image
                                src={item.logo}
                                alt=""
                                width={44}
                                height={44}
                                className="h-10 w-10 object-contain opacity-70 brightness-0 invert transition-[opacity,filter] duration-200 group-hover:opacity-100 group-hover:[filter:invert(53%)_sepia(34%)_saturate(1095%)_hue-rotate(338deg)_brightness(93%)_contrast(91%)] group-focus-visible:opacity-100 group-focus-visible:[filter:invert(53%)_sepia(34%)_saturate(1095%)_hue-rotate(338deg)_brightness(93%)_contrast(91%)] sm:h-11 sm:w-11"
                              />
                            </div>
                            <p className="mt-4 text-sm leading-5 text-text-secondary transition-colors duration-200 group-hover:text-text-primary group-focus-visible:text-text-primary">
                              {item.name}
                            </p>
                          </a>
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
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-4xl font-semibold text-text-primary uppercase sm:text-5xl lg:text-6xl">
                  Proyek Pilihan
                </h2>
              </div>

              {hasProjects && (
                <div className="flex items-center gap-4">
                  <p className="hidden font-display text-sm tracking-[0.02em] tabular-nums text-text-muted sm:block">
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
              )}
            </div>

            {hasProjects ? (
              <>
                <div
                  ref={carouselRef}
                  tabIndex={0}
                  role="region"
                  aria-roledescription="carousel"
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
                  className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3 outline-none [scrollbar-width:none] focus-visible:ring-1 focus-visible:ring-primary/50 [&::-webkit-scrollbar]:hidden sm:gap-8"
                >
                  {projects.map((project, index) => {
                    return (
                      <article
                        key={project.slug}
                        data-index={index}
                        ref={(node) => {
                          slideRefs.current[index] = node;
                        }}
                        className="w-[84%] shrink-0 snap-start sm:w-[56%] lg:w-[38%] xl:w-[34%]"
                      >
                        <button
                          type="button"
                          onClick={(event) => openProject(project, index, event.currentTarget)}
                          aria-label={`Buka detail proyek ${project.title}`}
                          className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                        >
                          <ProjectFolder project={project} />
                        </button>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-2" aria-label="Posisi carousel">
                    {projects.map((project, index) => (
                      <button
                        key={`${project.slug}-indicator`}
                        type="button"
                        onClick={() => scrollToProject(index)}
                        aria-label={`Ke proyek ${index + 1}`}
                        aria-current={index === activeProjectIndex ? "true" : undefined}
                        className={`h-2.5 w-2.5 rounded-full transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                          index === activeProjectIndex
                            ? "scale-125 bg-primary"
                            : "bg-subtle hover:bg-text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-display text-sm tracking-[0.02em] tabular-nums text-text-muted sm:hidden">
                    <span className="text-primary">
                      {String(activeProjectIndex + 1).padStart(2, "0")}
                    </span>{" "}
                    / {String(projects.length).padStart(2, "0")}
                  </p>
                </div>
              </>
            ) : (
              <ProjectEmptyState />
            )}
          </div>
        </section>

        <section
          id="achievements"
          className="scroll-mt-20 border-t border-subtle bg-surface/35"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl font-semibold uppercase text-text-primary sm:text-4xl">
                  Prestasi
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-text-secondary">
                  Lima slot rotasi mekanis untuk dokumentasi prestasi. Data saat
                  ini masih dummy dan belum ditampilkan sebagai prestasi nyata.
                </p>
              </div>
            </div>
            <AchievementRotaryCarousel />
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="font-display text-3xl font-semibold text-text-primary uppercase sm:text-4xl">
              Kontak
            </h2>
            <div className="mt-10 max-w-2xl">
              <p className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-text-primary uppercase sm:text-5xl lg:text-6xl">
                Mari membangun
                <span className="block text-text-secondary">sesuatu yang rapi</span>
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
        </section>
      </main>

      <footer className="border-t border-subtle">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.02em] text-text-primary">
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
            <p className="text-xs tracking-[0.02em] text-text-muted">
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