'use client';
import { motion } from 'motion/react';
import { WA, IG_DM } from '@/lib/site';
import { WaIcon, IgIcon } from './Booking';
import Magnetic from './Magnetic';
import Marquee from './Marquee';

type Review = {
  /** Shown under the chat. Use the client's name only with their permission. */
  who: string;
  event: string;
  /** Each item is one chat bubble, copied word for word from the real message. */
  bubbles: string[];
};

// Real messages from clients only. To add one, copy the text exactly as they sent it.
const REVIEWS: Review[] = [
  {
    who: 'Wedding client',
    event: 'Wedding photos, album & highlight video',
    bubbles: [
      'Omg yay!!! Thank you 😊😊😊',
      'How long does it usually take for the album? Also anywhere I can leave a review for you guys? Even the highlight video and all the photos came out so so beautiful, thank you both so much 😊',
    ],
  },
];

// What we promise every couple (our own words, not client quotes).
const PROMISES = [
  'Two photographers on your wedding day',
  'Every photo hand-edited',
  'Colour and black & white',
  'Candid moments, no stiff poses',
  'Premium 20-sheet wedding albums',
  'Weddings of every culture',
  'Baby showers, Eid & Diwali',
  'Calm, friendly and on time',
  'Based in Atlanta, ready to travel',
];

const ease = [0.22, 1, 0.36, 1] as any;
const REVIEW_MSG = `${WA}?text=${encodeURIComponent("Hi Naushad Virani Pictures! Here is my review: ")}`;

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="rv-head">
        <div>
          <p className="label"><span className="dot" />Kind words</p>
          <h2 className="title">In our clients'<br /><em>own words</em></h2>
        </div>
        <p className="rv-sub">Real messages, shared as they were sent to us.</p>
      </div>

      <div className="rv-promise">
        <Marquee speed={45}>
          {PROMISES.map((t) => <span key={t} className="rv-pill"><i>✦</i>{t}</span>)}
        </Marquee>
        <Marquee speed={-35}>
          {[...PROMISES].reverse().map((t) => <span key={t} className="rv-pill rv-pill-dark"><i>✦</i>{t}</span>)}
        </Marquee>
      </div>

      {/* 1-2 reviews: side by side with the invite card. 3 or more: a swipeable row of reviews. */}
      <div className={REVIEWS.length >= 3 ? 'rv-grid rv-many' : 'rv-grid'}>
        {REVIEWS.map((r, i) => (
          <motion.figure key={i} className="rv-card"
            initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }} transition={{ delay: i * 0.1, duration: 1, ease }}>
            <div className="rv-chat">
              {r.bubbles.map((b, j) => (
                <motion.p key={j} className="rv-bubble"
                  initial={{ opacity: 0, y: 16, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: 0.3 + j * 0.25, duration: 0.7, ease }}>{b}</motion.p>
              ))}
            </div>
            <figcaption>
              <span className="rv-tag">Real message</span>
              <strong>{r.who}</strong>
              <span>{r.event}</span>
            </figcaption>
          </motion.figure>
        ))}

        <motion.div className="rv-card rv-cta"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }} transition={{ delay: 0.15, duration: 1, ease }}>
          <p className="rv-quote">“</p>
          <h3>Worked with us?<br /><em>We'd love to hear from you.</em></h3>
          <p className="rv-cta-text">Send us a few words about your day. With your permission, we'll share it here.</p>
          <div className="rv-actions">
            <Magnetic><a href={REVIEW_MSG} target="_blank" rel="noopener" className="btn-wa"><WaIcon /><span>Send a review</span></a></Magnetic>
            <Magnetic><a href={IG_DM} target="_blank" rel="noopener" className="btn-ig"><IgIcon /><span>Instagram</span></a></Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
