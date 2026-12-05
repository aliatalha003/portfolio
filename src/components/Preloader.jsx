import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_IN_OUT } from '../lib/motion';

const DURATION = 1500;

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone();
      return;
    }

    let raf;
    let timeout;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timeout = setTimeout(onDone, 300);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-4 py-5 text-paper md:px-8"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: EASE_IN_OUT }}
      aria-hidden
    >
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
        <span>Alyaa Talha</span>
        <span>Portfolio ©{new Date().getFullYear()}</span>
      </div>

      <div>
        <div className="font-serif text-2xl italic text-white/60 md:text-4xl">
          design <span className="text-accent">+</span> code
        </div>
        <div className="flex items-end justify-between gap-6">
          <span className="font-display font-extrabold font-condensed leading-[0.8] tracking-tight text-[28vw] md:text-[18vw]">
            {count}
          </span>
          <span className="mb-[2vw] font-mono text-sm text-white/50">%</span>
        </div>
        <div className="mt-4 h-[3px] w-full overflow-hidden bg-white/10">
          <div className="h-full bg-accent" style={{ width: `${count}%` }} />
        </div>
      </div>
    </motion.div>
  );
}
