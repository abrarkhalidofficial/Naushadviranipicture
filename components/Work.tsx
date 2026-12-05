'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { thumb, full } from '@/lib/site';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { n: 2, t: 'Pink is the new red', e: 'Mehndi' },
  { n: 31, t: 'White gown edit', e: 'White Wedding' },
  { n: 15, t: 'The dupatta reveal', e: 'Nikah' },
  { n: 27, t: 'Groom energy', e: 'Nikah' },
  { n: 54, t: 'Editorial meets tradition', e: 'Mehndi' },
  { n: 56, t: 'Down the aisle', e: 'White Wedding' },
  { n: 10, t: 'The nath moment', e: 'Nikah' },
];

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.utils.toArray<HTMLElement>('.wk-img img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -10 }, {
          xPercent: 10, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      });
      gsap.fromTo('.wk-word', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      gsap.fromTo('.wk-bg img', { scale: 1.25, xPercent: -4 }, { scale: 1.25, xPercent: 4, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      gsap.to('.wk-progress span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="work" id="work" ref={root}>
      <div className="wk-bg" aria-hidden="true"><img src={full(31)} alt="" /></div>
      <p className="wk-word" aria-hidden="true">Our Work · Our Work</p>
      <div className="wk-track" ref={track}>
        <div className="wk-intro">
          <p className="label light"><span className="dot" />Selected work</p>
          <h2 className="title">Every wedding is a film,<br /><em>we just press record.</em></h2>
          <p className="muted">Scroll to walk through a few of our favourite frames.</p>
          <span className="swipe-hint">Swipe <i>→</i></span>
        </div>
        {ITEMS.map((it, i) => (
          <a key={it.n} href="#portfolio" className={`wk-card wk-${i % 3}`} data-cursor="View">
            <div className="wk-img"><img src={thumb(it.n)} alt={it.t} loading="lazy" /></div>
            <div className="wk-meta"><span>{String(i + 1).padStart(2, '0')}</span><h3>{it.t}</h3><small>{it.e}</small></div>
          </a>
        ))}
        <a href="#portfolio" className="wk-end" data-cursor="Open">
          <span>See the full</span><em>portfolio</em><i>↘</i>
        </a>
      </div>
      <div className="wk-progress"><span /></div>
    </section>
  );
}
