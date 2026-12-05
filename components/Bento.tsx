'use client';
import { ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { thumb, IG, WA_BOOK } from '@/lib/site';
import { isTouch } from '@/lib/motion';

/** Card that tilts toward the pointer in 3D. */
function Tilt({ children, className = '', href }: { children: ReactNode; className?: string; href?: string }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 150, damping: 18 });
  const onMove = (e: React.PointerEvent) => {
    if (isTouch()) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { mx.set(0.5); my.set(0.5); };
  const props = {
    className: `b ${className}`,
    style: { rotateX: rx, rotateY: ry, transformPerspective: 900 },
    onPointerMove: onMove, onPointerLeave: reset,
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px' },
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as any },
  };
  return href
    ? <motion.a {...props} href={href} target="_blank" rel="noopener">{children}</motion.a>
    : <motion.div {...props}>{children}</motion.div>;
}

export default function Bento() {
  return (
    <section className="why">
      <h2 className="title center">Why hire us for<br /><em>your wedding</em></h2>
      <div className="bento">
        <Tilt className="b-stack">
          <div className="stack">
            {[3, 9, 38].map((n) => <img key={n} src={thumb(n)} alt="" loading="lazy" />)}
          </div>
          <p className="stat stat-word">One <em>team</em></p>
          <p className="small">Weddings of every culture, engagements, baby showers and festivals, all covered by one team with one consistent look.</p>
        </Tilt>
        <Tilt className="b-mosaic">
          {[1, 5, 13, 17, 22, 37, 46, 50, 59].map((n, i) => (
            <motion.img key={n} src={thumb(n)} alt="" loading="lazy"
              initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
          ))}
        </Tilt>
        <Tilt className="b-photo" href={IG}>
          <img src={thumb(35)} alt="Black and white bridal portrait" loading="lazy" />
          <span className="b-tag">Follow on Instagram ↗</span>
        </Tilt>
        <Tilt className="b-text">
          <p className="stat stat-word">Colour <em>&amp; B/W</em></p>
          <p className="small">Every photo, both ways: rich colour <em>and</em> timeless black &amp; white.</p>
        </Tilt>
        <Tilt className="b-photo">
          <img src={thumb(49)} alt="Mehndi decor details" loading="lazy" />
          <span className="b-tag">Every detail, noticed</span>
        </Tilt>
        <Tilt className="b-text b-dark" href={WA_BOOK}>
          <p className="stat stat-word">Hire <em>us</em></p>
          <p className="small">Now booking 2027 weddings. Send your date on WhatsApp and we will reply personally.</p>
        </Tilt>
      </div>
    </section>
  );
}
