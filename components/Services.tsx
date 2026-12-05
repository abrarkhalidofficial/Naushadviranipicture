'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { thumb } from '@/lib/site';
import { isTouch } from '@/lib/motion';
import { EVENT_GROUPS } from '@/lib/events';

gsap.registerPlugin(ScrollTrigger);

const LIST = [
  { name: 'Weddings', img: 10, note: 'Nikah, Hindu, Sikh, Christian, civil and interfaith ceremonies' },
  { name: 'Mehndi, Haldi & Sangeet', img: 36, note: 'Colour, henna, music and the dance floor' },
  { name: 'Baraat & Receptions', img: 28, note: 'Grand entrances, Walima and reception nights' },
  { name: 'Engagements & Couples', img: 53, note: 'Proposals, engagement parties and couple portraits' },
  { name: 'White Weddings', img: 34, note: 'Gowns, churches, lakesides and the aisle' },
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
          <h2 className="title">Every culture,<br /><em>every celebration.</em></h2>
          <p className="svc-text">Muslim, Hindu, Sikh, Christian or a beautiful mix: every tradition has its own colour, rhythm and emotion. We shoot each one like its own story.</p>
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

        <div className="svc-events">
          <p className="svc-events-title">All the events we photograph</p>
          <div className="svc-groups">
            {EVENT_GROUPS.map((g) => (
              <div key={g.title} className="svc-group">
                <p className="svc-group-title">{g.title}</p>
                <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
          <a href="#contact" className="svc-events-cta">Don't see your event? Ask us <span>↗</span></a>
        </div>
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
