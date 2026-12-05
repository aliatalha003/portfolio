import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { navLinks, socials, profile } from '../data/portfolio';
import { EASE_IN_OUT, EASE_OUT, useDubaiTime } from '../lib/motion';
import { getLenis } from '../lib/lenis';
import RollText from './ui/RollText';

export default function Navbar({ isDark, toggleDark, ready }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useDubaiTime();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 40);
  });

  // Freeze page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled && !open ? 'bg-bg/75 backdrop-blur-md' : ''
        }`}
        initial={{ y: '-100%' }}
        animate={{ y: ready && (!hidden || open) ? '0%' : '-100%' }}
        transition={{ duration: 0.7, ease: EASE_IN_OUT }}
      >
        <nav className={`flex items-center justify-between px-4 py-4 md:px-8 ${open ? 'text-bg' : ''}`}>
          <a href="#top" className="group flex items-baseline gap-1 font-display text-lg font-bold tracking-tight">
            <RollText>{profile.name}</RollText>
            <span className="font-mono text-[10px] font-normal opacity-60">©{String(new Date().getFullYear()).slice(2)}</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a href={link.href} className="group flex items-baseline gap-1.5 text-sm font-medium">
                  <span className="font-mono text-[10px] text-fg/50">0{i + 1}</span>
                  <RollText>{link.label}</RollText>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-fg/60 lg:block">
              DXB {time}
            </span>

            <button
              onClick={toggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border transition-colors ${
                open ? 'border-bg/25' : 'border-fg/15 hover:border-fg/40'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ y: 20, rotate: -90, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  exit={{ y: -20, rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                  {isDark ? <Moon size={16} /> : <Sun size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg md:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <RollText>Let&apos;s talk</RollText>
            </a>

            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`group h-10 rounded-full px-4 font-mono text-xs uppercase tracking-widest md:hidden ${
                open ? 'bg-bg text-fg' : 'bg-fg text-bg'
              }`}
            >
              <RollText>{open ? 'Close' : 'Menu'}</RollText>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-fg px-4 pb-8 pt-28 text-bg md:hidden"
            initial={{ clipPath: 'circle(0% at 90% 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at 90% 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at 90% 2.5rem)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 font-display text-[15vw] font-extrabold uppercase leading-[0.95] font-condensed"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.25 + i * 0.07 }}
                  >
                    <span className="font-mono text-xs font-normal opacity-50">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
            >
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100">
                  {s.label} ↗
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
