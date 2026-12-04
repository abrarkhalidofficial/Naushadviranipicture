'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WA, IG, IG_DM, HANDLE, PHONE_DISPLAY } from '@/lib/site';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.giant-char', {
        yPercent: 100, stagger: 0.04, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.giant', start: 'top 95%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <footer className="footer" ref={root}>
      <div className="foot-cols">
        <div><p className="foot-h">WhatsApp</p><a href={WA} target="_blank" rel="noopener">{PHONE_DISPLAY}</a></div>
        <div><p className="foot-h">Instagram</p><a href={IG} target="_blank" rel="noopener">{HANDLE}</a><a href={IG_DM} target="_blank" rel="noopener">DM “BOOK”</a></div>
        <div><p className="foot-h">Menu</p><a href="#about">About</a><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#pricing">Pricing</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a></div>
        <div><p className="foot-h">Back to top</p><a href="#top">↑ Top</a><p className="foot-copy">© {new Date().getFullYear()} Naushad Virani Pictures</p></div>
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
