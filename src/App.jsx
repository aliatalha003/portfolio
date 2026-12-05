import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useDarkMode } from './hooks/useDarkMode';
import { useLenis, getLenis, useAnchorScroll } from './lib/lenis';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const { isDark, toggle } = useDarkMode();
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useLenis();

  // Hold the page still behind the preloader
  useEffect(() => {
    if (!loading) return;
    window.scrollTo(0, 0);
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
    };
  }, [loading]);

  useAnchorScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay overflow-x-clip">
        <AnimatePresence>{loading && <Preloader key="preloader" onDone={finishLoading} />}</AnimatePresence>
        <CustomCursor />
        <ScrollProgress />
        <Navbar isDark={isDark} toggleDark={toggle} ready={!loading} />
        <main className="relative bg-bg">
          <Hero ready={!loading} />
          <Marquee />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
