"use client";

import { useEffect, useId, useRef, useState } from "react";
import { registerScrollFill, scheduleScrollFill } from "@/hooks/useScrollFill";

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

export function buildSword(hiltScale, totalHeight) {
  const s = hiltScale;
  const guardW = 60 * s;
  const W = Math.max(64, Math.ceil(guardW + 24 * s));
  const cx = W / 2;
  const pommelR = 8 * s;
  const pommelCy = 10 * s + 2;
  const gripTop = pommelCy + pommelR;
  const gripH = 42 * s;
  const gripW = 16 * s;
  const gripBottom = gripTop + gripH;
  const guardH = 10 * s;
  const guardTop = gripBottom;
  const guardBottom = guardTop + guardH;
  const bladeW = Math.min(26 * s, Math.max(20, 22 * s));
  const shoulderW = bladeW + 8 * s;
  const tipH = 56 * s;
  const bladeStart = guardBottom;
  const minH = bladeStart + tipH + 20 * s + 2;
  const H = Math.max(minH, totalHeight);
  const bladeEnd = H - 2;
  const tipStart = bladeEnd - tipH;
  const left = cx - bladeW / 2;
  const right = cx + bladeW / 2;
  const shoulderLeft = cx - shoulderW / 2;
  const shoulderRight = cx + shoulderW / 2;
  const guardLeft = cx - guardW / 2;
  const guardRight = cx + guardW / 2;
  const gripLeft = cx - gripW / 2;
  const gripRight = cx + gripW / 2;
  const compact = H < 220 * s;

  const bladePath = [
    `M ${shoulderLeft.toFixed(2)} ${bladeStart.toFixed(2)}`,
    `L ${shoulderRight.toFixed(2)} ${bladeStart.toFixed(2)}`,
    `L ${right.toFixed(2)} ${(bladeStart + 6 * s).toFixed(2)}`,
    `L ${right.toFixed(2)} ${tipStart.toFixed(2)}`,
    `L ${cx.toFixed(2)} ${bladeEnd.toFixed(2)}`,
    `L ${left.toFixed(2)} ${tipStart.toFixed(2)}`,
    `L ${left.toFixed(2)} ${(bladeStart + 6 * s).toFixed(2)}`,
    "Z",
  ].join(" ");

  const guardPath = [
    `M ${guardLeft.toFixed(2)} ${(guardTop + guardH / 2).toFixed(2)}`,
    `L ${(guardLeft + 6 * s).toFixed(2)} ${guardTop.toFixed(2)}`,
    `L ${(guardRight - 6 * s).toFixed(2)} ${guardTop.toFixed(2)}`,
    `L ${guardRight.toFixed(2)} ${(guardTop + guardH / 2).toFixed(2)}`,
    `L ${(guardRight - 6 * s).toFixed(2)} ${guardBottom.toFixed(2)}`,
    `L ${(guardLeft + 6 * s).toFixed(2)} ${guardBottom.toFixed(2)}`,
    "Z",
  ].join(" ");

  const gripPath = `M ${gripLeft.toFixed(2)} ${gripTop.toFixed(2)} L ${gripRight.toFixed(2)} ${gripTop.toFixed(2)} L ${gripRight.toFixed(2)} ${gripBottom.toFixed(2)} L ${gripLeft.toFixed(2)} ${gripBottom.toFixed(2)} Z`;
  const pommelPath = `M ${cx.toFixed(2)} ${(pommelCy - pommelR).toFixed(2)} L ${(cx + pommelR).toFixed(2)} ${pommelCy.toFixed(2)} L ${cx.toFixed(2)} ${(pommelCy + pommelR).toFixed(2)} L ${(cx - pommelR).toFixed(2)} ${pommelCy.toFixed(2)} Z`;
  const fuller = compact ? null : `M ${cx.toFixed(2)} ${(bladeStart + 10 * s).toFixed(2)} L ${cx.toFixed(2)} ${(tipStart - 8 * s).toFixed(2)}`;
  const edgeLeft = `M ${(left + 2.2 * s).toFixed(2)} ${(bladeStart + 12 * s).toFixed(2)} L ${(left + 2.2 * s).toFixed(2)} ${(tipStart - 10 * s).toFixed(2)}`;
  const edgeRight = `M ${(right - 2.2 * s).toFixed(2)} ${(bladeStart + 12 * s).toFixed(2)} L ${(right - 2.2 * s).toFixed(2)} ${(tipStart - 10 * s).toFixed(2)}`;
  const wrapCount = compact ? 0 : Math.max(4, Math.floor(gripH / (8 * s)));
  const wraps = [];
  for (let i = 0; i < wrapCount; i++) {
    const y = gripTop + 5 * s + i * ((gripH - 10 * s) / Math.max(1, wrapCount - 1));
    wraps.push(`M ${(gripLeft + 1.5 * s).toFixed(2)} ${(y + 4 * s).toFixed(2)} L ${(gripRight - 1.5 * s).toFixed(2)} ${(y - 4 * s).toFixed(2)}`);
  }
  const silhouette = `${pommelPath} ${gripPath} ${guardPath} ${bladePath}`;
  const sunY = bladeStart + (tipStart - bladeStart) * 0.33;
  return { W, H, cx, bladeStart, bladeEnd, tipStart, guardBottom, guardTop, gripTop, pommelCy, sunY, pommelPath, gripPath, guardPath, bladePath, fuller, edgeLeft, edgeRight, wraps, silhouette, bladeW, tipH };
}

export default function SwordProgress({
  progress = 0,
  height = 300,
  scale = 1,
  className = "",
  glowRadius = 140,
  glowMaxOpacity = 0.45,
  showSun = true,
  glowOffsetX = 0,
  glowOffsetY = 0,
  debugName,
}) {
  const uid = useId().replace(/:/g, "");
  const maskId = `sword-mask-${uid}`;
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const heatRef = useRef(null);
  const sunRef = useRef(null);
  const pulseRef = useRef(null);
  const [reduced, setReduced] = useState(false);
  const stRef = useRef({ target: clamp(progress, 0, 1), display: 1, ignited: true, inView: false, lastTs: 0, pulseDone: false, mounted: false });

  const geom = buildSword(scale, Math.max(120, height));
  const glowCenterY = geom.sunY + glowOffsetY;
  const glowCenterX = geom.cx + glowOffsetX;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    mq.addListener?.(apply);
    return () => {
      mq.removeEventListener?.("change", apply);
      mq.removeListener?.(apply);
    };
  }, []);

  useEffect(() => {
    const st = stRef.current;
    st.mounted = true;
    if (st.lastTs === 0) st.display = reduced ? 1 : st.target;

    const applyVisual = (ts) => {
      if (!st.lastTs) st.lastTs = ts;
      const dt = Math.min(48, ts - st.lastTs);
      st.lastTs = ts;

      if (reduced) {
        st.display = 1;
        st.ignited = true;
      } else {
        const diff = st.target - st.display;
        if (Math.abs(diff) < 0.0015) st.display = st.target;
        else st.display += diff * Math.min(1, dt * 0.012);
        st.display = clamp(st.display, 0, 1);
        if (st.display >= 0.99) st.ignited = true;
        else if (st.display < 0.96) { st.ignited = false; st.pulseDone = false; }
      }

      const y = (1 - st.display) * geom.H;
      if (fillRef.current) fillRef.current.style.transform = `translateY(${y.toFixed(2)}px)`;
      if (heatRef.current) heatRef.current.style.opacity = st.ignited && !reduced ? "0.65" : "0";

      if (sunRef.current) {
        if (reduced || !st.ignited) {
          sunRef.current.style.opacity = "0";
          sunRef.current.style.transform = "scale(0.6)";
        } else {
          const base = Math.max(0, glowMaxOpacity - 0.05);
          const breathe = (st.inView && !document.hidden) ? ((Math.sin(ts / 1800 * Math.PI * 2) * 0.5 + 0.5) * 0.05) : 0;
          sunRef.current.style.opacity = String(clamp(base + breathe, 0, glowMaxOpacity));
          sunRef.current.style.transform = "scale(1)";
        }
      }

      if (pulseRef.current && !reduced) {
        if (st.ignited && !st.pulseDone) {
          st.pulseDone = true;
          pulseRef.current.classList.remove("sword-sun-pulse-run");
          void pulseRef.current.offsetWidth;
          pulseRef.current.classList.add("sword-sun-pulse-run");
        }
        if (!st.ignited) pulseRef.current.classList.remove("sword-sun-pulse-run");
      }

      if (typeof window !== "undefined") {
        window.__swordDebug = window.__swordDebug || {};
        window.__swordDebug[debugName || uid] = { progress: st.target, display: st.display, ignited: st.ignited, inView: st.inView, reduced };
      }

      const moving = !reduced && Math.abs(st.target - st.display) >= 0.0015;
      const breathing = !reduced && st.ignited && st.inView && !document.hidden;
      return moving || breathing;
    };

    applyVisual(performance.now());
    const unregister = registerScrollFill({ update: () => applyVisual(performance.now()) });

    const node = rootRef.current;
    let io;
    if (node && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        st.inView = entries.some((e) => e.isIntersecting);
        scheduleScrollFill();
      }, { threshold: 0.01 });
      io.observe(node);
    }
    const onVis = () => scheduleScrollFill();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      unregister();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      st.mounted = false;
    };
  }, [reduced, geom.H, debugName, uid, glowMaxOpacity]);

  useEffect(() => {
    stRef.current.target = clamp(progress, 0, 1);
    scheduleScrollFill();
  }, [progress]);

  const sunSize = glowRadius * 2;
  const sunLeft = glowCenterX - glowRadius;
  const sunTop = glowCenterY - glowRadius;
  const initialY = 0; // SSR/no-JS: full

  return (
    <div ref={rootRef} className={`sword-progress ${className}`.trim()} style={{ width: geom.W, height: geom.H }} aria-hidden="true" data-sword={debugName || undefined}>
      {showSun ? (
        <div className="sword-sun-wrap" style={{ width: sunSize, height: sunSize, left: sunLeft, top: sunTop }}>
          <div ref={sunRef} className="sword-sun" style={{ opacity: 0, transform: "scale(0.6)" }} />
          <div ref={pulseRef} className="sword-sun-pulse" />
        </div>
      ) : null}
      <svg width={geom.W} height={geom.H} viewBox={`0 0 ${geom.W} ${geom.H}`} className="sword-svg" shapeRendering="geometricPrecision" focusable="false">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width={geom.W} height={geom.H} fill="black" />
            <g ref={fillRef} style={{ transform: `translateY(${initialY}px)` }}>
              <path d={geom.silhouette} fill="white" />
            </g>
          </mask>
        </defs>
        <g className="sword-base">
          <path d={geom.bladePath} fill="#171717" stroke="#2f2f2f" strokeWidth="1.5" />
          <path d={geom.guardPath} fill="#171717" stroke="#2f2f2f" strokeWidth="1.5" />
          <path d={geom.gripPath} fill="#171717" stroke="#2f2f2f" strokeWidth="1.5" />
          <path d={geom.pommelPath} fill="#171717" stroke="#2f2f2f" strokeWidth="1.5" />
          {geom.fuller ? <path d={geom.fuller} fill="none" stroke="#2f2f2f" strokeWidth="1" /> : null}
          {geom.wraps.map((d, i) => <path key={`w${i}`} d={d} fill="none" stroke="#2f2f2f" strokeWidth="1" />)}
        </g>
        <g mask={`url(#${maskId})`} className="sword-fill">
          <path d={geom.bladePath} fill="#FF8000" />
          <path d={geom.guardPath} fill="#FF8000" />
          <path d={geom.gripPath} fill="#FF8000" />
          <path d={geom.pommelPath} fill="#FF8000" />
          <path d={geom.edgeLeft} fill="none" stroke="rgba(13,13,13,0.55)" strokeWidth="1" />
          <path d={geom.edgeRight} fill="none" stroke="rgba(13,13,13,0.55)" strokeWidth="1" />
          {geom.fuller ? <path d={geom.fuller} fill="none" stroke="rgba(13,13,13,0.45)" strokeWidth="1" /> : null}
          {geom.wraps.map((d, i) => <path key={`wf${i}`} d={d} fill="none" stroke="rgba(13,13,13,0.45)" strokeWidth="1" />)}
          <path d={geom.guardPath} fill="none" stroke="rgba(13,13,13,0.55)" strokeWidth="1" />
          <path d={geom.pommelPath} fill="none" stroke="rgba(13,13,13,0.55)" strokeWidth="1" />
        </g>
        <g ref={heatRef} mask={`url(#${maskId})`} style={{ opacity: 0 }}>
          <path d={geom.silhouette} fill="#FFD9A0" />
        </g>
      </svg>
    </div>
  );
}
