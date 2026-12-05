import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';
import SplitChars from './ui/SplitChars';
import Magnetic from './ui/Magnetic';

function SpinningBadge() {
  return (
    <span className="relative mx-[0.06em] inline-flex h-[0.82em] w-[0.82em] shrink-0 items-center justify-center self-center rounded-full bg-accent text-on-accent">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="font-mono" fontSize="10.5" fontWeight="500" letterSpacing="1" fill="currentColor">
          <textPath href="#badge-circle" textLength="230">
            OPEN TO WORK • BASED IN UAE •
          </textPath>
        </text>
      </svg>
      <span className="font-serif text-[0.32em] italic leading-none">✳</span>
    </span>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);

  // Lines drift apart as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scrollX1 = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const scrollX2 = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const scrollX3 = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // ...and lean subtly against the pointer
  const mouse = useMotionValue(0);
  const smooth = useSpring(mouse, { stiffness: 70, damping: 20 });
  const mouseX1 = useTransform(smooth, (v) => v * -28);
  const mouseX2 = useTransform(smooth, (v) => v * 36);
  const mouseX3 = useTransform(smooth, (v) => v * -18);

  const onMouseMove = (e) => mouse.set(e.clientX / window.innerWidth - 0.5);

  const line = 'flex items-center whitespace-nowrap';
  const reveal = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: EASE_OUT, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-8 pt-24 md:px-8"
    >
      <motion.div
        className="flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60"
        {...reveal(0.1)}
      >
        <span>Portfolio — ©{new Date().getFullYear()}</span>
        <span className="hidden md:block">Design · Code · Figma</span>
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent ring-1 ring-fg/30" />
          </span>
          Available for work
        </span>
      </motion.div>

      <h1 className="my-10 select-none font-display text-[22vw] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] font-condensed md:text-[clamp(3.4rem,14.5vw,16rem)]">
        <span className="sr-only">Alyaa Talha — Frontend developer and UI/UX designer</span>

        <motion.span className="block" style={{ x: scrollX1 }}>
          <motion.span className={line} style={{ x: mouseX1 }}>
            <SplitChars text="Frontend" play={ready} delay={0.15} />
            <motion.span
              aria-hidden
              className="ml-auto hidden max-w-[12rem] self-end whitespace-normal pb-[1.5vw] font-mono text-[11px] font-normal normal-case leading-relaxed tracking-normal text-fg/60 lg:block"
              {...reveal(1)}
            >
              (01) — Designed in Figma, shipped in React &amp; Next.js.
            </motion.span>
          </motion.span>
        </motion.span>

        <motion.span className="block" style={{ x: scrollX2 }}>
          <motion.span className={`${line} justify-end`} style={{ x: mouseX2 }}>
            <SplitChars
              text="developer &"
              play={ready}
              delay={0.35}
              className="font-serif font-normal normal-case italic tracking-[-0.03em]"
            />
          </motion.span>
        </motion.span>

        <motion.span className="block" style={{ x: scrollX3 }}>
          <motion.span className={line} style={{ x: mouseX3 }}>
            <motion.span
              aria-hidden
              className="inline-flex"
              initial={{ scale: 0, rotate: -120 }}
              animate={ready ? { scale: 1, rotate: 0 } : {}}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.9 }}
            >
              <SpinningBadge />
            </motion.span>
            <SplitChars text="Designer" play={ready} delay={0.55} />
            <motion.sup
              aria-hidden
              className="ml-3 mt-[clamp(1rem,2.6vw,2.75rem)] hidden self-start font-mono text-[clamp(0.7rem,1.3vw,1.1rem)] font-medium tracking-normal sm:block"
              {...reveal(1.1)}
            >
              (UI/UX)
            </motion.sup>
          </motion.span>
        </motion.span>
      </h1>

      <motion.div style={{ opacity: fade }} className="grid items-end gap-8 md:grid-cols-12">
        <motion.p className="max-w-md text-lg leading-snug text-fg/75 md:col-span-5 md:text-xl" {...reveal(1.05)}>
          Hi, I&apos;m <span className="font-semibold text-fg">Alyaa</span> — I build responsive, accessible
          websites for government entities and brands across the UAE, at{' '}
          <span className="font-serif text-[1.15em] italic text-fg">Datacell Solutions</span>.
        </motion.p>

        <motion.div
          className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60 md:col-span-4 md:flex md:justify-center"
          {...reveal(1.2)}
        >
          <span className="relative h-10 w-px overflow-hidden bg-fg/15">
            <motion.span
              className="absolute left-0 top-0 h-1/2 w-px bg-fg"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          Scroll to explore
        </motion.div>

        <motion.div className="flex md:col-span-3 md:justify-end" {...reveal(1.3)}>
          <Magnetic strength={0.4}>
            <a
              href="#work"
              className="group relative flex h-28 w-28 flex-col items-center justify-center gap-1 overflow-hidden rounded-full bg-accent text-on-accent md:h-36 md:w-36"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-ink transition-transform duration-500 ease-in-out-quart group-hover:scale-y-100" />
              <span className="relative text-sm font-semibold transition-colors duration-500 group-hover:text-paper">
                See my work
              </span>
              <ArrowDown
                size={18}
                className="relative transition-all duration-500 group-hover:translate-y-1 group-hover:text-paper"
              />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
