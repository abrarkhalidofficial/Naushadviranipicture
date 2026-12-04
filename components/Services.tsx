'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { thumb } from '@/lib/site';
import { isTouch } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const LIST = [
  { name: 'Nikah', img: 10, note: 'Vows, signatures and the first look' },
  { name: 'Mehndi', img: 36, note: 'Colour, henna and the dance floor' },
  { name: 'Baraat', img: 28, note: 'Grand entrances and groom portraits' },
  { name: 'Walima', img: 53, note: 'Elegant couple and family portraits' },
  { name: 'White Weddings', img: 34, note: 'Gowns, lakesides and the aisle' },
  { name: 'Details & Decor', img: 48, note: 'Stage, signage and every little touch' },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-row', {
        yPercent: 60, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '.svc-list', start: 'top 80%' },
      });
    }, root);
    if (isTouch() || !float.current) return () => ctx.revert();
    const xTo = gsap.quickTo(float.current, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(float.current, 'y', { duration: 0.6, ease: 'power3' });
    const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); ctx.revert(); };
  }, []);

  return (
    <section className="services" id="services" ref={root}>
      <div className="svc-inner">
        <div className="svc-head">
          <p className="label light"><span className="dot" />What we shoot</p>
          <h2 className="title">Every function,<br /><em>its own chapter.</em></h2>
          <p className="svc-text">Every function has its own colour, rhythm and emotion. We shoot each one like its own story.</p>
        </div>
        <ul className="svc-list" onPointerLeave={() => setActive(-1)}>
          {LIST.map((s, i) => (
            <li key={s.name} className={`svc-row ${active === i ? 'on' : ''}`} onPointerEnter={() => setActive(i)}>
              <a href="#portfolio" data-cursor="View">
                <span className="svc-num">0{i + 1}</span>
                <span className="svc-name">{s.name}</span>
                <span className="svc-note">{s.note}</span>
                <img className="svc-thumb" src={thumb(s.img)} alt="" loading="lazy" />
                <span className="svc-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={`svc-float ${active >= 0 ? 'show' : ''}`} ref={float} aria-hidden="true">
        <div className="svc-float-inner">
          {LIST.map((s, i) => (
            <img key={s.name} src={thumb(s.img)} alt="" style={{ transform: `translateY(${(i - Math.max(active, 0)) * 100}%)` }} />
          ))}
        </div>
      </div>
    </section>
  );
}
