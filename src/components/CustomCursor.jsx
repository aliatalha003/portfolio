import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const SIZES = { default: 14, link: 56, view: 104 };

/**
 * Blend-mode dot that replaces the native cursor on fine pointers.
 * Grows over links; over any `[data-cursor="Label"]` element it becomes a
 * lime disc showing that label.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState('default');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 550, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 550, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest('[data-cursor]');
      if (labelled) {
        setVariant('view');
        setLabel(labelled.dataset.cursor);
      } else if (target?.closest('a, button, input, textarea, label')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };
    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [x, y]);

  if (!enabled) return null;

  const isView = variant === 'view';

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[95] ${isView ? '' : 'mix-blend-difference'}`}
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={`flex items-center justify-center rounded-full ${isView ? 'bg-accent text-on-accent' : 'bg-white'}`}
        animate={{ width: SIZES[variant], height: SIZES[variant] }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <AnimatePresence>
          {isView && (
            <motion.span
              key={label}
              className="whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-wider"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
