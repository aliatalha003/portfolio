import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion';
import { toolkit, projects, profile } from '../data/portfolio';
import { EASE_OUT } from '../lib/motion';
import SectionLabel from './ui/SectionLabel';
import RollText from './ui/RollText';

// Words wrapped in *asterisks* render in italic serif
const STATEMENT =
  "I'm Alyaa — a frontend developer & UI/UX designer who turns *Figma* ideas into *accessible,* responsive websites. For two years at Datacell Solutions I've crafted interfaces for government entities and brands, built with React, Next.js & Tailwind. I also have strong hands-on experience using AI tools like *Claude* and *Figma* *Make* to build websites and designs.";

function Word({ children, progress, range, serif }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.22em] inline-block ${serif ? 'font-serif font-normal italic' : ''}`}
    >
      {children}
    </motion.span>
  );
}

function ScrollRevealText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');

  return (
    <p
      ref={ref}
      aria-label={text.replaceAll('*', '')}
      className="font-display text-[clamp(1.9rem,4.6vw,4.4rem)] font-medium leading-[1.05] tracking-[-0.02em]"
    >
      {words.map((word, i) => {
        const serif = word.startsWith('*');
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} serif={serif}>
            {word.replaceAll('*', '')}
          </Word>
        );
      })}
    </p>
  );
}

function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 2, ease: EASE_OUT, onUpdate: setValue });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 2, suffix: '+', label: 'Years at Datacell' },
  { to: projects.length, label: 'Featured projects' },
  { to: 3.717, decimals: 3, label: 'GPA — Ain Shams Univ.' },
];

export default function About() {
  return (
    <section id="about" className="px-4 py-24 md:px-8 md:py-36">
      <SectionLabel index="01">About</SectionLabel>

      <div className="mt-12 max-w-[85rem] md:mt-20">
        <ScrollRevealText text={STATEMENT} />
      </div>

      <div className="mt-20 grid gap-16 md:mt-32 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="grid grid-cols-3 gap-4 md:grid-cols-1 md:gap-10">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
                className="border-t border-fg/15 pt-4"
              >
                <div className="font-display text-4xl font-extrabold tracking-tight font-condensed md:text-7xl">
                  <CountUp {...s} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-fg/60 md:text-[11px]">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="group mt-12 inline-flex items-center gap-3 rounded-full border border-fg/20 px-6 py-3 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            <RollText>Download CV</RollText>
            <span className="transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
          </a>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60">Toolkit</h3>
          <ul>
            {toolkit.map((row, i) => (
              <motion.li
                key={row.group}
                className="group relative grid gap-3 py-6 md:grid-cols-[11rem_1fr] md:gap-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
              >
                <motion.span
                  className="absolute inset-x-0 top-0 h-px origin-left bg-fg/20"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: EASE_OUT, delay: i * 0.08 }}
                />
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-fg/50">0{i + 1}</span>
                  <span className="font-serif text-2xl italic">{row.group}</span>
                </span>
                <span className="flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-fg/15 px-3.5 py-1.5 text-sm transition-colors duration-300 hover:border-transparent hover:bg-accent hover:text-on-accent"
                    >
                      {item}
                    </span>
                  ))}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
