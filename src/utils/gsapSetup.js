import { createContext, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins once
gsap.registerPlugin(ScrollTrigger);

// Global GSAP defaults for smooth, tactile paper/ink motion
gsap.defaults({
  ease: 'power3.out',
  duration: 0.75,
});

/**
 * React Context providing the active scroll container ref and viewport mode
 * so every section's GSAP ScrollTrigger targets the right scroller
 * (`.inner-app-scroll` on desktop, `window` on mobile <= 600px).
 */
export const ScrollContext = createContext({
  scrollRef: { current: null },
  isMobile: false,
});

export function useScrollContext() {
  return useContext(ScrollContext);
}

/**
 * Helper to resolve the active ScrollTrigger scroller element.
 */
export function resolveScroller(scrollRef, isMobile) {
  if (isMobile) return window;
  return scrollRef?.current || window;
}

/**
 * Animates an SVG path (or all paths inside a selector) with an ink-draw effect.
 */
export function animateSvgDraw(target, vars = {}) {
  const els = gsap.utils.toArray(target);
  els.forEach((el) => {
    if (typeof el.getTotalLength === 'function') {
      const len = el.getTotalLength();
      gsap.set(el, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });
    }
  });
  return gsap.to(els, {
    strokeDashoffset: 0,
    duration: 0.9,
    ease: 'power2.inOut',
    ...vars,
  });
}

export { gsap, ScrollTrigger };
