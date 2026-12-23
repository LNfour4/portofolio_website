"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import SwordProgress, { buildSword } from "@/components/SwordProgress";
import { registerScrollFill, scheduleScrollFill } from "@/hooks/useScrollFill";
import { aboutContent } from "@/data/about";
import { dreamUniversity } from "@/data/dream";
import { education } from "@/data/education";
import { techStack } from "@/data/techStack";

function buildGmailComposeUrl(email, subject) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
}

const contactEmail = aboutContent.email;
const gmailComposeUrl = buildGmailComposeUrl(contactEmail, "Halo, saya melihat portofolio Anda");

let _scrollDir = "down";
let _scrollY = 0;
let _scrollDirInit = false;
let _scrollJumpUntil = 0;
function ensureScrollDir() {
  if (_scrollDirInit || typeof window === "undefined") return;
  _scrollDirInit = true;
  _scrollY = window.scrollY || 0;
  const onScroll = () => {
    const y = window.scrollY || 0;
    const delta = y - _scrollY;
    const vh = window.innerHeight || 1;
    if (Math.abs(delta) > 200) _scrollDir = delta > 0 ? "down" : "up";
    if (Math.abs(delta) > vh * 1.5) _scrollJumpUntil = performance.now() + 220;
    _scrollY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Tech Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Sertifikat", href: "#sertifikat" },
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

function TypedHeading({ as: Tag = "h2", text, className = "", id }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const chars = Array.from(el.querySelectorAll("[data-typed-char]"));
    if (chars.length === 0) return;

    let runId = 0;
    let raf = 0;
    let timeoutId = 0;
    let wasVisible = false;
    let state = "idle";
    let visibleCount = chars.length;

    const clearTimers = () => {
      if (raf) window.cancelAnimationFrame(raf);
      if (timeoutId) window.clearTimeout(timeoutId);
      raf = 0;
      timeoutId = 0;
    };

    const setCaret = (index) => {
      for (let i = 0; i < chars.length; i += 1) {
        if (i === index) chars[i].classList.add("is-caret");
        else chars[i].classList.remove("is-caret");
      }
    };

    const clearCaret = () => {
      for (let i = 0; i < chars.length; i += 1) chars[i].classList.remove("is-caret");
    };

    const applyCount = (count) => {
      visibleCount = count;
      for (let i = 0; i < chars.length; i += 1) {
        if (i < count) chars[i].classList.add("is-on");
        else chars[i].classList.remove("is-on");
      }
      if (state === "typing" && count > 0 && count <= chars.length) setCaret(count - 1);
      else clearCaret();
    };

    const setHidden = () => {
      clearTimers();
      state = "hidden";
      el.classList.add("typed-ready");
      el.classList.remove("typed-done");
      applyCount(0);
      clearCaret();
    };

    const setFull = () => {
      clearTimers();
      state = "done";
      el.classList.add("typed-ready", "typed-done");
      applyCount(chars.length);
      clearCaret();
    };

    const finishTyping = (currentRun) => {
      if (currentRun !== runId) return;
      clearTimers();
      state = "done";
      el.classList.add("typed-done");
      applyCount(chars.length);
      setCaret(chars.length - 1);
      timeoutId = window.setTimeout(() => {
        if (currentRun !== runId) return;
        clearCaret();
      }, 900);
    };

    const startTyping = (from = 0) => {
      const currentRun = ++runId;
      clearTimers();
      state = "typing";
      el.classList.add("typed-ready");
      el.classList.remove("typed-done");
      const total = chars.length;
      const startCount = Math.max(0, Math.min(from, total));
      applyCount(startCount);
      if (startCount >= total) {
        finishTyping(currentRun);
        return;
      }
      const remaining = total - startCount;
      const fullDuration = Math.min(1300, Math.max(650, total * 32));
      const duration = Math.max(120, (fullDuration * remaining) / total);
      let start = 0;
      const tick = (now) => {
        if (currentRun !== runId) return;
        if (!start) start = now;
        const t = Math.min(1, (now - start) / duration);
        const count = Math.min(total, startCount + Math.ceil(t * remaining));
        applyCount(count);
        if (t < 1) {
          raf = window.requestAnimationFrame(tick);
        } else {
          finishTyping(currentRun);
        }
      };
      raf = window.requestAnimationFrame(tick);
    };

    const startErasing = () => {
      const currentRun = ++runId;
      clearTimers();
      state = "erasing";
      el.classList.remove("typed-done");
      el.classList.add("typed-ready");
      const from = Math.max(0, Math.min(visibleCount, chars.length));
      if (from === 0) {
        setHidden();
        return;
      }
      const duration = Math.min(450, Math.max(260, from * 10));
      let start = 0;
      const tick = (now) => {
        if (currentRun !== runId) return;
        if (!start) start = now;
        const t = Math.min(1, (now - start) / duration);
        const count = Math.max(0, Math.ceil((1 - t) * from));
        applyCount(count);
        if (t < 1) {
          raf = window.requestAnimationFrame(tick);
        } else {
          setHidden();
        }
      };
      raf = window.requestAnimationFrame(tick);
    };

    const onEnter = () => {
      if (wasVisible) return;
      wasVisible = true;
      if (state === "typing" || state === "done") return;
      if (state === "erasing") {
        startTyping(visibleCount);
        return;
      }
      startTyping(0);
    };

    const onLeave = () => {
      if (!wasVisible) return;
      wasVisible = false;
      if (state === "typing") {
        runId += 1;
        setHidden();
        return;
      }
      if (state === "done" || state === "erasing") startErasing();
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const ratio = entry.intersectionRatio;
        if (entry.isIntersecting && ratio >= 0.2) {
          onEnter();
        } else if (!entry.isIntersecting || ratio <= 0.05) {
          onLeave();
        }
      });
    }, { threshold: [0, 0.05, 0.2, 0.45], rootMargin: "0px 0px -5% 0px" });

    const arm = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const inView = rect.top < vh * 0.95 && rect.bottom > vh * 0.05;
      if (inView) {
        setHidden();
      } else {
        setHidden();
      }
      observer.observe(el);
      if (inView) {
        wasVisible = true;
        startTyping(0);
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!el.isConnected) return;
        arm();
      });
    } else {
      arm();
    }

    return () => {
      runId += 1;
      clearTimers();
      observer.disconnect();
      clearCaret();
      el.classList.remove("typed-ready", "typed-done");
      for (let i = 0; i < chars.length; i += 1) chars[i].classList.remove("is-on");
    };
  }, [text]);

  const tokens = text.match(/\S+\s*/g) || [text];
  let charIndex = -1;
// animasi ketikz //
  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      <span className="typed-wrap" aria-hidden="true">
        {tokens.map((token, tokenIndex) => {
          const isSpaceOnly = /^\s+$/.test(token);
          if (isSpaceOnly) {
            return Array.from(token).map((ch, i) => {
              charIndex += 1;
              return (
                <span key={`s-${tokenIndex}-${i}`} className="typed-char typed-space" data-typed-char style={{ "--ci": charIndex }}>
                  {ch}
                </span>
              );
            });
          }
          const parts = token.match(/^(\S+)(\s*)$/);
          const word = parts ? parts[1] : token;
          const trail = parts ? parts[2] : "";
          return (
            <span key={`t-${tokenIndex}`} className="typed-token">
              <span className="typed-word">
                {Array.from(word).map((ch, i) => {
                  charIndex += 1;
                  return (
                    <span key={`c-${tokenIndex}-${i}`} className="typed-char" data-typed-char style={{ "--ci": charIndex }}>
                      {ch}
                    </span>
                  );
                })}
              </span>
              {Array.from(trail).map((ch, i) => {
                charIndex += 1;
                return (
                  <span key={`sp-${tokenIndex}-${i}`} className="typed-char typed-space" data-typed-char style={{ "--ci": charIndex }}>
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

function Reveal({ as: Tag = "div", className = "", children, delay = 0, y = 48, x = 0, enterRatio = 0.2, instantOnJump = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureScrollDir();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    let raf = 0;

    const show = (fromDir, instant = false) => {
      const d = fromDir || _scrollDir;
      const enterY = d === "up" ? -Math.abs(y) : Math.abs(y);
      const enterX = d === "up" ? -Math.abs(x) : Math.abs(x);
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty("--reveal-y", `${instant ? 0 : enterY}px`);
      el.style.setProperty("--reveal-x", `${instant ? 0 : enterX}px`);
      el.style.transitionDelay = instant ? "0ms" : `${delay}ms`;
      el.classList.add("reveal-ready");
      el.classList.remove("is-leaving");
      if (instant) {
        el.classList.add("reveal-instant");
        el.classList.add("is-visible");
        raf = window.requestAnimationFrame(() => { el.classList.remove("reveal-instant"); });
        return;
      }
      el.classList.remove("reveal-instant");
      raf = window.requestAnimationFrame(() => {
        el.classList.add("is-visible");
      });
    };

    const hide = (leaveDir) => {
      if (!el.classList.contains("reveal-ready")) return;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      const d = leaveDir || _scrollDir;
      const exitY = d === "down" ? -28 : 28;
      el.style.setProperty("--reveal-y", `${exitY}px`);
      el.style.setProperty("--reveal-x", "0px");
      el.style.transitionDelay = "0ms";
      el.classList.remove("reveal-instant");
      el.classList.remove("is-visible");
      el.classList.add("is-leaving");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!el.classList.contains("reveal-ready")) {
            const rect = entry.boundingClientRect;
            const vh = window.innerHeight || 1;
            const inView = rect.top < vh * 0.98 && rect.bottom > vh * 0.02;
            if (!inView) {
              el.style.setProperty("--reveal-y", `${Math.abs(y)}px`);
              el.style.setProperty("--reveal-x", `${Math.abs(x)}px`);
              el.style.transitionDelay = `${delay}ms`;
              el.classList.add("reveal-ready");
            } else {
              return;
            }
          }
          const ratio = entry.intersectionRatio;
          const rect = entry.boundingClientRect;
          const vh = window.innerHeight || 1;
          const jumped = instantOnJump && performance.now() < _scrollJumpUntil;
          const centered = rect.top <= vh * 0.25 && rect.bottom >= vh * 0.75;
          const skipped = _scrollDir === "up" ? rect.top >= vh : rect.bottom <= 0;
          if (jumped && skipped) {
            show(_scrollDir, true);
            return;
          }
          if (entry.isIntersecting && ratio >= enterRatio) {
            show(_scrollDir, jumped || (instantOnJump && centered));
          } else if (!entry.isIntersecting || ratio <= 0.05) {
            if (rect.bottom <= 0) hide("down");
            else if (rect.top >= vh) hide("up");
            else if (instantOnJump) hide(_scrollDir);
          }
        });
      },
      { threshold: [0, 0.05, enterRatio, 0.4], rootMargin: "0px 0px -2% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
      el.style.transitionDelay = "";
      el.classList.remove("reveal-instant");
    };
  }, [delay, y, x, enterRatio, instantOnJump]);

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

function shortestDelta(delta, total) {
  if (total <= 0) return 0;
  let d = ((delta % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

function ProjectCarousel({ onOpen, projects }) {
  const total = projects.length;
  const [navReady, setNavReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const regionRef = useRef(null);
  const stageRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const dialRef = useRef(null);
  const countRef = useRef(null);
  const titleRef = useRef(null);
  const liveRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  const stateRef = useRef({
    pos: 0,
    target: 0,
    raf: 0,
    step: 240,
    dragging: false,
    pointerId: null,
    startX: 0,
    startPos: 0,
    lastX: 0,
    suppressClick: false,
    activeIndex: 0,
  });

  const setUiActive = useCallback((index) => {
    const st = stateRef.current;
    if (st.activeIndex === index) return;
    st.activeIndex = index;
    const pad = String(index + 1).padStart(2, "0");
    if (countRef.current) countRef.current.textContent = pad;
    if (titleRef.current) titleRef.current.textContent = projects[index]?.title || "";
    if (liveRef.current) liveRef.current.textContent = `Proyek ${index + 1} dari ${total}`;
  }, [total, projects]);

  const applyLayout = useCallback((posValue) => {
    const st = stateRef.current;
    const n = total;
    const step = st.step;
    for (let i = 0; i < n; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const d = shortestDelta(i - posValue, n);
      const ad = Math.abs(d);
      const clamped = Math.max(-2, Math.min(2, d));
      const tx = clamped * step;
      const tz = ad < 0.001 ? 0 : ad <= 1 ? -Math.min(ad, 1) * 180 : -180 - (Math.min(ad, 2) - 1) * 160;
      const ry = -clamped * 34;
      const sc = ad < 0.001 ? 1 : ad <= 1 ? 1 - Math.min(ad, 1) * 0.18 : 0.82 - (Math.min(ad, 2) - 1) * 0.14;
      const opacity = ad < 0.001 ? 1 : ad <= 1 ? 1 - Math.min(ad, 1) * 0.45 : Math.max(0, 0.2 - (Math.min(ad, 2) - 1) * 0.2);
      const zIndex = ad < 0.5 ? 30 : ad < 1.5 ? 20 : 10;
      const pe = ad > 1.6 ? "none" : "auto";
      const blur = ad < 0.001 ? 0 : ad <= 1 ? ad * 0.25 : 0.45;
      const sat = ad < 0.001 ? 1 : Math.max(0.2, 1 - ad * 0.35);
      const bright = ad < 0.001 ? 1 : Math.max(0.5, 1 - ad * 0.22);
      el.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = pe;
      el.style.filter = ad < 0.001 ? "none" : `saturate(${sat}) brightness(${bright}) blur(${blur}px)`;
      const isActive = Math.abs(d) < 0.5;
      el.setAttribute("aria-hidden", ad > 1.6 ? "true" : "false");
      const btn = el.querySelector("[data-card-trigger]");
      if (btn) {
        btn.tabIndex = isActive ? 0 : -1;
        btn.setAttribute("aria-current", isActive ? "true" : "false");
      }
    }
    if (dialRef.current) {
      dialRef.current.style.transform = `rotate(${-posValue * (360 / n)}deg)`;
    }
    setUiActive(((Math.round(posValue) % n) + n) % n);
  }, [setUiActive, total]);

  const stopRaf = useCallback(() => {
    const st = stateRef.current;
    if (st.raf) window.cancelAnimationFrame(st.raf);
    st.raf = 0;
  }, []);

  const animate = useCallback(() => {
    const st = stateRef.current;
    const tick = () => {
      const s = stateRef.current;
      const diff = s.target - s.pos;
      if (Math.abs(diff) < 0.002) {
        s.pos = s.target;
        applyLayout(s.pos);
        s.raf = 0;
        return;
      }
      s.pos += diff * 0.18;
      applyLayout(s.pos);
      s.raf = window.requestAnimationFrame(tick);
    };
    if (!st.raf) st.raf = window.requestAnimationFrame(tick);
  }, [applyLayout]);

  const snapOrAnimate = useCallback((immediate) => {
    const st = stateRef.current;
    if (immediate) {
      stopRaf();
      st.pos = st.target;
      applyLayout(st.pos);
      return;
    }
    animate();
  }, [animate, applyLayout, stopRaf]);

  const moveTo = useCallback((nextTarget, immediate) => {
    const st = stateRef.current;
    const maxAhead = 3;
    const clamped = Math.max(st.pos - maxAhead, Math.min(st.pos + maxAhead, nextTarget));
    st.target = clamped;
    snapOrAnimate(immediate);
  }, [snapOrAnimate]);

  const goPrev = useCallback(() => { if (total < 2) return; moveTo(stateRef.current.target - 1, window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, [moveTo, total]);
  const goNext = useCallback(() => { if (total < 2) return; moveTo(stateRef.current.target + 1, window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, [moveTo, total]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const w = stage.clientWidth || 1;
      const step = Math.max(120, Math.min(w * 0.34, 280));
      stateRef.current.step = step;
      applyLayout(stateRef.current.pos);
    };
    measure();
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => measure());
      ro.observe(stage);
    } else {
      window.addEventListener("resize", measure);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", measure);
    };
  }, [applyLayout]);

  useEffect(() => {
    if (reduceMotion) return;
    const el = regionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) setNavReady(true);
        else if (!entry.isIntersecting || entry.intersectionRatio <= 0.05) setNavReady(false);
      });
    }, { threshold: [0, 0.05, 0.2], rootMargin: "0px 0px -2% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stopRaf();
      else if (Math.abs(stateRef.current.target - stateRef.current.pos) > 0.002) animate();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stopRaf();
    };
  }, [animate, stopRaf]);

  useEffect(() => {
    applyLayout(stateRef.current.pos);
  }, [applyLayout]);

  const moveToIndex = useCallback((index, immediate) => {
    if (total < 1) return;
    const st = stateRef.current;
    const base = Math.round(st.pos);
    const currentIndex = ((base % total) + total) % total;
    const delta = shortestDelta(index - currentIndex, total);
    moveTo(base + delta, immediate);
  }, [moveTo, total]);

  const handleKeyDown = (event) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (event.key === "ArrowLeft") { event.preventDefault(); moveTo(stateRef.current.target - 1, reduce); }
    if (event.key === "ArrowRight") { event.preventDefault(); moveTo(stateRef.current.target + 1, reduce); }
    if (event.key === "Home") { event.preventDefault(); moveToIndex(0, reduce); }
    if (event.key === "End") { event.preventDefault(); moveToIndex(total - 1, reduce); }
  };

  const onPointerDown = (event) => {
    if (total < 2) return;
    if (event.target.closest("button, a, [data-card-trigger='true']")) return;
    const st = stateRef.current;
    st.pointerId = event.pointerId;
    st.startX = event.clientX;
    st.lastX = event.clientX;
    st.startPos = st.pos;
    st.dragging = false;
    st.suppressClick = false;
  };
  const onPointerMove = (event) => {
    const st = stateRef.current;
    if (st.pointerId !== event.pointerId) return;
    const dx = event.clientX - st.startX;
    st.lastX = event.clientX;
    if (!st.dragging && Math.abs(dx) > 6) {
      st.dragging = true;
      st.suppressClick = true;
      setIsDragging(true);
      stopRaf();
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    if (st.dragging) {
      event.preventDefault();
      const step = st.step || 240;
      st.pos = st.startPos - dx / step;
      st.target = st.pos;
      applyLayout(st.pos);
    }
  };
  const endDrag = (event) => {
    const st = stateRef.current;
    if (st.pointerId !== event.pointerId) return;
    const dx = st.lastX - st.startX;
    const wasDragging = st.dragging;
    if (wasDragging) event.currentTarget.releasePointerCapture?.(event.pointerId);
    st.pointerId = null;
    st.dragging = false;
    setIsDragging(false);
    if (wasDragging) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const step = st.step || 240;
      const moved = st.startPos - dx / step;
      let next = Math.round(moved);
      const base = Math.round(st.startPos);
      if (dx <= -step * 0.18) next = Math.max(next, base + 1);
      else if (dx >= step * 0.18) next = Math.min(next, base - 1);
      next = Math.max(base - 1, Math.min(base + 1, next));
      st.target = next;
      snapOrAnimate(reduce);
      window.setTimeout(() => { st.suppressClick = false; }, 0);
    } else {
      st.suppressClick = false;
    }
  };
  const handleRegionClickCapture = (event) => {
    if (stateRef.current.suppressClick) { event.preventDefault(); event.stopPropagation(); stateRef.current.suppressClick = false; }
  };

  const handleCardClick = (project, index, event) => {
    const st = stateRef.current;
    const d = Math.abs(shortestDelta(index - st.pos, total));
    if (d > 0.5) { event.preventDefault(); moveTo(Math.round(st.pos) + shortestDelta(index - Math.round(st.pos), total), window.matchMedia("(prefers-reduced-motion: reduce)").matches); return; }
    triggerRef.current = event.currentTarget;
    onOpen(project, event.currentTarget);
  };

  if (total === 0) return <ProjectEmptyState />;

  const padTotal = String(total).padStart(2, "0");

  return (
    <div ref={regionRef} className="mt-8 outline-none" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Carousel proyek" onKeyDown={handleKeyDown}>
      <p ref={liveRef} className="sr-only" aria-live="polite">Proyek 1 dari {total}</p>
      <div className="relative mx-auto w-full max-w-6xl overflow-visible">
        <button type="button" data-carousel-nav="prev" onClick={goPrev} aria-label="Proyek sebelumnya" disabled={total < 2} className={`carousel-nav carousel-nav-prev group absolute top-1/2 left-2 z-40 inline-flex h-12 w-12 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,background-color,opacity] duration-300 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.96] disabled:opacity-40 sm:left-3 lg:left-4 ${reduceMotion || navReady ? "translate-x-0 -translate-y-1/2 opacity-100" : "-translate-x-4 -translate-y-1/2 opacity-0"}`}>
          <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="carousel-chevron transition-transform duration-150 group-active:-translate-x-0.5" style={{ transform: "rotate(90deg)" }}>
            <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </button>

        <div ref={stageRef} className={`carousel-stage relative mx-auto h-[420px] w-full max-w-6xl select-none overflow-clip sm:h-[470px] lg:h-[500px] ${isDragging ? "cursor-grabbing" : "cursor-grab"}`} style={{ touchAction: "pan-y" }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onClickCapture={handleRegionClickCapture}>
          {projects.map((project, index) => (
            <div key={project.slug} ref={(el) => { itemRefs.current[index] = el; }} className="carousel-item" aria-hidden="true">
              <button type="button" data-card-trigger="true" tabIndex={-1} aria-label={`Buka detail proyek ${project.title}`} onClick={(event) => handleCardClick(project, index, event)} className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                <ProjectFolder project={project} />
              </button>
            </div>
          ))}
        </div>

        <button type="button" data-carousel-nav="next" onClick={goNext} aria-label="Proyek berikutnya" disabled={total < 2} className={`carousel-nav carousel-nav-next group absolute top-1/2 right-2 z-40 inline-flex h-12 w-12 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,background-color,opacity] duration-300 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.96] disabled:opacity-40 sm:right-3 lg:right-4 ${reduceMotion || navReady ? "translate-x-0 -translate-y-1/2 opacity-100" : "translate-x-4 -translate-y-1/2 opacity-0"}`}>
          <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="carousel-chevron transition-transform duration-150 group-active:translate-x-0.5" style={{ transform: "rotate(-90deg)" }}>
            <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </button>
      </div>

      <div className="mx-auto mt-2 flex max-w-6xl items-end justify-between gap-6 border-t border-subtle/60 pt-4">
        <div className="flex min-w-0 items-end gap-5 sm:gap-7">
          <div className="flex items-end gap-2 font-display uppercase leading-none">
            <span ref={countRef} className="text-[2.5rem] font-semibold tracking-tight text-primary sm:text-5xl">01</span>
            <span className="pb-1 text-sm tracking-[0.18em] text-text-muted">/ {padTotal}</span>
          </div>
          <p ref={titleRef} className="hidden min-w-0 truncate pb-1 text-sm text-text-secondary sm:block">{projects[0]?.title}</p>
        </div>
        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" aria-hidden="true">
          <svg ref={dialRef} viewBox="0 0 120 120" className="h-full w-full" style={{ transform: "rotate(0deg)", willChange: "transform" }}>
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
              return <line key={project.slug} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" className="text-primary/60" strokeWidth="1.4" strokeLinecap="square" />;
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
  const hasPhoto = Boolean(src) && src !== "/about/abid.jpg";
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
      {hasPhoto ? (
        <Image src={src} alt={alt} fill className="object-cover grayscale saturate-0 contrast-[1.05]" sizes="(min-width: 1024px) 32vw, 92vw" />
      ) : (
        <div className="absolute inset-0 flex items-end bg-[linear-gradient(160deg,#1b1b1b_0%,#111111_55%,#171310_100%)] p-6">
          <div aria-label={alt} role="img">
            <p className="text-[12px] tracking-[0.08em] text-text-muted">Foto profil</p>
            <p className="mt-2 text-sm leading-6 text-text-secondary">Foto akan ditampilkan saat aset tersedia.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function TechLogo({ logo, name }) {
  return (
    <span className="flex h-12 w-12 items-center justify-center" aria-hidden="true">
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        unoptimized
        className="tech-logo h-11 w-11 object-contain transition-transform duration-200 ease-out"
      />
    </span>
  );
}

function EducationTimeline() {
  const timelineRef = useRef(null);
  const dotRefs = useRef([]);
  const reduceMotion = usePrefersReducedMotion();
  const [swordScale, setSwordScale] = useState(0.8);
  const [swordHeight, setSwordHeight] = useState(560);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const pickScale = () => (window.innerWidth < 640 ? 0.8 : 1);
    const apply = () => setSwordScale(pickScale());
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const dots = dotRefs.current;
    const geom = buildSword(swordScale, 120);
    const tipReserve = Math.max(geom.tipH * 0.72, 24 * swordScale);
    const state = {
      topAbs: 0,
      swordH: Math.max(geom.H, 160),
      dotY: dots.map(() => 0),
      fillDisplay: 1,
      lit: dots.map(() => false),
      ro: null,
      resizeTimer: 0,
      lastProgress: -1,
    };

    const measure = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const rect = timeline.getBoundingClientRect();
      state.topAbs = rect.top + scrollY;
      state.dotY = dots.map((dot) => {
        if (!dot) return 0;
        const r = dot.getBoundingClientRect();
        return (r.top + scrollY) - state.topAbs + r.height / 2;
      });
      const h = Math.max(1, rect.height);
      const lastDotY = state.dotY.length ? state.dotY[state.dotY.length - 1] : h;
      const nextSwordH = Math.max(buildSword(swordScale, 120).H, h, lastDotY + tipReserve);
      state.swordH = nextSwordH;
      setSwordHeight((prev) => (Math.abs(prev - nextSwordH) > 0.5 ? nextSwordH : prev));
      return nextSwordH;
    };

    const syncDots = () => {
      state.dotY.forEach((dotY, index) => {
        const nextLit = state.fillDisplay >= dotY;
        if (state.lit[index] === nextLit) return;
        state.lit[index] = nextLit;
        const dot = dots[index];
        if (dot) dot.classList.toggle("is-lit", nextLit);
      });
    };

    const setProgressIfNeeded = (next) => {
      if (Math.abs(state.lastProgress - next) < 0.001) return;
      state.lastProgress = next;
      setProgress(next);
    };

    const computeTarget = (vh, scrollY) => {
      const top = state.topAbs - scrollY;
      return Math.max(0, Math.min(state.swordH, vh * 0.6 - top));
    };

    measure();
    const vh0 = window.innerHeight || 1;
    const sy0 = window.scrollY || window.pageYOffset || 0;
    state.fillDisplay = computeTarget(vh0, sy0);
    syncDots();
    setProgressIfNeeded(Math.max(0, Math.min(1, state.fillDisplay / Math.max(1, state.swordH))));

    const item = {
      update: (vh, scrollY) => {
        const target = computeTarget(vh, scrollY);
        const diff = target - state.fillDisplay;
        const jump = Math.abs(diff) > vh * 1.5;
        if (jump || Math.abs(diff) < 0.5) state.fillDisplay = target;
        else state.fillDisplay += diff * 0.2;
        syncDots();
        const next = Math.max(0, Math.min(1, state.fillDisplay / Math.max(1, state.swordH)));
        setProgressIfNeeded(next);
        return Math.abs(target - state.fillDisplay) >= 0.5;
      },
    };

    const unregister = registerScrollFill(item);

    const onResize = () => {
      window.clearTimeout(state.resizeTimer);
      state.resizeTimer = window.setTimeout(() => {
        measure();
        scheduleScrollFill();
      }, 80);
    };

    if (typeof ResizeObserver !== "undefined") {
      state.ro = new ResizeObserver(onResize);
      state.ro.observe(timeline);
    } else {
      window.addEventListener("resize", onResize);
    }
    const onFonts = () => { measure(); scheduleScrollFill(); };
    if (document.fonts?.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(onFonts).catch(() => {});
    }

    return () => {
      unregister();
      window.clearTimeout(state.resizeTimer);
      state.ro?.disconnect();
      if (typeof ResizeObserver === "undefined") window.removeEventListener("resize", onResize);
      dots.forEach((dot) => dot?.classList.remove("is-lit"));
    };
  }, [swordScale]);

  const geom = buildSword(swordScale, swordHeight);
  const railW = geom.W;
  const dotLeft = geom.cx - 7;

  return (
    <div className="relative mt-8" ref={timelineRef}>
      <div className="relative" style={{ paddingLeft: railW + 18 }}>
        <div className="absolute left-0 top-0 overflow-visible" style={{ width: railW, height: swordHeight }} aria-hidden="true">
          <SwordProgress
            progress={reduceMotion ? 1 : progress}
            height={swordHeight}
            scale={swordScale}
            glowRadius={140}
            glowMaxOpacity={0.55}
            glowOffsetX={-Math.round(10 * swordScale)}
            glowOffsetY={0}
            debugName="education"
          />
        </div>
        <ol className="relative z-[3] space-y-8 sm:space-y-10">
          {education.map((item, index) => {
            const isCurrent = Boolean(item.current);
            let bodyIndex = 0;
            const bodyClass = () => `timeline-body timeline-body-${bodyIndex++}`;
            return (
              <Reveal
                as="li"
                key={item.id}
                delay={index * 90}
                y={28}
                enterRatio={0.25}
                instantOnJump
                className="timeline-item relative"
                style={{ paddingLeft: 18 }}
              >
                <span
                  ref={(el) => { dotRefs.current[index] = el; }}
                  className={`timeline-dot absolute top-1.5 inline-flex h-3.5 w-3.5 rounded-full border border-subtle bg-background ${isCurrent ? "is-current" : ""}`}
                  style={{ left: -( (railW + 18) - dotLeft ) }}
                  aria-hidden="true"
                >
                  <span className="m-auto h-1.5 w-1.5 rounded-full bg-subtle" />
                </span>
                <div className="grid gap-2 sm:grid-cols-[minmax(0,120px)_minmax(0,1fr)] sm:gap-6">
                  <p className="timeline-period pt-0.5 text-[12px] tracking-[0.06em] text-text-muted">{item.period || " "}</p>
                  <div>
                    <h3 className="timeline-title mt-1 font-display text-2xl font-semibold tracking-tight text-primary sm:text-[2rem]">{item.name}</h3>
                    {item.major ? <p className={`${bodyClass()} mt-3 text-sm leading-6 text-text-secondary`}>{item.major}</p> : null}
                    {Array.isArray(item.lines) ? (
                      <div className={`${bodyClass()} mt-3 max-w-3xl space-y-1`}>
                        {item.lines.map((line) => (
                          <p key={line} className="text-sm leading-7 text-text-secondary sm:text-base">{line}</p>
                        ))}
                      </div>
                    ) : null}
                    {item.detail ? <p className={`${bodyClass()} mt-3 max-w-3xl text-sm leading-7 text-text-secondary sm:text-base`}>{item.detail}</p> : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function AboutClosing() {
  const wrapRef = useRef(null);
  const [height, setHeight] = useState(180);
  const [progress, setProgress] = useState(1);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const h = Math.max(120, Math.ceil(el.getBoundingClientRect().height));
      setHeight((prev) => (Math.abs(prev - h) > 0.5 ? h : prev));
      return h;
    };
    const compute = (vh) => {
      const rect = el.getBoundingClientRect();
      const h = Math.max(120, rect.height);
      const start = vh * 0.85;
      const end = vh * 0.55 - h;
      const range = start - end;
      const t = range === 0 ? 1 : (start - rect.top) / range;
      return Math.max(0, Math.min(1, t));
    };
    measure();
    const item = {
      update: (vh) => {
        measure();
        const next = compute(vh);
        setProgress((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
        return false;
      },
    };
    const unregister = registerScrollFill(item);
    scheduleScrollFill();
    let ro;
    const onResize = () => { measure(); scheduleScrollFill(); };
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(onResize);
      ro.observe(el);
    } else {
      window.addEventListener("resize", onResize);
    }
    return () => {
      unregister();
      ro?.disconnect();
      if (typeof ResizeObserver === "undefined") window.removeEventListener("resize", onResize);
    };
  }, []);

  const scale = 0.55;
  const geom = buildSword(scale, height);

  return (
    <Reveal delay={440}>
      <div className="mt-8 flex items-stretch gap-4 sm:gap-5">
        <div className="relative shrink-0 overflow-visible" style={{ width: geom.W, minHeight: height }} aria-hidden="true">
          <div className="absolute left-0 top-0">
            <SwordProgress
              progress={reduceMotion ? 1 : progress}
              height={height}
              scale={scale}
              glowRadius={70}
              glowMaxOpacity={0.45}
              glowOffsetX={-6}
              glowOffsetY={0}
              debugName="about"
              showSun
            />
          </div>
        </div>
        <div ref={wrapRef} className="relative z-[3] min-w-0 flex-1 py-1">
          <p className="text-base leading-8 text-text-primary">{aboutContent.closing}</p>
          <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">&ldquo;{aboutContent.quote}&rdquo;</p>
        </div>
      </div>
    </Reveal>
  );
}

function hasCertificateImages(cert) {
  return Array.isArray(cert?.images) && cert.images.some((img) => img && typeof img.src === "string" && img.src.trim());
}

function CertificateLightbox({ cert, certIndex, total, onClose, triggerRef }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const closeTimerRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const images = Array.isArray(cert?.images)
    ? cert.images.filter((img) => img && typeof img.src === "string" && img.src.trim())
    : [];
  const count = images.length;
  const current = images[imageIndex] || images[0];
  const meta = [cert?.title, cert?.issuer, cert?.year]
    .map((value) => (typeof value === "string" ? value.trim() : ""))
    .filter(Boolean);

  const requestClose = useCallback(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      onClose();
      return;
    }
    setVisible(false);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => onClose(), 160);
  }, [onClose]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollBar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollBar > 0) document.body.style.paddingRight = `${scrollBar}px`;

    const triggerNode = triggerRef?.current || null;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }
      if (event.key === "ArrowRight" && count > 1) {
        event.preventDefault();
        setImageIndex((index) => Math.min(count - 1, index + 1));
        return;
      }
      if (event.key === "ArrowLeft" && count > 1) {
        event.preventDefault();
        setImageIndex((index) => Math.max(0, index - 1));
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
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
      window.clearTimeout(closeTimerRef.current);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      window.removeEventListener("keydown", handleKeyDown);
      if (triggerNode) triggerNode.focus();
    };
  }, [count, requestClose, triggerRef]);

  if (!cert || !current) return null;

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-background/85 p-4 transition-opacity duration-200 motion-reduce:transition-none sm:p-6 ${visible ? "opacity-100" : "opacity-0"}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau sertifikat ${certIndex + 1} dari ${total}`}
      onMouseDown={(event) => { if (event.target === event.currentTarget) requestClose(); }}
    >
      <div
        ref={dialogRef}
        className={`relative w-full max-w-6xl transition-[opacity,transform] duration-[220ms] motion-reduce:transition-none motion-reduce:transform-none ${visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
      >
        <div className="flex justify-end border border-b-0 border-subtle bg-surface/95 px-3 py-2">
          <button
            ref={closeRef}
            type="button"
            aria-label="Tutup pratinjau sertifikat"
            onClick={requestClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-subtle text-text-secondary transition-[transform,border-color,color] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.96]"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
            </svg>
          </button>
        </div>
        <div className="relative border border-subtle bg-[#111111]">
          <div className="relative mx-auto flex min-h-[50vh] max-h-[78vh] w-full items-center justify-center p-3 sm:p-5">
            <div className="relative h-[min(78vh,72vw)] max-h-[78vh] w-full max-w-[92vw]">
              <Image
                src={current.src}
                alt={current.alt || cert.title || `Sertifikat ${certIndex + 1}`}
                fill
                className="object-contain"
                sizes="92vw"
                draggable={false}
              />
            </div>
          </div>
          {count > 1 ? (
            <>
              <button
                type="button"
                aria-label="Gambar sertifikat sebelumnya"
                onClick={() => setImageIndex((index) => Math.max(0, index - 1))}
                disabled={imageIndex === 0}
                className="cert-lightbox-nav group absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,opacity] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.96] disabled:opacity-35 sm:left-4"
              >
                <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="transition-transform duration-150 group-active:-translate-x-0.5" style={{ transform: "rotate(90deg)" }}>
                  <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Gambar sertifikat berikutnya"
                onClick={() => setImageIndex((index) => Math.min(count - 1, index + 1))}
                disabled={imageIndex === count - 1}
                className="cert-lightbox-nav group absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,opacity] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.96] disabled:opacity-35 sm:right-4"
              >
                <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="transition-transform duration-150 group-active:translate-x-0.5" style={{ transform: "rotate(-90deg)" }}>
                  <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
                </svg>
              </button>
              <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 border border-subtle/70 bg-background/80 px-3 py-1 text-[12px] tracking-[0.06em] text-text-secondary">
                {imageIndex + 1} / {count}
              </p>
            </>
          ) : null}
        </div>
        {meta.length > 0 ? (
          <p className="border-x border-b border-subtle bg-surface/95 px-4 py-3 text-[12px] leading-6 tracking-[0.03em] text-text-muted sm:px-5">
            {meta.join(" · ")}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function CertificateCarousel({ certificates }) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const dragRef = useRef({ active: false, pointerId: null, startX: 0, startY: 0, startScroll: 0, captured: false, suppressClick: false });
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const lightboxTriggerRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const total = certificates.length;

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    const first = cardRefs.current[0];
    const second = cardRefs.current[1];
    if (!track || !first) return track ? track.clientWidth * 0.8 : 320;
    if (second) return Math.max(1, second.offsetLeft - first.offsetLeft);
    return Math.max(1, first.getBoundingClientRect().width);
  }, []);

  const updateState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = track.scrollLeft;
    setCanPrev(left > 8);
    setCanNext(left < max - 8);

    const cards = cardRefs.current.filter(Boolean);
    if (cards.length === 0) return;
    const trackLeft = track.getBoundingClientRect().left;
    let nearest = 0;
    let nearestDist = Infinity;
    cards.forEach((card, index) => {
      const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = index;
      }
    });
    setActiveIndex(nearest);
  }, []);

  useEffect(() => {
    updateState();
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateState();
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateState]);

  const scrollToIndex = useCallback((index) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = Math.min(max, Math.max(0, card.offsetLeft - track.offsetLeft));
    track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }, [reduceMotion]);

  const goPrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: Math.max(0, track.scrollLeft - getStep()),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [getStep, reduceMotion]);

  const goNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollTo({
      left: Math.min(max, track.scrollLeft + getStep()),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [getStep, reduceMotion]);

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest('button[data-cert-nav], button[data-cert-dot], a')) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScroll: track.scrollLeft,
      captured: false,
      suppressClick: false,
    };
    setIsDragging(false);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.captured) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dx) <= Math.abs(dy)) return;
      drag.captured = true;
      setIsDragging(true);
      try { track.setPointerCapture(event.pointerId); } catch {}
    }
    track.scrollLeft = drag.startScroll - dx;
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    if (drag.captured && track) {
      try { track.releasePointerCapture(event.pointerId); } catch {}
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length > 0) {
        const trackLeft = track.getBoundingClientRect().left;
        let nearest = 0;
        let nearestDist = Infinity;
        cards.forEach((card, index) => {
          const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearest = index;
          }
        });
        const max = Math.max(0, track.scrollWidth - track.clientWidth);
        const left = Math.min(max, Math.max(0, cards[nearest].offsetLeft - track.offsetLeft));
        track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
      }
      drag.suppressClick = true;
      window.setTimeout(() => { dragRef.current.suppressClick = false; }, 0);
    }
    dragRef.current.active = false;
    dragRef.current.captured = false;
    dragRef.current.pointerId = null;
    setIsDragging(false);
  };

  const onTrackClickCapture = (event) => {
    if (!dragRef.current.suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.suppressClick = false;
  };

  const onTrackKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(total - 1);
    }
  };

  const openLightbox = (cert, index, triggerNode) => {
    if (!hasCertificateImages(cert)) return;
    lightboxTriggerRef.current = triggerNode;
    setLightbox({ cert, index });
  };

  return (
    <div className="mt-10" data-cert-carousel>
      <div className="relative select-none">
        <button
          type="button"
          data-cert-nav
          aria-label="Sertifikat sebelumnya"
          onClick={goPrev}
          disabled={!canPrev}
          className="cert-nav group absolute left-0 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,opacity] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.96] disabled:opacity-35 sm:-left-2 lg:-left-5"
        >
          <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="transition-transform duration-150 group-active:-translate-x-0.5" style={{ transform: "rotate(90deg)" }}>
            <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </button>

        <div className="overflow-hidden px-8 sm:px-10 lg:px-12">
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Sertifikat"
            tabIndex={0}
            onKeyDown={onTrackKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onTrackClickCapture}
            className={`cert-track flex gap-4 overflow-x-auto pb-3 pt-1 outline-none scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-1 focus-visible:ring-primary ${isDragging ? "cursor-grabbing snap-none !scroll-auto" : "cursor-grab"}`}
            style={{ touchAction: "pan-y" }}
          >
            {certificates.map((cert, index) => {
              const images = Array.isArray(cert?.images)
                ? cert.images.filter((img) => img && typeof img.src === "string" && img.src.trim())
                : [];
              const hasImages = images.length > 0;
              const isGroup = images.length > 1;
              const label = hasImages
                ? `Sertifikat ${index + 1} dari ${total}${isGroup ? `, ${images.length} gambar` : ""}`
                : `Slot sertifikat ${index + 1} dari ${total}, belum ada gambar`;

              return (
                <div
                  key={cert?.id || index}
                  ref={(node) => { cardRefs.current[index] = node; }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={label}
                  className="cert-slide w-[88%] shrink-0 snap-start pr-3 sm:w-[72%] lg:w-[calc(46%-0.5rem)]"
                >
                  <Reveal y={0} x={40} delay={Math.min(index, 2) * 90} enterRatio={0.15} className="block">
                    <div className={`cert-stack relative ${isGroup ? "is-group" : ""}`}>
                      {hasImages ? (
                        <button
                          type="button"
                          onClick={(event) => openLightbox(cert, index, event.currentTarget)}
                          aria-label={`Buka gambar sertifikat ${index + 1}${isGroup ? ` (${images.length} gambar)` : ""}`}
                          className="cert-frame group relative z-[1] block aspect-[297/210] w-full overflow-hidden border border-subtle bg-surface text-left transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.985]"
                        >
                          <Image
                            src={images[0].src}
                            alt={images[0].alt || `Sertifikat ${index + 1}`}
                            fill
                            className="object-contain"
                            sizes="(min-width: 1024px) 45vw, 85vw"
                            draggable={false}
                          />
                        </button>
                      ) : (
                        <div className="cert-frame relative z-[1] aspect-[297/210] w-full overflow-hidden border border-subtle bg-surface">
                          <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.025)_0px,rgba(243,240,234,0.025)_1px,transparent_1px,transparent_10px)]" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          data-cert-nav
          aria-label="Sertifikat berikutnya"
          onClick={goNext}
          disabled={!canNext}
          className="cert-nav group absolute right-0 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-subtle bg-surface/95 text-text-primary transition-[transform,border-color,color,opacity] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary active:scale-[0.96] disabled:opacity-35 sm:-right-2 lg:-right-5"
        >
          <svg viewBox="0 0 48 24" width="28" height="14" aria-hidden="true" focusable="false" className="transition-transform duration-150 group-active:translate-x-0.5" style={{ transform: "rotate(-90deg)" }}>
            <polyline points="3,4 24,19 45,4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" />
          </svg>
        </button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2" role="group" aria-label="Posisi sertifikat">
        {certificates.map((cert, index) => (
          <button
            key={cert?.id || index}
            type="button"
            data-cert-dot
            aria-label={`Ke sertifikat ${index + 1} dari ${total}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => scrollToIndex(index)}
            className={`h-2.5 rounded-full border transition-[width,background-color,border-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${index === activeIndex ? "w-7 border-primary bg-primary" : "w-2.5 border-subtle bg-surface"}`}
          />
        ))}
      </div>

      {lightbox ? (
        <CertificateLightbox
          cert={lightbox.cert}
          certIndex={lightbox.index}
          total={total}
          triggerRef={lightboxTriggerRef}
          onClose={closeLightbox}
        />
      ) : null}
    </div>
  );
}

function DreamUniversitySection() {
  const [imageBroken, setImageBroken] = useState(false);
  const panelRef = useRef(null);
  const parallaxRef = useRef(null);
  const mediaRef = useRef(null);
  const rafRef = useRef(0);
  const reduceMotion = usePrefersReducedMotion();

  const infoParts = [dreamUniversity.target, dreamUniversity.major]
    .map((value) => (typeof value === "string" ? value.trim() : ""))
    .filter(Boolean);
  const infoLine = infoParts.join(" \u00B7 ");
  const quoteText = typeof dreamUniversity.quote === "string" ? dreamUniversity.quote.trim() : "";
  const hasInfo = infoParts.length > 0;
  const hasQuote = quoteText.length > 0;
  const hasImage = Boolean(dreamUniversity.imageSrc && dreamUniversity.imageSrc.trim()) && !imageBroken;

  useEffect(() => {
    const panel = panelRef.current;
    const parallax = parallaxRef.current;
    const media = mediaRef.current;
    if (!panel) return;
    ensureScrollDir();

    if (reduceMotion) {
      panel.style.opacity = "1";
      panel.style.transform = "none";
      if (parallax) parallax.style.transform = "translate3d(0,0,0)";
      if (media) { media.style.transform = "scale(1)"; media.style.transition = "none"; }
      return;
    }

    panel.style.opacity = "0";
    panel.style.transform = "translateY(40px)";

    const setVisible = (dir) => {
      const fromY = dir === "up" ? -40 : 40;
      panel.style.transition = "none";
      panel.style.opacity = "0";
      panel.style.transform = `translateY(${fromY}px)`;
      if (media) { media.style.transition = "none"; media.style.transform = "scale(1.12)"; }
      void panel.offsetHeight;
      panel.style.transition = "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)";
      panel.style.opacity = "1";
      panel.style.transform = "translateY(0px)";
      if (media) {
        media.style.transition = "transform 1400ms cubic-bezier(0.22,1,0.36,1)";
        media.style.transform = "scale(1)";
      }
    };

    const setHidden = (dir) => {
      const toY = dir === "down" ? -40 : 40;
      panel.style.transition = "opacity 500ms cubic-bezier(0.22,1,0.36,1), transform 500ms cubic-bezier(0.22,1,0.36,1)";
      panel.style.opacity = "0";
      panel.style.transform = `translateY(${toY}px)`;
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) setVisible(_scrollDir);
        else if (!entry.isIntersecting || entry.intersectionRatio <= 0.05) {
          const rect = entry.boundingClientRect;
          const vh = window.innerHeight || 1;
          if (rect.bottom <= 0) setHidden("down");
          else if (rect.top >= vh) setHidden("up");
        }
      });
    }, { threshold: [0, 0.05, 0.2] });
    io.observe(panel);

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      rafRef.current = 0;
      if (!panel || !parallax) return;
      const rect = panel.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom <= -40 || rect.top >= vh + 40) return;
      const center = rect.top + rect.height / 2;
      const rel = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2 || 1)));
      const shift = Math.max(-24, Math.min(24, rel * -24));
      parallax.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafRef.current = window.requestAnimationFrame(updateParallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateParallax();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion, hasImage]);

  return (
    <section id="impian" aria-labelledby="impian-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-marker"><span className="section-marker-index">06</span><span className="section-marker-label">Universitas Impian</span></p>
        </Reveal>
        <div
          ref={panelRef}
          className="dream-panel relative mt-6 overflow-hidden rounded-[12px] border border-subtle bg-surface"
          style={{ minHeight: "420px", height: "clamp(420px, 62vh, 620px)" }}
        >
          <div ref={parallaxRef} className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform" style={{ transform: "translate3d(0,0,0)" }} aria-hidden="true">
            <div ref={mediaRef} className="absolute inset-0" style={{ transform: "scale(1)" }}>
              {hasImage ? (
                <Image
                  src={dreamUniversity.imageSrc}
                  alt=""
                  fill
                  priority={false}
                className="object-cover brightness-[0.85]"
                style={{ objectPosition: dreamUniversity.imagePosition || "center" }}
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  onError={() => setImageBroken(true)}
                />
              ) : (
                <div className="absolute inset-0 bg-surface">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(243,240,234,0.025)_0px,rgba(243,240,234,0.025)_1px,transparent_1px,transparent_10px)]" />
                </div>
              )}
            </div>
          </div>
          <div className="absolute inset-0 bg-[rgba(13,13,13,0.7)]" aria-hidden="true" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-10 text-center sm:px-10">
            <TypedHeading
              as="h2"
              id="impian-heading"
              text={dreamUniversity.name}
              className="max-w-4xl font-display text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tight text-text-primary [text-wrap:balance]"
            />
            {hasInfo ? (
              <Reveal delay={120} y={16}>
                <p className="mt-4 max-w-2xl px-1 text-[1.0625rem] font-normal leading-7 text-[#E3DFD8] sm:text-[1.2rem]">{infoLine}</p>
              </Reveal>
            ) : null}
            {hasQuote ? (
              <Reveal delay={240} y={16}>
                <p className="mt-6 max-w-2xl px-2 text-[1.25rem] italic leading-8 text-text-primary/90 [text-wrap:pretty] sm:text-[1.5rem]">
                  {"\u201C"}{quoteText}{"\u201D"}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPage({ projects, certificates }) {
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
            <div className="max-w-5xl">
              <p className="hero-reveal text-sm tracking-[0.02em] text-text-secondary [animation-delay:40ms]">Portfolio / 2026</p>
              <h1 id="hero-heading" className="hero-reveal mt-5 max-w-4xl font-display text-[2.6rem] font-semibold leading-[0.92] tracking-tight text-balance text-text-primary uppercase [animation-delay:120ms] sm:text-7xl lg:text-[6.25rem]">
                Muhammad Abid <span className="text-primary">Atharmaja</span>
              </h1>
              <p className="hero-reveal section-lead mt-8 text-base leading-7 text-text-secondary [animation-delay:220ms] sm:text-lg">
                Siswa RPL yang berfokus pada frontend, desain antarmuka, dan produk web yang rapi, jelas, dan bisa&nbsp;dipakai.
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
              <p className="mt-4 max-w-md text-base leading-7 text-text-secondary">
                Membangun pengalaman web yang fungsional, mudah dipahami, dan punya karakter visual yang&nbsp;kuat.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-text-muted">
                <span className="h-px w-10 bg-primary" aria-hidden="true" />
                <span>Frontend / UI Implementation</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="overflow-x-clip border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-6xl">
                <p className="section-marker"><span className="section-marker-index">01</span><span className="section-marker-label">Tentang</span></p>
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
                <AboutClosing />
              </div>
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="education-heading" className="overflow-x-clip border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-6xl">
                <p className="section-marker"><span className="section-marker-index">02</span><span className="section-marker-label">Pendidikan</span></p>
                <TypedHeading as="h2" text="Perjalanan belajar yang membentuk arah saya." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="section-lead mt-5 text-base leading-7 text-text-secondary sm:text-lg">Riwayat pendidikan dari dasar sampai fokus ke Rekayasa Perangkat&nbsp;Lunak.</p>
              </div>
            </Reveal>
            <EducationTimeline />
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-6xl">
                <p className="section-marker"><span className="section-marker-index">04</span><span className="section-marker-label">Tech Stack</span></p>
                <TypedHeading as="h2" text="Alat yang saya pakai untuk membangun." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="section-lead mt-5 text-base leading-7 text-text-secondary sm:text-lg">Teknologi yang saya gunakan untuk merancang, membangun, dan mengembangkan produk&nbsp;web.</p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 xl:grid-cols-3 xl:items-stretch">
              {techStack.map((group, groupIndex) => (
                <Reveal key={group.id} delay={groupIndex * 90} className="block h-full">
                  <div className="flex h-full flex-col border border-subtle/70 bg-surface/45 p-5 sm:p-6">
                    <div className="pb-4">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-[1.75rem]">{group.title}</h3>
                    </div>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:gap-4">
                      {group.items.map((tech, itemIndex) => (
                        <li key={tech.name} className="min-w-0">
                          <Reveal delay={100 + groupIndex * 90 + itemIndex * 60} y={16} x={0} className="h-full">
                            <div className="tech-card group relative flex aspect-[1/1.02] min-h-[136px] flex-col items-center justify-center border border-subtle bg-surface px-3 py-4 text-center sm:min-h-[144px] sm:px-4">
                              <TechLogo logo={tech.logo} name={tech.name} />
                              <p className="mt-4 font-display text-[15px] font-medium leading-5 tracking-[0.01em] text-text-primary [text-wrap:balance] sm:text-base">{tech.name}</p>
                            </div>
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className="max-w-6xl">
                  <p className="section-marker"><span className="section-marker-index">03</span><span className="section-marker-label">Karya pilihan</span></p>
                  <TypedHeading as="h2" text="Proyek yang sedang dan akan saya bangun." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                </div>
                <p className="max-w-md text-sm leading-6 text-text-muted md:text-right">Gunakan tombol panah atau geser untuk melihat proyek lain. Klik kartu aktif untuk membaca detail.</p>
              </div>
            </Reveal>
            <ProjectCarousel onOpen={openProject} projects={projects} />
          </div>
        </section>

        <section id="sertifikat" aria-labelledby="sertifikat-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-6xl">
                <p className="section-marker"><span className="section-marker-index">05</span><span className="section-marker-label">Sertifikat</span></p>
                <TypedHeading as="h2" id="sertifikat-heading" text="Bukti belajar dan pencapaian." className="mt-4 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="section-lead mt-5 text-base leading-7 text-text-secondary sm:text-lg">Sertifikat yang relevan dengan proses belajar dan pengembangan&nbsp;saya.</p>
              </div>
            </Reveal>
            <CertificateCarousel certificates={certificates} />
          </div>
        </section>
        <DreamUniversitySection />

        <section id="contact" aria-labelledby="contact-heading" className="border-t border-subtle/60 px-6 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
            <Reveal>
              <div>
                <p className="section-marker"><span className="section-marker-index">07</span><span className="section-marker-label">Kontak</span></p>
                <TypedHeading as="h2" text="Mari terhubung." className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl" />
                <p className="section-lead mt-5 text-base leading-7 text-text-secondary sm:text-lg">Saya terbuka untuk diskusi, kolaborasi, atau kesempatan belajar&nbsp;baru.</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="border-t border-subtle/70 pt-6 lg:pt-0">
                <div className="space-y-5">
                  <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Kirim email ke ${contactEmail} lewat Gmail (tab baru)`} className="group block border-b border-subtle/60 pb-5 transition-colors duration-200 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    <p className="text-[12px] tracking-[0.06em] text-text-muted">Email</p>
                    <p className="mt-2 text-base text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-lg">{contactEmail}</p>
                  </a>
                  <a href="https://github.com/LNfour4" target="_blank" rel="noreferrer noopener" className="group block border-b border-subtle/60 pb-5 transition-colors duration-200 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                    <p className="text-[12px] tracking-[0.06em] text-text-muted">GitHub</p>
                    <p className="mt-2 text-base text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-lg">github.com/LNfour4</p>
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
            <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Kirim email ke ${contactEmail} lewat Gmail (tab baru)`} className="transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">Email</a>
            <a href="https://github.com/LNfour4" target="_blank" rel="noreferrer noopener" className="transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">GitHub</a>
            <span className="text-text-muted">&copy; 2026</span>
          </div>
        </div>
      </footer>

      {activeProject ? <ProjectModal project={activeProject} triggerRef={projectTrigger} onClose={closeProject} /> : null}
    </div>
  );
}
