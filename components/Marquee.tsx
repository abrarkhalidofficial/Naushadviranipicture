'use client';
import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { getLenis, prefersReduced } from '@/lib/motion';

/** Endless marquee whose speed and direction react to scroll velocity. */
export default function Marquee({ children, speed = 60, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || prefersReduced()) return;
    let x = 0;
    let dir = -1;
    const tick = (_t: number, dt: number) => {
      const v = getLenis()?.velocity || 0;
      if (v > 0.5) dir = -1; else if (v < -0.5) dir = 1;
      const boost = 1 + Math.min(Math.abs(v) * 0.12, 6);
      x += (dir * speed * boost * dt) / 1000;
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [speed]);
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track" ref={track}>
        <div className="marquee-set">{children}</div>
        <div className="marquee-set">{children}</div>
      </div>
    </div>
  );
}
