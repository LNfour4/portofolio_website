"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { aboutContent } from "@/data/about";
import { certificates } from "@/data/certificates";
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
  ...(certificates.length > 0 ? [{ label: "Sertifikat", href: "#sertifikat" }] : []),
  { label: "Contact", href: "#contact" },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function ScrollProgress() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", String(p));
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}

function TypedHeading({ as: Tag = "h2", text, className = "", startDelay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    el.classList.add("typed-ready");
    let timeout = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            timeout = window.setTimeout(() => {
              el.classList.add("typed-run");
              const total = Number(el.dataset.totalChars || 0);
              const doneMs = startDelay + total * 40 + 1100;
              window.setTimeout(() => {
                el.classList.add("typed-done");
                el.classList.remove("typed-run");
              }, doneMs);
            }, startDelay);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [startDelay]);

  const words = text.split(" ");
  const charsBeforeWord = words.map((_, i) => words.slice(0, i).join(" ").length + (i > 0 ? 1 : 0));
  return (
    <Tag ref={ref} aria-label={text} className={className} data-total-chars={text.replace(/ /g, "").length}>
      {words.map((word, wordIndex) => {
        const base = charsBeforeWord[wordIndex];
        const chars = word.split("");
        return (
          <span key={`${word}-${wordIndex}`} className="typed-word" aria-hidden="true">
            {chars.map((char, i) => {
              const delay = (base + i) * 40;
              return (
                <span key={`${wordIndex}-${i}`} className="typed-char" aria-hidden="true" style={{ "--char-delay": `${delay}ms` }}>
                  {char}
                </span>
              );
            })}
            {wordIndex < words.length - 1 ? <span className="typed-char" aria-hidden="true" style={{ "--char-delay": `${(base + word.length) * 40}ms` }}>&nbsp;</span> : null}
          </span>
        );
      })}
      <span className="typed-cursor" aria-hidden="true" />
    </Tag>
  );
}

function Reveal({ as: Tag = "div", className = "", children, delay = 0, y = 40 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    el.classList.add("reveal-ready");
    el.style.setProperty("--p", "0");
    el.style.setProperty("--reveal-y", `${y}px`);
    el.style.transitionDelay = `${delay}ms`;
    let raf = 0;
    let listening = false;

    const compute = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom <= 0 || rect.top >= vh) {
        if (rect.top >= vh) {
          el.style.setProperty("--p", "0");
          el.dataset.revealState = "below";
        }
        return;
      }
      const start = vh * 0.9;
      const end = vh * 0.35;
      const t = (start - rect.top) / Math.max(1, start - end);
      const p = Math.min(1, Math.max(0, t));
      if (rect.top < vh * 0.12 && p >= 1) {
        const exit = (rect.bottom - vh * 0.08) / Math.max(1, rect.height * 0.7);
        const ep = Math.min(1, Math.max(0.25, exit));
        el.style.setProperty("--p", String(ep));
        el.dataset.revealState = "above";
      } else {
        el.style.setProperty("--p", String(p));
        el.dataset.revealState = "in";
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(compute);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          compute();
          if (!listening) {
            listening = true;
            window.addEventListener("scroll", onScroll, { passive: true });
            window.addEventListener("resize", onScroll);
          }
        } else if (entry.boundingClientRect.top >= window.innerHeight) {
          el.style.setProperty("--p", "0");
          el.dataset.revealState = "below";
        }
      });
    }, { threshold: [0, 0.15, 0.5] });

    observer.observe(el);
    compute();
    return () => {
      observer.disconnect();
      if (listening) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (raf) window.cancelAnimationFrame(raf);
      el.style.transitionDelay = "";
    };
  }, [delay, y]);

  return <Tag ref={ref} className={`reveal ${className}`.trim()}>{children}</Tag>;
}

function ProjectPreview({ project, sizes, className = "" }) {
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-background ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.03)_0px,rgba(243,240,234,0.03)_1px,transparent_1px,transparent_8px)]" aria-hidden="true" />
      {project.image ? <Image src={project.image} alt={`Preview proyek ${project.title}`} fill className="object-cover" sizes={sizes} /> : null}
    </div>
  );
}

function ProjectFolder({ project, compact = false }) {
  return (
    <div className={`relative mx-auto w-full ${compact ? "max-w-[460px] pt-6 sm:pt-8" : "max-w-[420px] pt-8 sm:pt-10"}`}>
      <div className="relative mx-[8%]">
        <div className="origin-bottom transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
          <div className="border border-subtle/70 border-b-0 bg-surface">
            <ProjectPreview project={project} sizes="(min-width: 1280px) 34vw, (min-width: 768px) 44vw, 72vw" />
          </div>
        </div>
      </div>
      <div className="relative z-10 -mt-7 sm:-mt-8">
        <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
        <div className="relative border border-subtle/80 bg-surface px-5 pb-5 pt-5 transition-colors duration-200 group-hover:border-primary/35 group-focus-visible:border-primary/45">
          <h3 className="font-display text-2xl font-semibold uppercase text-text-primary transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-[1.75rem]">{project.title}</h3>
          {project.isPlaceholder ? <p className="mt-2 text-sm leading-6 text-text-muted">Data dummy. Ganti dengan proyek asli.</p> : null}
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
              <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.03)_0px,rgba(243,240,234,0.03)_1px,transparent_1px,transparent_8px)]" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="relative z-10 -mt-7 sm:-mt-8">
          <div className="h-4 w-[38%] border border-b-0 border-subtle/80 bg-background" />
          <div className="border border-subtle/80 bg-surface px-5 pb-5 pt-5">
            <h3 className="font-display text-2xl font-semibold uppercase text-text-primary">Proyek sedang disiapkan</h3>
            <p className="mt-3 text-sm leading-6 text-text-secondary">Detail proyek nyata akan ditambahkan ketika siap ditampilkan.</p>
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
    if (reduceMotion) { onClose(); return; }
    setVisible(false);
    window.setTimeout(() => { onClose(); }, 220);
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
      if (event.key === "Escape") { event.preventDefault(); requestClose(); return; }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (triggerNode) triggerNode.focus();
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
    <div className={`fixed inset-0 z-[70] flex items-end justify-center bg-background/78 p-0 transition-opacity duration-300 motion-reduce:transition-none sm:items-center sm:p-6 ${visible ? "opacity-100" : "opacity-0"}`} role="dialog" aria-modal="true" aria-label={`Detail proyek ${project.title}`} onMouseDown={(event) => { if (event.target === event.currentTarget) requestClose(); }}>
      <div ref={dialogRef} className={`max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-subtle bg-surface shadow-[0_16px_48px_rgba(0,0,0,0.38)] transition-[opacity,transform] duration-300 motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
        <div className="flex items-start justify-between gap-6 border-b border-subtle px-5 py-5 sm:px-8">
          <h3 className="font-display text-3xl font-semibold tracking-tight uppercase text-text-primary sm:text-4xl">{project.title}</h3>
          <button ref={closeRef} type="button" aria-label="Tutup detail proyek" onClick={requestClose} className="inline-flex shrink-0 items-center border border-subtle px-4 py-2 text-[13px] tracking-[0.02em] text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Tutup</button>
        </div>
        <div className="grid gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <ProjectPreview project={project} className="border border-subtle" sizes="(min-width: 1024px) 52vw, 100vw" />
          <div className="flex flex-col">
            {hasDescription && <p className="text-base leading-7 text-text-secondary">{project.description}</p>}
            <div className="mt-8 space-y-6 border-t border-subtle pt-6">
              {hasGoal && <div><p className="text-[12px] tracking-[0.02em] text-text-muted">Masalah / Tujuan</p><p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">{project.goal}</p></div>}
              {hasRole && <div><p className="text-[12px] tracking-[0.02em] text-text-muted">Peran &amp; Kontribusi</p><p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">{project.role}</p></div>}
              {hasTech && <div><p className="text-[12px] tracking-[0.02em] text-text-muted">Tech Stack</p><ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">{project.techStack.map((item) => (<li key={`${project.slug}-${item}`} className="text-[13px] tracking-[0.02em] text-text-secondary">{item}</li>))}</ul></div>}
            </div>
            {(hasDemo || hasRepo) && (
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-subtle pt-5">
                {hasDemo && <a href={project.demoUrl} target="_blank" rel="noreferrer noopener" className="text-sm text-text-primary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Live Demo</a>}
                {hasRepo && <a href={project.repoUrl} target="_blank" rel="noreferrer noopener" className="text-sm text-text-secondary underline decoration-subtle underline-offset-4 transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">GitHub</a>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function getCarouselSlot(index, activeIndex, total) {
  const raw = (index - activeIndex + total) % total;
  if (raw === 0) return 0;
  if (raw === 1) return 1;
  if (raw === total - 1) return -1;
  if (raw === 2) return 2;
  return -2;
}

function slotTransform(slot, reduceMotion) {
  if (slot === 0) return "translate(-50%, -50%) translateX(0px) translateZ(0px) rotateY(0deg) scale(1)";
  if (slot === 1) return "translate(-50%, -50%) translateX(220px) translateZ(-180px) rotateY(-34deg) scale(0.82)";
  if (slot === -1) return "translate(-50%, -50%) translateX(-220px) translateZ(-180px) rotateY(34deg) scale(0.82)";
  if (slot === 2) return "translate(-50%, -50%) translateX(360px) translateZ(-340px) rotateY(-48deg) scale(0.68)";
  return "translate(-50%, -50%) translateX(-360px) translateZ(-340px) rotateY(48deg) scale(0.68)";
}

function slotStyle(slot, reduceMotion) {
  const abs = Math.abs(slot);
  if (reduceMotion) {
    if (slot === 0) return { transform: "translate(-50%, -50%)", opacity: 1, zIndex: 30, filter: "none" };
    if (abs === 1) return { transform: `translate(-50%, -50%) translateX(${slot * 260}px)`, opacity: 0.45, zIndex: 20, filter: "saturate(0.35) brightness(0.55)" };
    return { transform: "translate(-50%, -50%)", opacity: 0, zIndex: 0, filter: "none", pointerEvents: "none" };
  }
  return {
    transform: slotTransform(slot),
    opacity: slot === 0 ? 1 : abs === 1 ? 0.42 : 0.18,
    zIndex: slot === 0 ? 30 : abs === 1 ? 20 : 10,
    filter: slot === 0 ? "none" : abs === 1 ? "saturate(0.35) brightness(0.62)" : "saturate(0.1) brightness(0.4) blur(0.5px)",
    pointerEvents: abs > 1 ? "none" : "auto",
  };
}

function ProjectCarousel({ onOpen }) {
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ pointerId: null, startX: 0, dragging: false, captured: false, suppressClick: false, lastX: 0 });
  const regionRef = useRef(null);
  const triggerRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  const goPrev = useCallback(() => { if (total < 2) return; setActiveIndex((c) => (c - 1 + total) % total); }, [total]);
  const goNext = useCallback(() => { if (total < 2) return; setActiveIndex((c) => (c + 1) % total); }, [total]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); goPrev(); }
    if (event.key === "ArrowRight") { event.preventDefault(); goNext(); }
    if (event.key === "Home") { event.preventDefault(); setActiveIndex(0); }
    if (event.key === "End") { event.preventDefault(); setActiveIndex(total - 1); }
  };

  const onPointerDown = (event) => {
    if (total < 2) return;
    if (event.target.closest("button, a, [data-card-trigger='true']")) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, dragging: false, captured: false, suppressClick: false, lastX: event.clientX };
  };
  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    drag.lastX = event.clientX;
    if (!drag.dragging && Math.abs(deltaX) > 6) {
      drag.dragging = true;
      drag.suppressClick = true;
      setIsDragging(true);
      if (!drag.captured) { event.currentTarget.setPointerCapture?.(event.pointerId); drag.captured = true; }
    }
    if (drag.dragging) { event.preventDefault(); setDragOffset(deltaX); }
  };
  const endDrag = (event) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    const deltaX = drag.lastX - drag.startX;
    if (drag.captured) event.currentTarget.releasePointerCapture?.(event.pointerId);
    const wasDragging = drag.dragging;
    dragRef.current = { pointerId: null, startX: 0, dragging: false, captured: false, suppressClick: drag.suppressClick, lastX: 0 };
    setIsDragging(false);
    setDragOffset(0);
    if (wasDragging) {
      if (deltaX <= -56) goNext();
      else if (deltaX >= 56) goPrev();
      window.setTimeout(() => { dragRef.current.suppressClick = false; }, 0);
    }
  };
  const handleRegionClickCapture = (event) => {
    if (dragRef.current.suppressClick) { event.preventDefault(); event.stopPropagation(); dragRef.current.suppressClick = false; }
  };

  const handleCardClick = (project, index, event) => {
    const slot = getCarouselSlot(index, activeIndex, total);
    if (slot !== 0) { event.preventDefault(); setActiveIndex(index); return; }
    triggerRef.current = event.currentTarget;
    onOpen(project, event.currentTarget);
  };

  if (total === 0) return <ProjectEmptyState />;

  const current = activeIndex + 1;
  const pad = String(current).padStart(2, "0");
  const padTotal = String(total).padStart(2, "0");
  const rotation = total > 0 ? -(360 / total) * activeIndex : 0;

  return (
    <div ref={regionRef} className="mt-8 outline-none" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Carousel proyek" onKeyDown={handleKeyDown}>
      <p className="sr-only" aria-live="polite">Proyek {current} dari {total}</p>
      <div className={`carousel-stage relative mx-auto h-[420px] max-w-6xl select-none overflow-visible sm:h-[470px] lg:h-[500px] ${isDragging ? "cursor-grabbing" : "cursor-grab"}`} style={{ touchAction: "pan-y" }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onClickCapture={handleRegionClickCapture}>
        {projects.map((project, index) => {
          const slot = getCarouselSlot(index, activeIndex, total);
          const base = slotStyle(slot, reduceMotion);
          const dragInfluence = isDragging && !reduceMotion ? dragOffset * (slot === 0 ? 0.08 : Math.abs(slot) === 1 ? 0.03 : 0.01) : 0;
          const transform = isDragging && !reduceMotion ? `${base.transform} translateX(${dragInfluence}px)` : base.transform;
          const isCenter = slot === 0;
          return (
            <div key={project.slug} className="carousel-item" style={{ ...base, transform }} aria-hidden={Math.abs(slot) > 1 ? "true" : undefined}>
              <button type="button" data-card-trigger="true" tabIndex={Math.abs(slot) > 1 ? -1 : 0} aria-label={isCenter ? `Buka detail proyek ${project.title}` : `Pilih proyek ${project.title}`} aria-current={isCenter ? "true" : undefined} onClick={(event) => handleCardClick(project, index, event)} className={`group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${isCenter ? "" : "cursor-pointer"}`}>
                <ProjectFolder project={project} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-2 flex max-w-5xl items-end justify-between gap-6 border-t border-subtle/60 pt-4">
        <div className="flex items-end gap-5 sm:gap-7">
          <div className="flex items-center gap-2 pb-1">
            <button type="button" onClick={goPrev} aria-label="Geser ke proyek sebelumnya" disabled={total < 2} className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-40"><span aria-hidden="true" className="text-base leading-none">?</span></button>
            <button type="button" onClick={goNext} aria-label="Geser ke proyek berikutnya" disabled={total < 2} className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-40"><span aria-hidden="true" className="text-base leading-none">?</span></button>
          </div>
          <div className="flex items-end gap-2 font-display uppercase leading-none">
            <span className="text-[2.5rem] font-semibold tracking-tight text-primary sm:text-5xl">{pad}</span>
            <span className="pb-1 text-sm tracking-[0.18em] text-text-muted">/ {padTotal}</span>
          </div>
          <p className="hidden pb-1 text-sm text-text-secondary sm:block">{projects[activeIndex]?.title}</p>
        </div>
        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="h-full w-full" style={{ transform: `rotate(${rotation}deg)`, transition: reduceMotion ? "none" : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}>
            <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" className="text-subtle/80" strokeWidth="1" />
            <circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" className="text-subtle/40" strokeWidth="1" />
            {Array.from({ length: 60 }).map((_, i) => {
              const angle = (i * 360) / 60;
              const major = i % 5 === 0;
              const r1 = major ? 40 : 45;
              const r2 = 50;
              const rad = (angle * Math.PI) / 180;
              const x1 = 60 + Math.cos(rad) * r1;
              const y1 = 60 + Math.sin(rad) * r1;
              const x2 = 60 + Math.cos(rad) * r2;
              const y2 = 60 + Math.sin(rad) * r2;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" className="text-subtle/90" strokeWidth={major ? "1.2" : "0.8"} />;
            })}
            {projects.map((project, i) => {
              const angle = (i * 360) / total - 90;
              const rad = (angle * Math.PI) / 180;
              const r = 46;
              const x1 = 60 + Math.cos(rad) * (r - 5);
              const y1 = 60 + Math.sin(rad) * (r - 5);
              const x2 = 60 + Math.cos(rad) * (r + 4);
              const y2 = 60 + Math.sin(rad) * (r + 4);
              const isActive = i === activeIndex;
              return <line key={project.slug} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" className={isActive ? "text-primary" : "text-subtle/70"} strokeWidth={isActive ? "2.4" : "1.2"} strokeLinecap="square" />;
            })}
          </svg>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
            <span className="h-2.5 w-px bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPhoto({ src, alt }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  const onMove = (event) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-2px)`;
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <div ref={ref} className="about-photo-card relative aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-subtle/80 bg-surface" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(243,240,234,0.04),transparent_28%,transparent_72%,rgba(13,13,13,0.28))]" aria-hidden="true" />
      {!broken ? (
        <Image src={src} alt={alt} fill className="object-cover grayscale saturate-0 contrast-[1.05]" sizes="(min-width: 1024px) 32vw, 92vw" onError={() => setBroken(true)} />
      ) : (
        <div className="absolute inset-0 flex items-end bg-[linear-gradient(160deg,#1b1b1b_0%,#111111_55%,#171310_100%)] p-6">
          <div>
            <p className="text-[12px] tracking-[0.08em] text-text-muted">Foto profil</p>
            <p className="mt-2 text-sm leading-6 text-text-secondary">Simpan foto di <span className="text-text-primary">public/about/abid.jpg</span></p>
          </div>
        </div>
      )}
    </div>
  );
}

function TechLogo({ slug, name }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center border border-subtle/70 bg-background text-text-primary" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- simpleicons CDN SVG; next/image remote config not required */}
      <img src={`https://cdn.simpleicons.org/${slug}/F3F0EA`} alt="" width="20" height="20" loading="lazy" decoding="async" className="h-5 w-5 opacity-85" />
    </span>
  );
}

function EducationTimeline() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [activeId, setActiveId] = useState(education[0]?.id || "");

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) list.classList.add("timeline-ready");
    const items = Array.from(list.querySelectorAll("[data-timeline-id]"));
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.72;
      const end = vh * 0.18;
      const total = rect.height - (vh - end) * 0.35;
      const progressed = start - rect.top;
      const p = total > 0 ? Math.min(1, Math.max(0, progressed / total)) : 0;
      section.style.setProperty("--timeline-progress", String(p));
    };

    const onScroll = () => { if (raf) return; raf = window.requestAnimationFrame(updateProgress); };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    if (reduceMotion) {
      items.forEach((item) => item.classList.add("is-visible", "is-active"));
      return () => {
        if (raf) window.cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("is-visible"); });
      let best = null;
      let bestDist = Infinity;
      items.forEach((item) => {
        if (!item.classList.contains("is-visible")) return;
        const rect = item.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - (window.innerHeight || 1) * 0.45);
        if (dist < bestDist) { bestDist = dist; best = item; }
      });
      items.forEach((item) => item.classList.toggle("is-active", item === best));
      if (best) setActiveId(best.getAttribute("data-timeline-id") || "");
    }, { rootMargin: "-10% 0px -20% 0px", threshold: [0.2, 0.45, 0.7] });

    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} className="mt-8">
      <div ref={listRef} className="relative pl-8 sm:pl-10">
        <div className="absolute bottom-1 left-[7px] top-1 w-px bg-subtle/70" aria-hidden="true" />
        <div className="timeline-progress-fill absolute bottom-1 left-[7px] top-1 w-px bg-primary/70" aria-hidden="true" />
        <ol className="space-y-8 sm:space-y-10">
          {education.map((item) => {
            const isActive = activeId === item.id;
            const isCurrent = Boolean(item.current);
            return (
              <li key={item.id} data-timeline-id={item.id} className={`timeline-item relative pl-6 sm:pl-8 ${isActive ? "is-active" : ""}`}>
                <span className={`absolute -left-[1.45rem] top-1.5 inline-flex h-3.5 w-3.5 rounded-full border ${isCurrent ? "border-primary bg-primary/20" : "border-subtle bg-background"} ${isActive ? "scale-110 border-primary/80" : ""}`} aria-hidden="true">
                  <span className={`m-auto h-1.5 w-1.5 rounded-full ${isCurrent || isActive ? "bg-primary" : "bg-subtle"}`} />
                </span>
                <div className="grid gap-2 sm:grid-cols-[minmax(0,120px)_minmax(0,1fr)] sm:gap-6">
                  <p className={`pt-0.5 text-[12px] tracking-[0.06em] ${isActive ? "text-primary" : "text-text-muted"}`}>{item.period || "?"}</p>
                  <div>
                    <p className="text-[12px] tracking-[0.06em] text-text-muted">{item.type === "transition" ? "Transisi" : "Pendidikan"}</p>
                    <h3 className={`mt-2 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-[2rem] ${isActive ? "text-primary" : ""}`}>{item.name}</h3>
                    {item.major ? <p className="mt-3 text-sm leading-6 text-text-secondary">{item.major}</p> : null}
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">{item.detail}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function DreamUniversitySection() {
  const ref = useRef(null);
  const [imageBroken, setImageBroken] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll("[data-dream-reveal]"));
    if (reduceMotion) { items.forEach((item) => item.classList.add("is-visible")); return; }
    items.forEach((item) => item.classList.add("dream-reveal-ready"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.18 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="impian" aria-labelledby="impian-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
          <div>
            <p data-dream-reveal style={{ transitionDelay: "0ms" }} className="dream-reveal text-[13px] font-medium tracking-[0.02em] text-text-secondary">Universitas impian</p>
            <TypedHeading as="h2" text={dreamUniversity.name} startDelay={120} className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.92] tracking-tight text-text-primary uppercase sm:text-5xl lg:text-6xl" />
            <div data-dream-reveal style={{ transitionDelay: "160ms" }} className="dream-reveal mt-8 h-px w-full max-w-xl bg-subtle/70" aria-hidden="true" />
            <p data-dream-reveal style={{ transitionDelay: "220ms" }} className="dream-reveal mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">{dreamUniversity.note}</p>
            <p data-dream-reveal style={{ transitionDelay: "320ms" }} className="dream-reveal mt-10 text-[12px] tracking-[0.06em] text-text-muted">{dreamUniversity.label}</p>
          </div>
          <div data-dream-reveal style={{ transitionDelay: "180ms" }} className="dream-reveal border border-subtle/70 bg-surface/35 p-3 sm:p-4">
            <div className="relative aspect-[4/3] overflow-hidden border border-subtle/60 bg-background">
              {!imageBroken && dreamUniversity.image ? (
                <Image src={dreamUniversity.image} alt={dreamUniversity.imageAlt} fill className="object-cover grayscale saturate-0 contrast-[1.02] brightness-[0.78]" sizes="(min-width: 1024px) 42vw, 100vw" onError={() => setImageBroken(true)} />
              ) : (
                <div className="absolute inset-0 bg-[linear-gradient(160deg,#1a1a1a_0%,#111111_45%,#181512_100%)]">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.025)_0px,rgba(243,240,234,0.025)_1px,transparent_1px,transparent_10px)]" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 h-px bg-primary/50" aria-hidden="true" />
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(13,13,13,0.72)_100%)]" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <p className="font-display text-2xl font-semibold uppercase tracking-tight text-text-primary sm:text-3xl">{dreamUniversity.shortName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [activeProject, setActiveProject] = useState(null);
  const [projectTrigger, setProjectTrigger] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  const openProject = (project, trigger) => {
    setProjectTrigger({ current: trigger });
    setActiveProject(project);
  };
  const closeProject = () => setActiveProject(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <ScrollProgress />
      <header className="sticky top-0 z-50 border-b border-subtle/60 bg-background/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a href="#home" className="font-display text-lg font-semibold tracking-tight text-text-primary transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
            Abid Atharmaja
          </a>
          <nav aria-label="Navigasi utama" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-subtle text-text-secondary transition-colors duration-200 hover:border-primary/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary md:hidden" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen((v) => !v)}>
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-200 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[5px] h-px w-4 bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 top-[10px] h-px w-4 bg-current transition-transform duration-200 ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
        {menuOpen ? (
          <nav id="mobile-nav" aria-label="Navigasi mobile" className="border-t border-subtle/60 bg-background md:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main id="home">
        <section aria-labelledby="hero-heading" className="px-6 pb-20 pt-20 sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end">
            <div className="max-w-4xl">
              <p className="hero-reveal text-sm tracking-[0.02em] text-text-secondary [animation-delay:40ms]">Portfolio / 2026</p>
              <h1 id="hero-heading" className="hero-reveal mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.92] tracking-tight text-balance text-text-primary uppercase [animation-delay:120ms] sm:text-7xl lg:text-[6.25rem]">
                Muhammad Abid <span className="text-primary">Atharmaja</span>
              </h1>
              <p className="hero-reveal mt-8 max-w-2xl text-base leading-7 text-text-secondary [animation-delay:220ms] sm:text-lg">
                Siswa RPL yang berfokus pada frontend, desain antarmuka, dan produk web yang rapi, jelas, dan bisa dipakai.
              </p>
              <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4 [animation-delay:320ms]">
                <a href="#work" className="inline-flex items-center border border-primary bg-primary px-6 py-3 text-sm font-medium text-background transition-colors duration-200 hover:bg-transparent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Lihat karya
                </a>
                <a href="#contact" className="inline-flex items-center border border-subtle px-6 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Hubungi saya
                </a>
              </div>
            </div>
            <div className="hero-reveal border-t border-subtle/70 pt-6 [animation-delay:420ms] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[13px] font-medium tracking-[0.02em] text-text-muted">Fokus saat ini</p>
              <p className="mt-4 max-w-sm text-base leading-7 text-text-secondary">
                Membangun pengalaman web yang fungsional, mudah dipahami, dan punya karakter visual yang kuat.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-text-muted">
                <span className="h-px w-10 bg-primary" aria-hidden="true" />
                <span>Frontend / UI Implementation</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Tentang</p>
                <TypedHeading as="h2" text="Proses di balik karya." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
              </div>
            </Reveal>
            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
              <Reveal delay={80}>
                <AboutPhoto src={aboutContent.photo.src} alt={aboutContent.photo.alt} />
              </Reveal>
              <div className="max-w-3xl">
                {aboutContent.paragraphs.map((paragraph, index) => (
                  <Reveal key={index} delay={120 + index * 70}>
                    <p className={`${index === 0 ? "" : "mt-5"} text-base leading-8 text-text-secondary sm:text-lg`}>{paragraph}</p>
                  </Reveal>
                ))}
                <Reveal delay={440}>
                  <div className="mt-8 border-l border-primary/60 pl-5">
                    <p className="text-base leading-8 text-text-primary">{aboutContent.closing}</p>
                    <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">?{aboutContent.quote}?</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="education-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Pendidikan</p>
                <TypedHeading as="h2" text="Perjalanan belajar yang membentuk arah saya." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary">Riwayat pendidikan dari dasar sampai fokus ke Rekayasa Perangkat Lunak.</p>
              </div>
            </Reveal>
            <EducationTimeline />
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Tech stack</p>
                <TypedHeading as="h2" text="Alat yang saya pakai untuk membangun." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary">Teknologi yang saya gunakan untuk merancang, membangun, dan mengembangkan produk web.</p>
              </div>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-px border border-subtle/60 bg-subtle/60 sm:grid-cols-3 lg:grid-cols-5">
              {techStack.map((tech, index) => (
                <li key={tech.name} className="bg-background">
                  <Reveal delay={index * 35} className="h-full">
                    <div className="group flex h-full min-h-[132px] flex-col justify-between bg-background px-5 py-5 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-surface/70">
                      <TechLogo slug={tech.slug} name={tech.name} />
                      <div className="mt-8">
                        <p className="font-display text-xl font-semibold tracking-tight text-text-primary">{tech.name}</p>
                        <p className="mt-2 text-[13px] leading-5 text-text-muted">{tech.note}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                  <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Karya pilihan</p>
                  <TypedHeading as="h2" text="Proyek yang sedang dan akan saya bangun." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                </div>
                <p className="max-w-sm text-sm leading-6 text-text-muted">Geser untuk melihat proyek lain. Klik kartu aktif untuk membaca detail.</p>
              </div>
            </Reveal>
            <ProjectCarousel onOpen={openProject} />
          </div>
        </section>

        {certificates.length > 0 ? (
          <section id="sertifikat" aria-labelledby="sertifikat-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <Reveal>
                <div className="max-w-3xl">
                  <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Sertifikat</p>
                  <TypedHeading as="h2" text="Bukti belajar dan pencapaian." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                  <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary">Sertifikat yang relevan dengan proses belajar dan pengembangan saya.</p>
                </div>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {certificates.map((cert, index) => (
                  <Reveal key={cert.id || index} delay={index * 70}>
                    <article className="cert-card flex h-full flex-col overflow-hidden">
                      <div className="relative aspect-[4/3] border-b border-subtle/60 bg-background">
                        {cert.image ? (
                          <Image src={cert.image} alt={cert.title || "Sertifikat"} fill className="object-cover" sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" />
                        ) : (
                          <div className="absolute inset-0 bg-[linear-gradient(160deg,#1a1a1a_0%,#111111_60%,#181512_100%)]" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-[12px] tracking-[0.04em] text-text-muted">{cert.issuer || "Penerbit"}</p>
                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary">{cert.title || "Judul sertifikat"}</h3>
                        <p className="mt-3 text-sm leading-6 text-text-secondary">{cert.year || "Tahun"}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <DreamUniversitySection />

        <section id="contact" aria-labelledby="contact-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
            <Reveal>
              <div>
                <p className="text-[13px] font-medium tracking-[0.02em] text-text-secondary">Kontak</p>
                <TypedHeading as="h2" text="Mari terhubung." className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="mt-5 max-w-xl text-base leading-7 text-text-secondary">Saya terbuka untuk diskusi, kolaborasi, atau kesempatan belajar baru.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="border-t border-subtle/70 pt-6 lg:pt-0">
                <div className="space-y-5">
                  <a href="mailto:work.abidathar@gmail.com" className="group block border-b border-subtle/60 pb-5 transition-colors duration-200 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    <p className="text-[12px] tracking-[0.06em] text-text-muted">Email</p>
                    <p className="mt-2 text-base text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-lg">work.abidathar@gmail.com</p>
                  </a>
                  <a href="https://github.com/MuhammadAbidAththar" target="_blank" rel="noreferrer noopener" className="group block border-b border-subtle/60 pb-5 transition-colors duration-200 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    <p className="text-[12px] tracking-[0.06em] text-text-muted">GitHub</p>
                    <p className="mt-2 text-base text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-lg">github.com/MuhammadAbidAththar</p>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-subtle/60 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-text-primary">Muhammad Abid Atharmaja</p>
            <p className="mt-2 text-sm text-text-muted">Frontend / UI-focused web portfolio</p>
          </div>
          <div className="flex items-center gap-5 text-sm text-text-secondary">
            <a href="mailto:work.abidathar@gmail.com" className="transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Email</a>
            <a href="https://github.com/MuhammadAbidAththar" target="_blank" rel="noreferrer noopener" className="transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">GitHub</a>
            <span className="text-text-muted">? 2026</span>
          </div>
        </div>
      </footer>

      {activeProject ? <ProjectModal project={activeProject} triggerRef={projectTrigger} onClose={closeProject} /> : null}
    </div>
  );
}
