'use client';
import { useEffect, useMemo, useState, useCallback } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { PHOTOS, thumb, full, altFor, Cat, CAT_LABEL } from '@/lib/site';
import { getLenis } from '@/lib/motion';

type Filter = 'all' | Cat;
const FILTERS: Filter[] = ['all', 'nikah', 'mehndi', 'white', 'details'];
const num = (f: string) => f.replace(/\D/g, '');

function useCols() {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const f = () => setCols(window.innerWidth < 760 ? 2 : window.innerWidth < 1100 ? 3 : 4);
    f(); window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return cols;
}

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const cols = useCols();

  const list = useMemo(() => PHOTOS.filter((p) => filter === 'all' || p.cats.includes(filter)), [filter]);

  // balanced masonry columns
  const columns = useMemo(() => {
    const c: { p: typeof PHOTOS[0]; i: number }[][] = Array.from({ length: cols }, () => []);
    const h = new Array(cols).fill(0);
    list.forEach((p, i) => {
      const k = h.indexOf(Math.min(...h));
      c[k].push({ p, i });
      h[k] += p.h / p.w;
    });
    return c;
  }, [list, cols]);

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const l = getLenis(); l?.stop();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); l?.start(); };
  }, [open, go]);

  const cur = open !== null ? list[open] : null;

  return (
    <section className="portfolio" id="portfolio">
      <div className="port-head">
        <div>
          <p className="label"><span className="dot" />Portfolio</p>
          <h2 className="title">Moments we <em>never skip</em></h2>
        </div>
        <LayoutGroup id="filters">
          <div className="filters" role="tablist">
            {FILTERS.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="filter-text">{f === 'all' ? 'All' : CAT_LABEL[f]}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div className="gallery" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {columns.map((col, ci) => (
          <div className="g-col" key={ci}>
            <AnimatePresence mode="popLayout">
              {col.map(({ p, i }) => (
                <motion.figure
                  layout
                  key={p.file}
                  className="g-item"
                  data-cursor="View"
                  initial={{ opacity: 0, scale: 0.92, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setOpen(i)}
                >
                  <img src={thumb(num(p.file))} alt={altFor(p)} loading="lazy" width={p.w} height={p.h} />
                  <figcaption>{CAT_LABEL[p.cats.includes('details') ? 'details' : p.cats[0]]}</figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div className="lightbox" role="dialog" aria-label="Photo viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={cur.file}
                className="lb-img"
                src={full(num(cur.file))}
                alt={altFor(cur)}
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => { if (info.offset.x < -70) go(1); else if (info.offset.x > 70) go(-1); }}
              />
            </AnimatePresence>
            <button className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo">←</button>
            <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo">→</button>
            <div className="lb-count">{String(open! + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
