'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset, WA_BOOK, IG, HANDLE } from '@/lib/site';
import { WaIcon, IgIcon } from './Booking';
import Magnetic from './Magnetic';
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
      // whole photo is always visible: reveal it, never crop it
      gsap.fromTo('.about-img', { clipPath: 'inset(12% 12% 12% 12% round 22px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'expo.out', duration: 1.6,
        scrollTrigger: { trigger: '.about-card', start: 'top 80%' },
      });
      gsap.from('.about-copy > *', { y: 40, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.about-card', start: 'top 75%' } });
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
          <div className="about-img" data-cursor="Hello">
            <img src={asset('/images/about/naushad-virani.jpg')} alt="Naushad Virani, wedding photographer" loading="lazy" />
          </div>
          <figcaption><strong>Naushad Virani</strong><span>Lead photographer</span></figcaption>
        </figure>
        <div className="about-copy">
          <p className="label"><span className="dot" />Meet the photographer</p>
          <h3 className="about-title">Hi, I'm <em>Naushad Virani</em></h3>
          <p>Every frame we make is more than a picture. It is the quiet before the vows, whether it is <em>Qubool Hai</em>, the pheras or <em>I do</em>, the first look, the hugs after, and the dance floor at midnight, captured honestly, without stiff poses or rushing.</p>
          <ul className="about-chips">
            <li>Based in Atlanta</li>
            <li>Every culture welcome</li>
            <li>Colour &amp; B/W</li>
          </ul>
          <div className="about-actions">
            <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="btn-wa"><WaIcon /><span>Let's chat on WhatsApp</span></a></Magnetic>
            <Magnetic><a href={IG} target="_blank" rel="noopener" className="about-ig"><IgIcon /><span>{HANDLE}</span></a></Magnetic>
          </div>
        </div>
      </div>

      <Marquee className="ticker" speed={40}>
        {['Weddings', 'Nikah', 'Hindu Weddings', 'Sikh Weddings', 'Church Weddings', 'Engagements', 'Baby Showers', 'Eid', 'Diwali', 'Family Events'].map((t) => <span key={t}>✦ {t}</span>)}
      </Marquee>
    </section>
  );
}
