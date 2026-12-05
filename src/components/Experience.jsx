import { motion } from 'framer-motion';
import { experience, courses } from '../data/portfolio';
import { EASE_OUT } from '../lib/motion';
import SectionLabel from './ui/SectionLabel';
import SplitChars from './ui/SplitChars';

function Row({ item, index }) {
  return (
    <motion.li
      className="group relative overflow-hidden border-t border-fg/15 last:border-b"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: index * 0.1 }}
    >
      {/* Ink fill sweeping up on hover */}
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-700 ease-in-out-quart group-hover:scale-y-100" />

      <div className="relative grid gap-4 px-1 py-8 transition-colors duration-500 group-hover:text-bg md:grid-cols-12 md:items-baseline md:gap-8 md:px-4 md:py-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60 md:col-span-2">{item.period}</span>
        <div className="md:col-span-6">
          <h3 className="font-display text-3xl font-bold leading-[0.95] tracking-tight md:text-5xl">{item.role}</h3>
          <p className="mt-2 font-serif text-xl italic opacity-80 md:text-2xl">{item.company}</p>
        </div>
        <p className="text-sm leading-relaxed opacity-70 md:col-span-4 md:text-base">{item.description}</p>
      </div>
    </motion.li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-24 md:px-8 md:py-36">
      <SectionLabel index="03">Experience &amp; education</SectionLabel>

      <h2 className="mt-12 font-display text-[clamp(3.5rem,11vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.02em] font-condensed md:mt-20">
        <span className="sr-only">Path so far</span>
        <span className="block">
          <SplitChars text="Path" />{' '}
          <SplitChars text="so far" className="font-serif font-normal normal-case italic" delay={0.15} />
        </span>
      </h2>

      <ul className="mt-14 md:mt-20">
        {experience.map((item, i) => (
          <Row key={item.id} item={item} index={i} />
        ))}
      </ul>

      <div className="mt-24 grid gap-10 md:grid-cols-12">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60 md:col-span-3">Courses &amp; certificates</h3>
        <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-9">
          {courses.map((c, i) => (
            <motion.li
              key={c.title}
              className="border-t border-fg/15 py-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/50">{c.period}</div>
              <div className="mt-2 text-lg font-semibold leading-snug">{c.title}</div>
              <div className="font-serif text-lg italic text-fg/70">{c.org}</div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
