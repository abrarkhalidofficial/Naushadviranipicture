'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { isTouch } from '@/lib/motion';

/** Custom cursor: small dot + lagging ring that grows into a label over [data-cursor] elements. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (isTouch()) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    const move = (e: PointerEvent) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('[data-cursor], a, button') as HTMLElement | null;
      const lbl = t?.dataset.cursor || '';
      setLabel(lbl);
      ring.current?.classList.toggle('is-link', !!t && !lbl);
      ring.current?.classList.toggle('is-label', !!lbl);
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  if (!enabled) return <><div ref={dot} hidden /><div ref={ring} hidden /></>;
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span>{label}</span></div>
    </>
  );
}
