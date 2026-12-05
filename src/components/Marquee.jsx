import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion';
import { marquee } from '../data/portfolio';

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

// A row that drifts on its own and speeds up / reverses with scroll velocity
function Row({ baseVelocity, className }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) direction.current = -1;
    else if (factor.get() > 0) direction.current = 1;
    moveBy += direction.current * moveBy * factor.get();
    baseX.set(baseX.get() + moveBy);
  });

  const items = (
    <span className="flex shrink-0 items-center">
      {marquee.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-[0.35em]">{word}</span>
          <span className="font-serif font-normal italic">✳</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap py-3 md:py-4 ${className}`}>
      <motion.div
        className="flex font-display text-4xl font-extrabold uppercase leading-none font-condensed md:text-7xl"
        style={{ x }}
      >
        {items}
        {items}
        {items}
        {items}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Skills" className="relative h-64 overflow-hidden md:h-96">
      {/* Two bands crossing in an X; on phones they're pulled apart so neither hides the other */}
      <div className="absolute inset-x-0 top-[32%] -translate-y-1/2 rotate-3 scale-110 md:top-1/2">
        <Row baseVelocity={3} className="bg-fg text-bg" />
      </div>
      <div className="absolute inset-x-0 top-[68%] z-10 -translate-y-1/2 -rotate-3 scale-110 md:top-1/2">
        <Row baseVelocity={-3} className="bg-accent text-on-accent" />
      </div>
    </section>
  );
}
