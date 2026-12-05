import { motion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

export default function ProjectCard({ project, index, horizontal }) {
  const { title, cover, category, year, description, tags, color, link } = project;
  const number = String(index + 1).padStart(2, '0');
  const Tag = link ? 'a' : 'article';
  const linkProps = link ? { href: link, target: '_blank', rel: 'noreferrer' } : {};

  return (
    <Tag
      {...linkProps}
      data-cursor={link ? 'View ↗' : 'Private'}
      className={`group flex flex-col ${horizontal ? 'h-[72vh] w-[min(62vw,58rem)] shrink-0' : 'w-full'}`}
    >
      {/* Typographic cover */}
      <motion.div
        className={`relative overflow-hidden rounded-[1.25rem] text-ink ${horizontal ? 'min-h-0 flex-1' : 'aspect-[4/3]'}`}
        style={{ backgroundColor: color }}
        initial={horizontal ? false : { clipPath: 'inset(100% 0% 0% 0% round 1.25rem)' }}
        whileInView={horizontal ? undefined : { clipPath: 'inset(0% 0% 0% 0% round 1.25rem)' }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      >
        <div
          className="absolute inset-0 opacity-[0.16] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
          style={{ backgroundImage: 'radial-gradient(#0F1411 1.2px, transparent 1.2px)', backgroundSize: '18px 18px' }}
        />

        <div className="absolute inset-x-5 top-5 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] md:text-[11px]">
          <span>{category}</span>
          <span>{year}</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <span className="whitespace-nowrap font-display text-[clamp(3rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.02em] font-condensed transition-transform duration-700 ease-out-expo group-hover:-rotate-3 group-hover:scale-[1.08]">
            {cover}
          </span>
        </div>

        <span className="absolute bottom-5 left-5 font-display text-5xl font-extrabold leading-none text-outline-ink md:text-6xl">
          {number}
        </span>

        <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-lg text-white transition-transform duration-500 ease-out-expo group-hover:rotate-45 md:h-14 md:w-14">
          {link ? '↗' : '✳'}
        </span>
      </motion.div>

      {/* Meta */}
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className={`font-display text-2xl font-semibold tracking-tight md:text-3xl ${horizontal ? 'truncate' : ''}`}>
            <span className="bg-gradient-to-r from-current to-current bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_2px]">
              {title}
            </span>
          </h3>
          <p className={`mt-2 max-w-xl text-sm leading-relaxed text-fg/65 md:text-base ${horizontal ? 'line-clamp-2' : ''}`}>
            {description}
          </p>
        </div>
        <ul className="hidden max-w-[40%] shrink-0 flex-wrap justify-end gap-1.5 lg:flex">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-fg/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg/70">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {!horizontal && (
        <ul className="mt-4 flex flex-wrap gap-1.5 lg:hidden">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-fg/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg/70">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </Tag>
  );
}
