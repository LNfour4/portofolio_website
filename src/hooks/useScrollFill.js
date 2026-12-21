const listeners = new Set();
let raf = 0;
let running = false;
let scrollBound = false;

function frame() {
  raf = 0;
  running = false;
  let needsMore = false;
  const vh = window.innerHeight || 1;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  listeners.forEach((item) => {
    if (item.update(vh, scrollY)) needsMore = true;
  });
  if (needsMore) schedule();
}

export function scheduleScrollFill() {
  if (running || typeof window === "undefined") return;
  running = true;
  raf = window.requestAnimationFrame(frame);
}

function onScroll() {
  scheduleScrollFill();
}

function bind() {
  if (scrollBound || typeof window === "undefined") return;
  scrollBound = true;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function unbind() {
  if (!scrollBound || listeners.size > 0 || typeof window === "undefined") return;
  scrollBound = false;
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (raf) window.cancelAnimationFrame(raf);
  raf = 0;
  running = false;
}

export function registerScrollFill(item) {
  listeners.add(item);
  bind();
  scheduleScrollFill();
  return () => {
    listeners.delete(item);
    unbind();
  };
}
