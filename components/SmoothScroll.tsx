'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLenis, prefersReduced, onReady } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const lenis = new Lenis({ lerp: prefersReduced() ? 1 : 0.09, touchMultiplier: 1.4 });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // smooth anchor links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!;
      const el = id === '#top' ? 0 : document.querySelector(id);
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el as any, { offset: -10, duration: 1.6 });
    };
    document.addEventListener('click', onClick);

    // keep every scroll animation in the right place when the page height changes
    // (pinned sections, lazy images, gallery filtering, fonts)
    let t = 0;
    const refresh = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 150); };
    window.addEventListener('load', refresh);
    const offReady = onReady(refresh);
    document.fonts?.ready.then(refresh);
    let lastH = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) > 4) { lastH = h; refresh(); }
    });
    ro.observe(document.body);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      offReady(); ro.disconnect(); clearTimeout(t);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
