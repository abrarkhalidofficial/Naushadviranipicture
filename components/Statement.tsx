'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset, WA_BOOK } from '@/lib/site';
import Marquee from './Marquee';

gsap.registerPlugin(ScrollTrigger);

// [text, italic?]
const QUOTE: [string, boolean][] = [
  ['We', false], ["don't", false], ['just', false], ['take', false], ['photos.', false], ['We', false],
  ['capture', true], ['raw', false], ['emotions,', false], ['quiet', true], ['glances', false], ['and', false],
  ['untold', false], ['stories', false], ['that', false], ['make', false], ['your', false], ['wedding', false],
  ['unforgettable.', true],
];

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.sq-word', { opacity: 0.12 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.big-quote', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
      gsap.fromTo('.about-img img', { yPercent: -5, scale: 1.12 }, {
        yPercent: 5, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: '.about-card', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('.about-card', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.about-card', start: 'top 85%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="statement" id="about" ref={root}>
      <p className="label"><span className="dot" />About us</p>
      <h2 className="big-quote">
        <span className="sq-word">“</span>
        {QUOTE.map(([w, it], i) => (
          <span key={i} className="sq-word">{it ? <em>{w}</em> : w}{i < QUOTE.length - 1 ? ' ' : ''}</span>
        ))}
        <span className="sq-word">”</span>
      </h2>

      <div className="about-card">
        <figure className="about-photo">
          <div className="about-img" data-cursor="Hello"><img src={asset('/images/about/naushad-virani.jpg')} alt="Naushad Virani, wedding photographer" loading="lazy" /></div>
          <figcaption><strong>Naushad Virani</strong><span>Photographer</span></figcaption>
        </figure>
        <div className="about-copy">
          <p>Every frame we make is more than a picture. It is the quiet before <em>Qubool Hai</em>, the dupatta reveal, the hugs after, and the dance floor at midnight, captured honestly, without stiff poses or rushing.</p>
          <p className="muted">Every photo is delivered in colour and in black &amp; white.</p>
          <a href={WA_BOOK} target="_blank" rel="noopener" className="text-link">Let's chat on WhatsApp <span>↗</span></a>
        </div>
      </div>

      <Marquee className="ticker" speed={40}>
        {['Nikah', 'Mehndi', 'Baraat', 'Walima', 'White Weddings', 'Family Events'].map((t) => <span key={t}>✦ {t}</span>)}
      </Marquee>
    </section>
  );
}
