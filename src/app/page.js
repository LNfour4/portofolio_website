"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { dreamUniversity } from "@/data/dream";
import { education } from "@/data/education";
import { projects } from "@/data/projects";
import { techStack } from "@/data/techStack";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Tech Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Impian", href: "#impian" },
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
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.03)_0px,rgba(243,240,234,0.03)_1px,transparent_1px,transparent_8px)]"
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

function ProjectFolder({ project, compact = false }) {
  return (
    <div className={`relative mx-auto w-full ${compact ? "max-w-[460px] pt-6 sm:pt-8" : "max-w-[420px] pt-8 sm:pt-10"}`}>
      <div className="relative mx-[8%]">
        <div className="origin-bottom transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
          <div className="border border-subtle/70 border-b-0 bg-surface">
            <ProjectPreview
              project={project}
              sizes="(min-width: 1280px) 34vw, (min-width: 768px) 44vw, 72vw"
            />
          </div>
        </div>
      </div>
      <div className="relative z-10 -mt-7 sm:-mt-8">
        <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
        <div className="relative border border-subtle/80 bg-surface px-5 pb-5 pt-5 transition-colors duration-200 group-hover:border-primary/35 group-focus-visible:border-primary/45">
          <h3 className="font-display text-2xl font-semibold uppercase text-text-primary transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-[1.75rem]">
            {project.title}
          </h3>
          {project.isPlaceholder ? (
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Data dummy. Ganti dengan proyek asli.
            </p>
          ) : null}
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
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.03)_0px,rgba(243,240,234,0.03)_1px,transparent_1px,transparent_8px)]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
        <div className="relative z-10 -mt-7 sm:-mt-8">
          <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
          <div className="border border-subtle/80 bg-surface px-5 pb-5 pt-5">
            <h3 className="font-display text-2xl font-semibold uppercase text-text-primary">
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
          <h3 className="font-display text-3xl font-semibold tracking-tight uppercase text-text-primary sm:text-4xl">
            {project.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            aria-label="Tutup detail proyek"
            onClick={requestClose}
            className="inline-flex shrink-0 items-center border border-subtle px-4 py-2 text-[13px] tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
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
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">Masalah / Tujuan</p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">{project.goal}</p>
                </div>
              )}
              {hasRole && (
                <div>
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">Peran &amp; Kontribusi</p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">{project.role}</p>
                </div>
              )}
              {hasTech && (
                <div>
                  <p className="text-[12px] tracking-[0.02em] text-text-muted">Tech Stack</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {project.techStack.map((item) => (
                      <li key={`${project.slug}-${item}`} className="text-[13px] tracking-[0.02em] text-text-secondary">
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
                    className="text-sm text-text-primary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    Live Demo
                  </a>
                )}
                {hasRepo && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-text-secondary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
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
function normalizeOffset(index, activeIndex, length) {
  let offset = index - activeIndex;
  const half = length / 2;
  if (offset > half) offset -= length;
  if (offset < -half) offset += length;
  return offset;
}

function slotForOffset(offset, mobile) {
  const abs = Math.abs(offset);
  if (abs === 0) return { x: 0, z: 0, rotate: 0, scale: 1, opacity: 1, brightness: 1, zIndex: 30, visible: true };
  if (abs === 1) {
    const sign = offset > 0 ? 1 : -1;
    return {
      x: mobile ? 28 * sign : 34 * sign,
      z: mobile ? -150 : -180,
      rotate: -22 * sign,
      scale: 0.82,
      opacity: 0.75,
      brightness: 0.72,
      zIndex: 20,
      visible: true,
    };
  }
  if (abs === 2 && !mobile) {
    const sign = offset > 0 ? 1 : -1;
    return {
      x: 52 * sign,
      z: -360,
      rotate: -40 * sign,
      scale: 0.66,
      opacity: 0.35,
      brightness: 0.52,
      zIndex: 10,
      visible: true,
    };
  }
  const sign = offset > 0 ? 1 : -1;
  return {
    x: 64 * sign,
    z: -520,
    rotate: -46 * sign,
    scale: 0.55,
    opacity: 0,
    brightness: 0.45,
    zIndex: 0,
    visible: false,
  };
}

function EducationTimeline() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(education[education.length - 1]?.id || "");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const items = Array.from(section.querySelectorAll("[data-timeline-item]"));
    section.classList.add("timeline-ready");

    const updateActive = () => {
      const viewportCenter = window.innerHeight * 0.52;
      let closestId = "";
      let closestDistance = Number.POSITIVE_INFINITY;
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - viewportCenter);
        const visible = rect.bottom > window.innerHeight * 0.15 && rect.top < window.innerHeight * 0.85;
        item.classList.toggle("is-visible", visible);
        if (visible && distance < closestDistance) {
          closestDistance = distance;
          closestId = item.dataset.timelineItem || "";
        }
      });
      if (closestId) setActiveId((current) => (current === closestId ? current : closestId));
    };

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.72;
      const end = -rect.height * 0.2;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.min(1, Math.max(0, raw));
      section.style.setProperty("--timeline-progress", String(progress));
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateActive();
        updateProgress();
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.classList.remove("timeline-ready");
      items.forEach((item) => item.classList.remove("is-visible", "is-active"));
      section.style.removeProperty("--timeline-progress");
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative mt-12">
      <div className="absolute bottom-2 left-[11px] top-2 w-px bg-subtle sm:left-1/2 sm:-translate-x-1/2" aria-hidden="true">
        <div className="timeline-progress-fill h-full w-full origin-top bg-primary/80" />
      </div>

      <div className="space-y-8 sm:space-y-10">
        {education.map((item, index) => {
          const isActive = item.id === activeId;
          const isEvent = item.type === "event";
          const alignRight = index % 2 === 0;
          return (
            <article
              key={item.id}
              data-timeline-item={item.id}
              className={`timeline-item relative pl-10 sm:w-[calc(50%-2rem)] sm:pl-0 ${
                alignRight ? "sm:ml-auto sm:text-left" : "sm:mr-auto sm:text-right"
              } ${isActive ? "is-active" : ""}`}
            >
              <span
                className={`absolute left-0 top-2 h-[10px] w-[10px] rounded-full border ${
                  isEvent
                    ? "border-primary/70 bg-background"
                    : isActive || item.current
                      ? "border-primary bg-primary"
                      : "border-subtle bg-surface"
                } ${alignRight ? "sm:left-[-2.55rem]" : "sm:left-auto sm:right-[-2.55rem]"}`}
                aria-hidden="true"
              />
              {item.status ? (
                <p className={`font-display text-sm tracking-[0.02em] ${isActive ? "text-primary" : "text-text-muted"}`}>
                  {item.status}
                </p>
              ) : null}
              <h3 className={`mt-1 font-display font-semibold text-text-primary ${isEvent ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>
                {item.name}
              </h3>
              {item.detail ? (
                <p className={`mt-3 text-sm leading-7 text-text-secondary sm:text-base ${isEvent ? "max-w-sm italic text-text-muted" : "max-w-xl"} ${!alignRight ? "sm:ml-auto" : ""}`}>
                  {item.detail}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
function DreamUniversitySection() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    node.classList.add("dream-reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.classList.add("is-visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.classList.remove("dream-reveal-ready", "is-visible");
    };
  }, []);

  return (
    <section id="impian" className="scroll-mt-20 border-t border-subtle">
      <div
        ref={ref}
        className="dream-reveal mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:px-12 lg:py-24"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold uppercase tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            Universitas Impian
          </h2>
          <p className="mt-8 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
            Tempat saya ingin melanjutkan studi dan memperdalam rekayasa perangkat lunak.
          </p>
          {dreamUniversity.major ? (
            <p className="mt-6 text-sm tracking-[0.02em] text-text-muted">{dreamUniversity.major}</p>
          ) : null}
          {dreamUniversity.targetYear ? (
            <p className="mt-2 text-sm tracking-[0.02em] text-text-muted">Target {dreamUniversity.targetYear}</p>
          ) : null}
          {dreamUniversity.quote ? (
            <p className="mt-8 max-w-lg border-l border-primary/60 pl-5 text-base leading-7 text-text-secondary">
              {dreamUniversity.quote}
            </p>
          ) : null}
        </div>

        <div className="relative min-h-[280px] overflow-hidden border border-subtle/80 bg-surface/40 sm:min-h-[360px]">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,128,0,0.08),transparent_38%,transparent_100%)]"
            aria-hidden="true"
          />
          {dreamUniversity.image ? (
            <Image
              src={dreamUniversity.image}
              alt={`Foto ${dreamUniversity.name}`}
              fill
              className="object-cover opacity-70"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          ) : null}
          <div className="absolute inset-0 flex items-end p-6 sm:p-8">
            <p className="font-display text-[4.5rem] font-semibold uppercase leading-[0.82] tracking-[-0.04em] text-text-primary/16 sm:text-[6.5rem] lg:text-[7.5rem]">
              TSU
              <span className="mt-3 block max-w-[10ch] text-[1.15rem] leading-tight tracking-[0.01em] text-text-primary/72 sm:text-[1.5rem]">
                {dreamUniversity.name}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function ProjectCarousel({ onOpen }) {
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const stageRef = useRef(null);
  const pointerRef = useRef(null);
  const suppressClickRef = useRef(false);
  const trayRotationRef = useRef(0);
  const [trayRotation, setTrayRotation] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const announcement = projects[activeIndex]
    ? `Proyek ${activeIndex + 1} dari ${total}: ${projects[activeIndex].title}`
    : "";

  const rotateTrayTo = useCallback((nextIndex, directionHint = 0) => {
    if (total <= 0) return;
    const step = 360 / total;
    const current = ((activeIndex % total) + total) % total;
    let delta = nextIndex - current;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    if (delta === 0 && directionHint !== 0) delta = directionHint > 0 ? total : -total;
    if (delta === 0 && directionHint === 0) return;
    const nextRotation = trayRotationRef.current - delta * step;
    trayRotationRef.current = nextRotation;
    setTrayRotation(nextRotation);
  }, [activeIndex, total]);

  const goTo = useCallback((nextIndex) => {
    if (total === 0) return;
    const normalized = ((nextIndex % total) + total) % total;
    if (normalized === activeIndex) return;
    rotateTrayTo(normalized);
    setActiveIndex(normalized);
  }, [activeIndex, total, rotateTrayTo]);

  const move = useCallback((step) => {
    if (total <= 1) return;
    const nextIndex = ((activeIndex + step) % total + total) % total;
    rotateTrayTo(nextIndex, step);
    setActiveIndex(nextIndex);
  }, [activeIndex, total, rotateTrayTo]);

  const handleKeyDown = (event) => {
    if (total <= 1) return;
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "Home") { event.preventDefault(); goTo(0); }
    if (event.key === "End") { event.preventDefault(); goTo(total - 1); }
  };

  const handlePointerDown = (event) => {
    if (total <= 1) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a, input, textarea, select")) return;
    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      dragging: false,
      captured: false,
    };
  };

  const handlePointerMove = (event) => {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (!state.dragging) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        pointerRef.current = null;
        return;
      }
      state.dragging = true;
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
        state.captured = true;
      } catch {}
    }

    event.preventDefault();
    const now = performance.now();
    const dt = Math.max(16, now - state.lastTime);
    state.velocity = (event.clientX - state.lastX) / dt;
    state.lastX = event.clientX;
    state.lastTime = now;
    const width = stageRef.current?.offsetWidth || 320;
    const clamped = Math.max(-width * 0.35, Math.min(width * 0.35, dx));
    setDragOffset(clamped);
  };

  const finishDrag = (event) => {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;
    if (state.captured) {
      try { event.currentTarget.releasePointerCapture(event.pointerId); } catch {}
    }
    if (state.dragging) {
      const width = stageRef.current?.offsetWidth || 320;
      const threshold = width * 0.16;
      const dx = event.clientX - state.startX;
      const velocity = state.velocity;
      let step = 0;
      if (dx <= -threshold || velocity <= -0.45) step = 1;
      else if (dx >= threshold || velocity >= 0.45) step = -1;
      if (step !== 0) move(step);
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
    pointerRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handlePointerCancel = () => {
    pointerRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleCardClick = (event, index) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (index !== activeIndex) {
      goTo(index);
      return;
    }
    onOpen(projects[index], event.currentTarget);
  };

  if (total === 0) return <ProjectEmptyState />;
  if (total === 1) {
    const project = projects[0];
    return (
      <div className="mt-10">
        <div className="mx-auto max-w-[460px]">
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            aria-label={`Buka detail proyek ${project.title}`}
            className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <ProjectFolder project={project} />
          </button>
        </div>
      </div>
    );
  }

  const radius = 150;
  const circumference = 2 * Math.PI * radius;
  const segment = circumference / total;
  const gap = Math.min(10, segment * 0.18);
  const dash = `${Math.max(4, segment - gap)} ${circumference - Math.max(4, segment - gap)}`;

  return (
    <div
      className="mt-10 outline-none focus-visible:ring-1 focus-visible:ring-primary/50"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Carousel proyek pilihan"
      onKeyDown={handleKeyDown}
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>

      <div
        ref={stageRef}
        className="carousel-stage relative mx-auto w-full max-w-6xl overflow-visible [touch-action:pan-y] select-none"
        style={{ height: "clamp(380px, 52vh, 560px)" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={handlePointerCancel}
      >
        {projects.map((project, index) => {
          const rawOffset = normalizeOffset(index, activeIndex, total);
          const slot = slotForOffset(rawOffset, isMobile);
          const isActive = rawOffset === 0;
          const dragInfluence = isActive ? dragOffset * 0.08 : dragOffset * 0.02;
          const dragRotate = isActive ? dragOffset * -0.012 : 0;
          const transform = `translate(-50%, -50%) translateX(calc(${slot.x}% + ${dragInfluence}px)) translateZ(${slot.z}px) rotateY(${slot.rotate + dragRotate}deg) scale(${slot.scale})`;
          return (
            <article
              key={project.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} dari ${total}: ${project.title}`}
              aria-hidden={!slot.visible}
              className="carousel-item"
              style={{
                transform,
                opacity: slot.opacity,
                filter: `brightness(${slot.brightness})`,
                zIndex: slot.zIndex,
                pointerEvents: slot.visible ? "auto" : "none",
                transitionDuration: isDragging ? "0ms" : undefined,
              }}
            >
              <button
                type="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={isActive ? `Buka detail proyek ${project.title}` : `Pilih proyek ${project.title}`}
                onClick={(event) => handleCardClick(event, index)}
                className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <ProjectFolder project={project} compact />
              </button>
            </article>
          );
        })}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center" aria-hidden="true">
          <svg viewBox="0 0 420 120" className="h-[96px] w-[min(92vw,620px)] sm:h-[120px]" fill="none">
            <ellipse cx="210" cy="68" rx="176" ry="34" stroke="currentColor" className="text-subtle" strokeWidth="1" />
            <ellipse cx="210" cy="68" rx="150" ry="28" stroke="currentColor" className="text-subtle/80" strokeWidth="1" />
            <g style={{ transform: `rotate(${trayRotation}deg)`, transformOrigin: "210px 68px", transition: isDragging ? "none" : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}>
              <circle cx="210" cy="68" r={radius} stroke="rgba(243,240,234,0.08)" strokeWidth="8" />
              <circle
                cx="210"
                cy="68"
                r={radius}
                stroke="rgba(243,240,234,0.38)"
                strokeWidth="2"
                strokeDasharray={dash}
                strokeLinecap="butt"
              />
              {projects.map((project, index) => {
                const angle = (index * 360) / total - 90;
                const rad = (angle * Math.PI) / 180;
                const inner = 136;
                const outer = index === activeIndex ? 162 : 154;
                const x1 = 210 + Math.cos(rad) * inner;
                const y1 = 68 + Math.sin(rad) * (inner * 0.2);
                const x2 = 210 + Math.cos(rad) * outer;
                const y2 = 68 + Math.sin(rad) * (outer * 0.2);
                return (
                  <line
                    key={`${project.slug}-tick`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    className="carousel-tray-tick"
                    stroke={index === activeIndex ? "#ff8000" : "rgba(243,240,234,0.42)"}
                    strokeOpacity={index === activeIndex ? 1 : 0.7}
                    strokeWidth={index === activeIndex ? 2.2 : 1}
                  />
                );
              })}
            </g>
            <path d="M210 28 L204 40 L216 40 Z" fill="#ff8000" />
            <line x1="210" y1="40" x2="210" y2="48" stroke="#ff8000" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Proyek sebelumnya"
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span aria-hidden="true">&#8592;</span>
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Proyek berikutnya"
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <p className="font-display text-sm tracking-[0.02em] tabular-nums text-text-muted">
            <span className="text-primary">{String(activeIndex + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-2" aria-label="Posisi carousel proyek">
            {projects.map((project, index) => (
              <button
                key={`${project.slug}-indicator`}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ke proyek ${index + 1}: ${project.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2.5 w-2.5 transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  index === activeIndex ? "scale-125 bg-primary" : "bg-subtle hover:bg-text-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);

  const openProject = useCallback((project, triggerNode) => {
    triggerRef.current = triggerNode;
    setSelectedProject(project);
  }, []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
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
            <a href="#home" className="font-display text-lg font-semibold tracking-[0.02em] text-text-primary sm:text-xl">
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
                        isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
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
            <div id="mobile-nav" className="border-t border-subtle/80 bg-background/96 md:hidden">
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
                          isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className={`h-px w-5 origin-right bg-primary transition-transform duration-200 ${isActive ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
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
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,13,0.28)_0%,rgba(13,13,13,0)_36%,rgba(13,13,13,0.4)_100%)]" aria-hidden="true" />
          <div className="hero-reveal relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-10 pt-32 sm:px-8 sm:pb-12 sm:pt-36 lg:px-12 lg:pb-14 lg:pt-40">
            <div className="flex items-start justify-end gap-6">
              <p className="hidden text-[12px] tracking-[0.02em] text-text-muted sm:block">Yogyakarta, Indonesia</p>
            </div>
            <div className="mt-10 max-w-5xl sm:mt-14 lg:mt-16">
              <h1 className="font-display text-[3.5rem] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-text-primary sm:text-7xl md:text-8xl lg:text-[7.5rem]">
                Muhammad Abid
                <span className="mt-1 block text-text-secondary sm:mt-2">Atharmaja</span>
              </h1>
              <p className="mt-8 max-w-2xl font-display text-2xl leading-tight tracking-tight text-text-primary sm:mt-10 sm:text-3xl">Membangun web dengan presisi</p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
                Web Developer — siswa RPL SMK Muhammadiyah 1 Yogyakarta. Saya mengerjakan website yang jelas, fungsional, dan nyaman dipakai. Terbuka untuk PKL dan proyek freelance.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href="#work" className="inline-flex items-center bg-primary px-7 py-3.5 text-sm font-semibold tracking-[0.02em] text-background transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">Lihat Proyek</a>
                <a href="#contact" className="inline-flex items-center text-sm tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Hubungi Saya</a>
              </div>
            </div>
            <div className="mt-14 flex items-end justify-between gap-6 border-t border-subtle/60 pt-6 sm:mt-16 lg:mt-20">
              <a href="#work" className="inline-flex items-center text-[13px] tracking-[0.02em] text-text-muted transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Lihat karya terpilih</a>
              <p className="text-[12px] tracking-[0.02em] text-text-muted sm:hidden">Yogyakarta, Indonesia</p>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 className="font-display text-4xl font-semibold uppercase tracking-tight text-text-primary sm:text-5xl">Tentang Saya</h2>
              </div>
              <div className="max-w-3xl">
                <p className="text-lg leading-8 text-text-secondary sm:text-xl">Saya Muhammad Abid Atharmaja, siswa Rekayasa Perangkat Lunak di SMK Muhammadiyah 1 Yogyakarta yang sedang membangun jalur sebagai web developer.</p>
                <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary">Saya suka mengerjakan website dengan tampilan yang rapi, struktur yang jelas, dan fungsi yang benar-benar berguna. Fokus saya sekarang adalah memperkuat fondasi frontend sambil menyiapkan diri untuk PKL dan peluang kerja nyata.</p>
                <div className="mt-10 border-t border-subtle pt-8">
                  <h3 className="font-display text-2xl font-semibold text-text-primary">Fokus &amp; keahlian inti</h3>
                  <ul className="mt-5 divide-y divide-subtle/70">
                    {focusAreas.map((area) => (
                      <li key={area.title} className="grid gap-2 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6">
                        <p className="font-display text-2xl font-semibold text-text-primary">{area.title}</p>
                        <p className="text-base leading-7 text-text-secondary">{area.note}</p>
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
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-semibold uppercase tracking-tight text-text-primary sm:text-5xl">Pendidikan</h2>
              <p className="mt-5 text-base leading-7 text-text-secondary">Perjalanan belajar dari sekolah dasar sampai SMK, dengan fokus saat ini di Rekayasa Perangkat Lunak.</p>
            </div>
            <EducationTimeline />
          </div>
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-semibold uppercase text-text-primary sm:text-4xl">Teknologi</h2>
                <p className="mt-5 max-w-xs text-sm leading-6 text-text-muted">Teknologi yang saya pakai untuk belajar dan membangun proyek web.</p>
              </div>
              <div className="space-y-10">
                {techStack.map((group, groupIndex) => (
                  <div key={group.category}>
                    <h3 className="font-display text-2xl font-semibold text-text-primary">{group.category}</h3>
                    <ul className={`mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4 ${groupIndex === 1 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <a href={item.url} target="_blank" rel="noreferrer noopener" aria-label={`Dokumentasi ${item.name}`} className="group flex min-h-[132px] flex-col items-center justify-center rounded-sm border border-subtle/80 bg-surface px-4 py-6 text-center outline-none transition-colors duration-200 hover:border-primary/40 focus-visible:border-primary/60 focus-visible:ring-1 focus-visible:ring-primary/50">
                            <div className="flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
                              <Image src={item.logo} alt="" width={44} height={44} className="h-10 w-10 object-contain opacity-70 brightness-0 invert transition-[opacity,filter] duration-200 group-hover:opacity-100 group-hover:[filter:invert(53%)_sepia(88%)_saturate(1200%)_hue-rotate(360deg)_brightness(101%)_contrast(103%)] group-focus-visible:opacity-100 group-focus-visible:[filter:invert(53%)_sepia(88%)_saturate(1200%)_hue-rotate(360deg)_brightness(101%)_contrast(103%)] sm:h-11 sm:w-11" />
                            </div>
                            <p className="mt-4 text-sm leading-5 text-text-secondary transition-colors duration-200 group-hover:text-text-primary group-focus-visible:text-text-primary">{item.name}</p>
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

        <section id="work" className="scroll-mt-20 overflow-x-clip border-t border-subtle">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-semibold uppercase text-text-primary sm:text-5xl lg:text-6xl">Proyek Pilihan</h2>
              <p className="mt-5 text-base leading-7 text-text-secondary">Beberapa proyek yang sedang saya siapkan. Klik kartu aktif untuk melihat detail.</p>
            </div>
            <ProjectCarousel onOpen={openProject} />
          </div>
        </section>

        <DreamUniversitySection />

        <section id="contact" className="scroll-mt-20 border-t border-subtle bg-surface/35">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="font-display text-3xl font-semibold uppercase text-text-primary sm:text-4xl">Kontak</h2>
            <div className="mt-10 max-w-2xl">
              <p className="font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                Mari membangun
                <span className="block text-text-secondary">sesuatu yang rapi</span>
              </p>
              <p className="mt-8 max-w-xl text-base leading-7 text-text-secondary">Punya kebutuhan website atau ingin berdiskusi soal PKL? Kirim pesan lewat email, saya akan membalas.</p>
              <a href="mailto:cikitaathar@gmail.com" className="mt-8 inline-block font-display text-2xl tracking-tight text-primary underline decoration-subtle underline-offset-8 transition-colors duration-200 hover:text-text-primary sm:text-3xl">cikitaathar@gmail.com</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-subtle">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.02em] text-text-primary">Muhammad Abid Atharmaja</p>
            <p className="mt-2 text-sm text-text-muted">Web Developer — Yogyakarta</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary">{item.label}</a>
                </li>
              ))}
            </ul>
            <p className="text-xs tracking-[0.02em] text-text-muted">© 2026 Muhammad Abid Atharmaja</p>
          </div>
        </div>
      </footer>

      {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} triggerRef={triggerRef} />}
    </div>
  );
}
