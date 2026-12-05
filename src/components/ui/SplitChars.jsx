import { motion } from 'framer-motion';
import { EASE_OUT } from '../../lib/motion';

const child = {
  hidden: { y: '115%', rotate: 8 },
  show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
};

/**
 * Masked letter-by-letter reveal. `play` drives it on mount (e.g. after the
 * preloader); without `play` it runs the first time it scrolls into view.
 */
export default function SplitChars({ text, className = '', delay = 0, stagger = 0.035, play }) {
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
      : { animate: play ? 'show' : 'hidden' };

  return (
    <motion.span
      aria-hidden
      className={`inline-flex overflow-hidden pb-[0.2em] -mb-[0.2em] pr-[0.04em] ${className}`}
      variants={parent}
      initial="hidden"
      {...trigger}
    >
      {[...text].map((char, i) => (
        <motion.span key={i} variants={child} className="inline-block origin-bottom-left will-change-transform">
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
