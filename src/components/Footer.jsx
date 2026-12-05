import { navLinks, socials, profile } from '../data/portfolio';
import { useDubaiTime } from '../lib/motion';
import { scrollToTarget } from '../lib/lenis';
import SplitChars from './ui/SplitChars';
import RollText from './ui/RollText';

const HEIGHT = 'h-[72svh] md:h-[80vh]';

// The footer sits fixed underneath the page and is uncovered like a curtain
export default function Footer() {
  const time = useDubaiTime();
  const year = new Date().getFullYear();

  return (
    <footer className={`relative ${HEIGHT}`} style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}>
      <div className={`fixed bottom-0 left-0 flex w-full flex-col justify-between bg-ink px-4 pb-4 pt-12 text-paper md:px-8 ${HEIGHT}`}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-3xl italic text-white/60 md:text-5xl">Got an idea?</p>
            <a href="#contact" className="group mt-2 inline-flex items-center gap-3 font-display text-4xl font-bold tracking-tight md:text-6xl">
              <RollText>Let&apos;s talk</RollText>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xl text-on-accent transition-transform duration-500 group-hover:rotate-45 md:h-14 md:w-14">
                ↗
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 font-mono text-[11px] uppercase tracking-[0.15em] md:col-span-6">
            <div>
              <p className="mb-4 text-white/40">Menu</p>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="group">
                      <RollText>{l.label}</RollText>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-white/40">Socials</p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group">
                      <RollText>{s.label}</RollText>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-white/40">Local time</p>
              <p>{time} GST</p>
              <p className="mt-2 normal-case tracking-normal text-white/60">{profile.location}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="overflow-hidden">
            <h2 className="whitespace-nowrap text-center font-display text-[23vw] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] font-condensed">
              <span className="sr-only">{profile.name}</span>
              <SplitChars text={profile.name} stagger={0.04} />
            </h2>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/50 md:text-[11px]">
            <span>© {year} — Designed &amp; built by {profile.name}</span>
            <button onClick={() => scrollToTarget(0)} className="group flex items-center gap-2 whitespace-nowrap text-white/80 hover:text-white">
              <RollText>Back to top</RollText> ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
