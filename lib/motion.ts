'use client';
// Shared runtime state: the Lenis instance and the "intro finished" signal.
import type Lenis from 'lenis';

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
export const getLenis = () => lenis;

let ready = false;
const listeners = new Set<() => void>();
export const markReady = () => {
  if (ready) return;
  ready = true;
  listeners.forEach((f) => f());
};
export const onReady = (f: () => void) => {
  if (ready) { f(); return () => {}; }
  listeners.add(f);
  return () => { listeners.delete(f); };
};

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
