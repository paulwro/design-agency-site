import { useEffect, useLayoutEffect, useRef } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'framer-motion';

/* The hover panel (Paul, 2026-10-22). It glides from row to row — short travel,
   so the quick tier on the movement curve — and fades on the opacity curve.
   Movement outlasts the fade, as everywhere else on the site. */
const GLIDE = { duration: 0.5, ease: [0.19, 1, 0.22, 1] };
const FADE = { duration: 0.3, ease: [0.445, 0.05, 0.55, 0.95] };

/**
 * One panel behind a list, moved to whichever row is active. Shared by the FAQ
 * and Home's two offers, so the two lists behave the same.
 *
 * Returns the ref map to fill with the row elements and the motion values for
 * the panel. It is one element moved to measured offsets rather than a shared
 * layoutId (see Footer.jsx: a layoutId re-projects when the page shifts).
 */
export default function useGlidePanel(activeId, rows) {
  const rowRefs = useRef({});
  const y = useMotionValue(0);
  const height = useMotionValue(0);
  const opacity = useMotionValue(0);
  const shown = useRef(false);
  const glides = useRef([]);
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = activeId ? rowRefs.current[activeId] : null;
    if (!el) {
      const out = animate(opacity, 0, reduce ? { duration: 0 } : FADE);
      // Only once it has gone may the next row place it afresh. Coming back
      // sooner, it is still visible, so it glides rather than jumps.
      out.then(() => { if (!activeRef.current) shown.current = false; });
      return;
    }
    glides.current.forEach((g) => g.stop());
    if (!shown.current || reduce) {
      y.set(el.offsetTop);
      height.set(el.offsetHeight);
    } else {
      glides.current = [animate(y, el.offsetTop, GLIDE), animate(height, el.offsetHeight, GLIDE)];
    }
    animate(opacity, 1, reduce ? { duration: 0 } : FADE);
    shown.current = true;
  }, [activeId, reduce, y, height, opacity]);

  /* Follow the active row, frame by frame, while any row in the list opens or
     closes. Every row is watched, not just the active one: opening a row below
     an open one collapses the one above, which moves the active row after its
     own height has settled. A layout change also cuts a glide short, so a
     half-finished glide cannot land on a stale position. */
  useEffect(() => {
    const seen = new Map();
    const ro = new ResizeObserver((entries) => {
      let changed = false;
      entries.forEach(({ target, contentRect }) => {
        if (seen.has(target) && Math.abs(seen.get(target) - contentRect.height) > 0.5) changed = true;
        seen.set(target, contentRect.height);
      });
      const el = activeRef.current ? rowRefs.current[activeRef.current] : null;
      if (!changed || !el) return;
      glides.current.forEach((g) => g.stop());
      glides.current = [];
      y.set(el.offsetTop);
      height.set(el.offsetHeight);
    });
    Object.values(rowRefs.current).forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [rows, height, y]);

  return { rowRefs, panel: { y, height, opacity } };
}

/** Hover belongs to a mouse or pen; a finger only ever taps. */
export const isHover = (e) => e.pointerType === 'mouse' || e.pointerType === 'pen';
