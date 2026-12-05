'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WA, WA_BOOK, IG, IG_DM, HANDLE, PHONE_DISPLAY } from '@/lib/site';
import { WaIcon, IgIcon } from './Booking';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

const MENU: [string, string][] = [
  ['About', '#about'], ['Work', '#work'], ['Services', '#services'], ['Portfolio', '#portfolio'],
  ['Pricing', '#pricing'], ['Reviews', '#reviews'], ['FAQ', '#faq'], ['Contact', '#contact'],
];
const EVENTS = ['Weddings of every culture', 'Mehndi, Haldi & Sangeet', 'Engagements', 'Baby showers', 'Eid & Diwali', 'Family portraits'];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.giant-char', {
        yPercent: 100, stagger: 0.04, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.giant', start: 'top 95%' },
      });
      gsap.from('.foot-cta > *', {
        y: 40, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '.foot-cta', start: 'top 85%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={root}>
      <div className="foot-cta">
        <p className="foot-kicker"><span className="live" />Now booking 2027</p>
        <h2 className="foot-title">Have a date in mind?<br /><em>Let's make it unforgettable.</em></h2>
        <div className="foot-actions">
          <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="btn-wa"><WaIcon /><span>Chat on WhatsApp</span></a></Magnetic>
          <Magnetic><a href={IG_DM} target="_blank" rel="noopener" className="btn-ig"><IgIcon /><span>DM on Instagram</span></a></Magnetic>
        </div>
      </div>

      <div className="foot-cols">
        <div className="foot-brand">
          <p className="foot-logo">Naushad Virani<sup>®</sup></p>
          <p className="foot-about">Wedding and event photography for every culture. Based in Atlanta, available to travel.</p>
        </div>
        <div>
          <p className="foot-h">Contact</p>
          <a href={WA} target="_blank" rel="noopener">{PHONE_DISPLAY}</a>
          <a href={IG} target="_blank" rel="noopener">{HANDLE}</a>
          <a href={IG_DM} target="_blank" rel="noopener">DM “BOOK”</a>
        </div>
        <div>
          <p className="foot-h">Menu</p>
          <div className="foot-menu">{MENU.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
        </div>
        <div>
          <p className="foot-h">We photograph</p>
          {EVENTS.map((e) => <span key={e} className="foot-item">{e}</span>)}
        </div>
      </div>

      <div className="foot-bar">
        <p>© {new Date().getFullYear()} Naushad Virani Pictures. All rights reserved.</p>
        <a href="#top" className="foot-top">Back to top <span>↑</span></a>
      </div>

      <p className="giant" aria-label="Naushad Virani">
        {'Naushad Virani'.split('').map((c, i) => (
          <span className="giant-mask" key={i} aria-hidden="true"><span className="giant-char">{c === ' ' ? ' ' : c}</span></span>
        ))}
        <sup>®</sup>
      </p>
    </footer>
  );
}
