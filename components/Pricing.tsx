'use client';
import { motion } from 'motion/react';
import { WA } from '@/lib/site';
import Magnetic from './Magnetic';

type Plan = {
  name: string;
  tag: string;
  price: string;
  unit: string;
  intro: string;
  points: string[];
  featured?: boolean;
  cta: string;
  msg: string;
};

// Edit prices and details here.
const PLANS: Plan[] = [
  {
    name: 'Baby Shower & Events',
    tag: 'Family events',
    price: '$1,500',
    unit: 'per event',
    intro: 'Baby showers, engagements, birthdays and family get-togethers, photographed calmly and beautifully.',
    points: [
      'Up to 5 hours of coverage (for example 10am to 3pm)',
      'Every photo hand-edited',
      'All photos in high resolution',
    ],
    cta: 'Book this package',
    msg: "Hi Naushad Virani Pictures! I'm interested in the Baby Shower & Events package ($1,500). My date and venue: ",
  },
  {
    name: 'Wedding Day',
    tag: 'Signature',
    price: '$3,100',
    unit: 'per wedding day',
    intro: 'Your big day told like a film, from getting ready to the Baraat, by two photographers.',
    points: [
      'Two photographers',
      'Coverage up to the Baraat',
      'One wedding album, 20 sheets',
      'Every photo hand-edited, in high resolution',
      'Photography only',
    ],
    featured: true,
    cta: 'Book the wedding package',
    msg: "Hi Naushad Virani Pictures! I'm interested in the Wedding Day package ($3,100). My wedding date and venue: ",
  },
  {
    name: 'Full Wedding',
    tag: 'Made for you',
    price: 'Custom',
    unit: 'quotation',
    intro: 'Mehndi, Nikah, Baraat and Walima, or a multi-day celebration. We plan it around your events.',
    points: [
      'Coverage for every function you need',
      'Extra hours, photographers or albums',
      'Destination and travel weddings',
      'A quotation made for your plans',
    ],
    cta: 'Get a quotation',
    msg: "Hi Naushad Virani Pictures! I'd like a custom quotation. My events, dates and venue: ",
  },
];

const ease = [0.22, 1, 0.36, 1] as any;

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pr-head">
        <p className="label"><span className="dot" />Pricing</p>
        <h2 className="title">Simple packages,<br /><em>beautiful photos</em></h2>
        <p className="pr-sub">Clear prices for Atlanta and nearby. Travelling further? Message us and we will add travel to your quotation.</p>
      </div>

      <div className="pr-grid">
        {PLANS.map((p, i) => (
          <motion.article
            key={p.name}
            className={`pr-card${p.featured ? ' pr-featured' : ''}`}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: i * 0.12, duration: 1, ease }}
            whileHover={{ y: -8 }}
          >
            <div className="pr-top">
              <span className="pr-tag">{p.tag}</span>
              <h3 className="pr-name">{p.name}</h3>
            </div>
            <p className="pr-price">
              <motion.span
                initial={{ y: '100%' }} whileInView={{ y: '0%' }} viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.12, duration: 1, ease }}
              >{p.price}</motion.span>
            </p>
            <p className="pr-unit">{p.unit}</p>
            <p className="pr-intro">{p.intro}</p>
            <ul className="pr-list">
              {p.points.map((pt) => <li key={pt}><i aria-hidden="true">✦</i>{pt}</li>)}
            </ul>
            <Magnetic>
              <a
                href={`${WA}?text=${encodeURIComponent(p.msg)}`}
                target="_blank" rel="noopener"
                className={`pill ${p.featured ? 'pill-light' : 'pill-dark'} pr-cta`}
                data-cursor="WhatsApp"
              >{p.cta} ↗</a>
            </Magnetic>
          </motion.article>
        ))}
      </div>
      <p className="pr-note">Not sure which package fits? Message us on WhatsApp and we will help you choose.</p>
    </section>
  );
}
