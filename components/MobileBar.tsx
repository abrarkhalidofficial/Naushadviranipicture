'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { WA_BOOK, IG } from '@/lib/site';
import { IgIcon } from './Booking';

/** Phone-only booking bar: appears after the hero, hides over the booking section. */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const hero = document.querySelector('.hero');
      const contact = document.querySelector('#contact');
      if (!hero || !contact) return;
      const past = hero.getBoundingClientRect().bottom < 80;
      const atContact = contact.getBoundingClientRect().top < window.innerHeight * 0.85;
      setShow(past && !atContact);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <motion.div className="mbar" initial={false} animate={{ y: show ? 0 : 140 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <a href="#portfolio" className="mbar-link">Portfolio</a>
      <a href={WA_BOOK} target="_blank" rel="noopener" className="mbar-book">Book on WhatsApp</a>
      <a href={IG} target="_blank" rel="noopener" className="mbar-ig" aria-label="Instagram"><IgIcon /></a>
    </motion.div>
  );
}
