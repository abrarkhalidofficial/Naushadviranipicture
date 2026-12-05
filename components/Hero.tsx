'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { full, thumb, WA_BOOK } from '@/lib/site';
import { onReady } from '@/lib/motion';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = [4, 26, 45];
const PHONE = [12, 9, 11];
const NAME = 'Naushad Virani';

export default function Hero() {
  const card = useRef<HTMLDivElement>(null);
  const gl = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const [glReady, setGlReady] = useState(false);
  const [phone, setPhone] = useState(false);

  // WebGL slideshow
  useEffect(() => {
    const isPhone = window.innerWidth < 760;
    setPhone(isPhone);
    let handle: { destroy: () => void; setZoom: (z: number) => void } | null = null;
    let st: ScrollTrigger | null = null;
    let cancelled = false;
    import('./HeroGL').then(({ createHeroGL }) => {
      if (cancelled || !gl.current) return;
      handle = createHeroGL(gl.current, (isPhone ? PHONE : DESKTOP).map((n) => full(n)), () => setGlReady(true));
      st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (s) => handle?.setZoom(s.progress),
      });
    });
    return () => { cancelled = true; st?.kill(); handle?.destroy(); };
  }, []);

  // intro + scroll choreography
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-char', { yPercent: 110 });
      gsap.set('.hero-fade', { opacity: 0, y: 24 });
      gsap.set(card.current, { clipPath: 'inset(8% 6% 8% 6% round 28px)' });

      const off = onReady(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.to(card.current, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'expo.inOut' })
          .to('.hero-char', { yPercent: 0, duration: 1.2, stagger: 0.03 }, 0.35)
          .to('.hero-fade', { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6);
      });

      gsap.to('.hero-brand', {
        yPercent: -35, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(card.current, {
        borderRadius: 48, scale: 0.94, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      return off;
    }, root);
    return () => ctx.revert();
  }, []);

  const first = (phone ? PHONE : DESKTOP)[0];

  return (
    <section className="hero" ref={root} id="top">
      <div className="hero-card" ref={card} data-cursor="Look">
        <div className="hero-fallback" style={{ backgroundImage: `url(${full(first)})`, opacity: glReady ? 0 : 1 }} />
        <div className="hero-gl" ref={gl} />
        <div className="hero-shade" />

        <p className="hero-line hero-fade">Wedding and event photography for every culture, turning fleeting moments, family bonds and shared laughter into memories you keep forever.</p>

        <div className="hero-badge hero-fade">
          <div className="avatars">
            {[12, 27, 34].map((n) => <img key={n} src={thumb(n)} alt="" />)}
          </div>
          <span>Weddings · Events · Festivals</span>
        </div>

        <div className="hero-brand">
          <h1 aria-label="Naushad Virani Pictures">
            <span className="hero-word" aria-hidden="true">
              {NAME.split('').map((c, i) => (
                <span className="hero-mask" key={i}><span className="hero-char">{c === ' ' ? ' ' : c}</span></span>
              ))}
              <sup className="hero-mask"><span className="hero-char">®</span></sup>
            </span>
          </h1>
          <p className="hero-sub hero-fade"><em>Pictures</em>, through our lens</p>
        </div>

        <aside className="hero-glass hero-fade">
          <img src={thumb(14)} alt="Bride in ivory under fairy lights" />
          <div>
            <p className="hg-title">Now booking<br /><em>2027 weddings</em></p>
            <div className="hg-row">
              <span><i className="live" /> Limited dates</span>
              <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="pill pill-light">WhatsApp us</a></Magnetic>
            </div>
          </div>
        </aside>

        <a href="#about" className="scroll-cue hero-fade" aria-label="Scroll down"><span>Scroll</span><i /></a>
      </div>
    </section>
  );
}
