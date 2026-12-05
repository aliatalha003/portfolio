import { motion } from 'framer-motion';
import { EASE_OUT } from '../../lib/motion';

export default function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60">
      <span>({index})</span>
      <span>{children}</span>
      <motion.span
        className="h-px flex-1 origin-left bg-fg/20"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      />
    </div>
  );
}
