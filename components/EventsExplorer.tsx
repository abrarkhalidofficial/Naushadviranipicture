'use client';
import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { EVENT_GROUPS } from '@/lib/events';
import { thumb } from '@/lib/site';

// A photo to go with each group (same order as EVENT_GROUPS).
const GROUP_IMG = [10, 36, 53, 49, 48];
const ease = [0.22, 1, 0.36, 1] as any;

export default function EventsExplorer() {
  const [tab, setTab] = useState(0);
  const g = EVENT_GROUPS[tab];

  return (
    <div className="ev">
      <div className="ev-side">
        <p className="ev-kicker">✦ Every culture welcome</p>
        <h3 className="ev-title">All the events<br /><em>we photograph</em></h3>
        <LayoutGroup>
          <div className="ev-tabs" role="tablist" aria-label="Event types">
            {EVENT_GROUPS.map((grp, i) => (
              <button key={grp.title} role="tab" aria-selected={tab === i}
                className={`ev-tab ${tab === i ? 'on' : ''}`} onClick={() => setTab(i)}>
                {tab === i && <motion.span layoutId="ev-pill" className="ev-tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="ev-tab-num">0{i + 1}</span>
                <span className="ev-tab-text">{grp.title}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div className="ev-panel" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div key={g.title} className="ev-panel-inner"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.div className="ev-photo"
              initial={{ clipPath: 'inset(0 0 100% 0 round 20px)' }} animate={{ clipPath: 'inset(0 0 0% 0 round 20px)' }}
              transition={{ duration: 0.9, ease }}>
              <img src={thumb(GROUP_IMG[tab] ?? 10)} alt="" />
              <span>{g.title}</span>
            </motion.div>
            <ul className="ev-pills">
              {g.items.map((it, i) => (
                <motion.li key={it}
                  initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.08 + i * 0.045, duration: 0.6, ease }}>
                  {it}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <a href="#contact" className="ev-cta">Don't see your event? Ask us <span>↗</span></a>
      </div>
    </div>
  );
}
