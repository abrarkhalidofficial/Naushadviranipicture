'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getLenis } from '@/lib/motion';
import { WA_BOOK, IG, PHONE_DISPLAY, WA } from '@/lib/site';
import Magnetic from './Magnetic';

const LINKS = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Services', '#services'],
  ['Portfolio', '#portfolio'],
  ['Pricing', '#pricing'],
  ['FAQ', '#faq'],
];

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 300);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop(); else l?.start();
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -90, x: '-50%' }}
        animate={{ y: hidden && !open ? -110 : 0, x: '-50%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="nav-logo" onClick={() => setOpen(false)}>Naushad Virani<sup>®</sup></a>
        <nav className="nav-links">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} className="roll"><span data-text={l}>{l}</span></a>
          ))}
        </nav>
        <Magnetic strength={0.25}>
          <a href={WA_BOOK} target="_blank" rel="noopener" className="nav-cta">Book 2027</a>
        </Magnetic>
        <button className={`burger ${open ? 'on' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-sheet"
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)' }}
            exit={{ clipPath: 'circle(0% at 92% 40px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {LINKS.map(([l, h], i) => (
                <li key={h} className="ms-item">
                  <motion.a
                    href={h}
                    onClick={() => setOpen(false)}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <sup>0{i + 1}</sup>{l}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div className="ms-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <a href={WA} target="_blank" rel="noopener">WhatsApp {PHONE_DISPLAY}</a>
              <a href={IG} target="_blank" rel="noopener">Instagram</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
