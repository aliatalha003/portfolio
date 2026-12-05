import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';
import { projects } from '../data/portfolio';
import { useMediaQuery } from '../lib/motion';
import ProjectCard from './ProjectCard';
import SectionLabel from './ui/SectionLabel';
import SplitChars from './ui/SplitChars';

const count = String(projects.length).padStart(2, '0');

function Intro({ horizontal }) {
  return (
    <div className={`flex flex-col justify-between ${horizontal ? 'h-[72vh] w-[34vw] shrink-0' : 'mb-14'}`}>
      <SectionLabel index="02">Selected work</SectionLabel>
      <div className={horizontal ? '' : 'mt-10'}>
        <h2 className="flex items-start font-display text-[clamp(5rem,16vw,15rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.02em] font-condensed">
          <SplitChars text="Work" />
          <span className="ml-2 mt-[0.4em] font-mono text-sm font-normal tracking-normal md:text-base">({count})</span>
        </h2>
        <p className="mt-6 max-w-sm text-lg leading-snug text-fg/70">
          Shipped websites and product design — from government platforms to e-commerce.
          {horizontal && <span className="font-serif italic text-fg"> Keep scrolling →</span>}
        </p>
      </div>
    </div>
  );
}

function HorizontalGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  // Cards lean into the direction of travel
  const velocity = useVelocity(scrollYProgress);
  const skew = useSpring(useTransform(velocity, [-0.6, 0.6], [5, -5], { clamp: true }), {
    stiffness: 300,
    damping: 50,
  });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <section id="work" ref={sectionRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} className="flex w-max items-end gap-10 px-8" style={{ x, skewX: skew }}>
          <Intro horizontal />
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} horizontal />
          ))}
        </motion.div>

        <div className="absolute inset-x-8 bottom-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60">
          <span>Scroll</span>
          <div className="relative h-px flex-1 bg-fg/15">
            <motion.div className="absolute inset-0 origin-left bg-fg" style={{ scaleX: progress }} />
          </div>
          <span>{count} projects</span>
        </div>
      </div>
    </section>
  );
}

export default function Projects() {
  const horizontal = useMediaQuery('(min-width: 1024px)');

  if (horizontal) return <HorizontalGallery />;

  return (
    <section id="work" className="px-4 py-24 md:px-8">
      <Intro />
      <div className="space-y-16">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
