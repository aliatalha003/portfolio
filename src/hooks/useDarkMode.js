import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';

const getInitial = () => document.documentElement.classList.contains('dark');

const applyTheme = (dark) => {
  document.documentElement.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // storage unavailable (private mode) — theme still applies for this visit
  }
};

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(getInitial);

  useEffect(() => {
    applyTheme(isDark);
  }, [isDark]);

  // Switch theme with a circular reveal from the click position where supported
  const toggle = (e) => {
    const next = !isDark;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduce) {
      setIsDark(next);
      return;
    }

    const x = e?.clientX ?? window.innerWidth / 2;
    const y = e?.clientY ?? 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      applyTheme(next);
      flushSync(() => setIsDark(next));
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  return { isDark, toggle };
};
