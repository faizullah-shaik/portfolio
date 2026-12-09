"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "./hooks";

const LenisContext = createContext<{ current: Lenis | null }>({ current: null });

let lenisInstance: Lenis | null = null;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
    ref.current = lenis;
    lenisInstance = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisInstance = null;
      ref.current = null;
    };
  }, []);

  return <LenisContext.Provider value={ref}>{children}</LenisContext.Provider>;
}

export const useLenis = () => useContext(LenisContext);

/** Smoothly scroll to a section id (or "top"). Falls back to native scrolling. */
export function scrollToTarget(id: string) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target as HTMLElement | number, { offset: 0 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView({ block: "start" });
  }
}

export function lockScroll(lock: boolean) {
  if (lenisInstance) {
    if (lock) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
