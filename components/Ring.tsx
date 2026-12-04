'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { thumb, WA_BOOK } from '@/lib/site';
import Magnetic from './Magnetic';
import Marquee from './Marquee';

gsap.registerPlugin(ScrollTrigger);

const PICS = [47, 33, 18, 52, 20, 58, 23, 1, 44, 13, 39, 55];

/** 3D ring of photos that spins with scroll and can be dragged. */
export default function Ring() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current!;
    let scrollRot = 0, dragRot = 0, vel = 0, dragging = false, lastX = 0;
    const apply = () => { el.style.transform = `rotateX(-8deg) rotateY(${scrollRot + dragRot}deg)`; };

    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1,
      onUpdate: (s) => { scrollRot = -s.progress * 220; apply(); },
    });
    const tick = () => {
      if (!dragging && Math.abs(vel) > 0.01) { dragRot += vel; vel *= 0.94; apply(); }
    };
    gsap.ticker.add(tick);

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; vel = 0; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      vel = dx * 0.25; dragRot += vel; apply();
    };
    const up = () => { dragging = false; };
    const stage = el.parentElement!;
    stage.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    apply();
    return () => {
      st.kill(); gsap.ticker.remove(tick);
      stage.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <section className="ring-sec" ref={root}>
      <Marquee className="big-marquee" speed={70}>
        <span>We don't shoot <em>images</em>, we shoot <em>feelings</em> ✦&nbsp;</span>
      </Marquee>
      <div className="ring-stage" data-cursor="Drag">
        <div className="ring" ref={ring}>
          {PICS.map((n, i) => (
            <div key={n} className="ring-item" style={{ transform: `rotateY(${(360 / PICS.length) * i}deg) translateZ(var(--ring-r))` }}>
              <img src={thumb(n)} alt="" loading="lazy" draggable={false} />
            </div>
          ))}
        </div>
        <div className="ring-center">
          <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="ring-cta">Book on WhatsApp ↗</a></Magnetic>
        </div>
      </div>
    </section>
  );
}
