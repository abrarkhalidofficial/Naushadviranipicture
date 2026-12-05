'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WA_BOOK, PHONE_DISPLAY } from '@/lib/site';
import Magnetic from './Magnetic';

const QA = [
  ['How far in advance should we book?', 'As early as you can. 2027 dates are open now and popular wedding weekends go first.'],
  ['Which events do you photograph?', 'Weddings of every culture (Nikah, Hindu, Sikh, Christian, civil and interfaith), Mehndi, Haldi, Sangeet, engagements, receptions, baby showers, gender reveals, Aqiqah, birthdays, anniversaries, and festivals like Eid and Diwali.'],
  ['Do you know our traditions?', 'Yes. Tell us about your rituals and the moments that matter most to your family, and we will plan the shot list around them.'],
  ['Do we get black & white photos too?', 'Yes. Every photo is delivered in both colour and black & white.'],
  ['Do you travel for weddings?', 'Yes. Send us your venue and dates and travel will be included in your quotation.'],
  ['How do we book a date?', `Message us on WhatsApp at ${PHONE_DISPLAY}, use the form below, or DM “BOOK” on Instagram. We reply with availability and a quotation.`],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <div className="faq-grid">
        <div className="faq-side">
          <p className="label"><span className="dot" />FAQ</p>
          <h2 className="title">Frequently<br />asked <em>questions</em></h2>
          <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="pill pill-dark">Ask on WhatsApp</a></Magnetic>
        </div>
        <div className="faq-list">
          {QA.map(([q, a], i) => (
            <motion.div key={q} className={`faq-item ${open === i ? 'open' : ''}`}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span><sup>0{i + 1}</sup>{q}</span>
                <motion.i animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.4 }}>+</motion.i>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
