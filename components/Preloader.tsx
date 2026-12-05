'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { markReady } from '@/lib/motion';
import { getLenis } from '@/lib/motion';

const WORDS = ['Weddings', 'Mehndi', 'Sangeet', 'Eid', 'Diwali', 'Forever'];

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [word, setWord] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('is-loading');
    getLenis()?.stop();
    const start = performance.now();
    const MIN = 1400;
    let loaded = false;
    const finishLoad = () => { loaded = true; };
    if (document.readyState === 'complete') finishLoad();
    else window.addEventListener('load', finishLoad, { once: true });
    const failsafe = setTimeout(finishLoad, 3000);

    let raf = 0;
    const step = () => {
      const t = Math.min((performance.now() - start) / MIN, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const target = loaded ? eased * 100 : Math.min(eased * 100, 88);
      setCount(Math.round(target));
      if (target >= 100) {
        setTimeout(() => {
          setDone(true);
          // start the hero intro while the curtain lifts, not after
          document.documentElement.classList.remove('is-loading');
          getLenis()?.start();
          markReady();
        }, 150);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const wi = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 380);
    return () => { cancelAnimationFrame(raf); clearInterval(wi); clearTimeout(failsafe); };
  }, []);

  return (
    <AnimatePresence
    >
      {!done && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pl-top">
            <span>Naushad Virani Pictures</span>
            <span>Wedding &amp; event photography</span>
          </div>
          <div className="pl-word" aria-hidden="true">
            <AnimatePresence mode="popLayout">
              <motion.em
                key={word}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-110%' }}
                transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
              >
                {WORDS[word]}
              </motion.em>
            </AnimatePresence>
          </div>
          <div className="pl-bottom">
            <div className="pl-bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
            <span className="pl-count">{String(count).padStart(3, '0')}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
