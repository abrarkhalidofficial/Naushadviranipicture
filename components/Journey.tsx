'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  ['Say hello', 'Send your date, venue and events on WhatsApp'],
  ['Plan together', 'Quotation, timeline and your must-have shots'],
  ['Your wedding day', 'You enjoy it, we quietly catch it all'],
  ['Your gallery', 'Hand-edited, in colour and black & white'],
];

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.j-row').forEach((row) => {
        gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%' } })
          .from(row.querySelector('.j-line'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' })
          .from(row.querySelectorAll('.j-name, .j-desc, .j-num'), { y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out' }, '-=0.7');
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="journey" ref={root}>
      <div className="journey-grid">
        <div>
          <p className="label"><span className="dot" />A glimpse of the journey</p>
          <p className="journey-intro">From the first message to the final gallery, we keep it simple, personal and calm, so you can enjoy every moment of your day.</p>
        </div>
        <ol className="journey-list">
          {STEPS.map(([n, d], i) => (
            <li key={n} className="j-row">
              <span className="j-line" />
              <span className="j-name">{n}</span>
              <span className="j-desc">{d}</span>
              <span className="j-num">0{i + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
