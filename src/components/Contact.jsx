import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import { EASE_OUT } from '../lib/motion';
import SectionLabel from './ui/SectionLabel';
import SplitChars from './ui/SplitChars';
import RollText from './ui/RollText';
import Magnetic from './ui/Magnetic';

function Field({ label, as = 'input', ...props }) {
  const Comp = as;
  return (
    <label className="group block">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg/50">{label}</span>
      <span className="relative mt-2 block">
        <Comp
          {...props}
          className="w-full resize-none border-b border-fg/20 bg-transparent pb-3 text-lg outline-none placeholder:text-fg/30"
        />
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-fg transition-transform duration-500 ease-out-expo group-focus-within:scale-x-100" />
      </span>
    </label>
  );
}

// Web3Forms access key. It's public by design (it can only deliver to my inbox), so it lives in the code.
const WEB3FORMS_KEY = '09f61a04-bff8-42e2-aab6-b3a6fabcaa49';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Portfolio contact form',
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: e.target.botcheck.checked,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="px-4 py-24 md:px-8 md:py-36">
      <SectionLabel index="04">Contact</SectionLabel>

      <h2 className="mt-12 font-display text-[clamp(3.5rem,13vw,14rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.02em] font-condensed md:mt-20">
        <span className="sr-only">Let&apos;s build something great</span>
        <span className="block">
          <SplitChars text="Let's build" />
        </span>
        <span className="flex items-center justify-end gap-[0.15em]">
          <SplitChars text="something" className="font-serif font-normal normal-case italic" delay={0.2} />
          <SplitChars text="great" delay={0.35} />
        </span>
      </h2>

      <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg/50">Email me</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group break-all font-display text-2xl font-semibold tracking-tight md:text-4xl"
            >
              <span className="bg-gradient-to-r from-current to-current bg-[length:100%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:0%_2px]">
                {profile.email}
              </span>
            </a>
            <button
              onClick={copyEmail}
              aria-label="Copy email address"
              className="relative flex h-10 items-center gap-2 rounded-full border border-fg/20 px-4 font-mono text-[11px] uppercase tracking-widest transition-colors hover:border-fg"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'done' : 'copy'}
                  className="flex items-center gap-2"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <ul className="mt-14">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-t border-fg/15 py-5 last:border-b"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-display text-2xl font-semibold">
                      <RollText>{s.label}</RollText>
                    </span>
                    <span className="font-mono text-[11px] text-fg/50">@{s.handle}</span>
                  </span>
                  <ArrowUpRight size={20} className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                className="flex h-full min-h-[22rem] flex-col items-start justify-center rounded-[1.25rem] bg-accent p-10 text-on-accent"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <span className="font-display text-5xl font-extrabold uppercase font-condensed">Thank you!</span>
                <p className="mt-3 max-w-sm">Your message is on its way to my inbox. I&apos;ll get back to you soon.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 font-mono text-[11px] uppercase tracking-widest underline">
                  Write another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
              >
                <div className="grid gap-10 sm:grid-cols-2">
                  <Field label="Your name" type="text" required value={form.name} onChange={update('name')} placeholder="Jane Doe" />
                  <Field label="Your email" type="email" required value={form.email} onChange={update('email')} placeholder="jane@company.com" />
                </div>
                <Field
                  label="Tell me about your project"
                  as="textarea"
                  rows={4}
                  required
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Hi Alyaa, I'd love to…"
                />
                {/* Honeypot: hidden from people, bots tick it and get filtered out */}
                <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
                <div className="flex flex-wrap items-center gap-6">
                  <Magnetic strength={0.3}>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-fg text-bg disabled:opacity-70 md:h-36 md:w-36"
                    >
                      <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-accent transition-transform duration-500 ease-in-out-quart group-hover:scale-y-100" />
                      <span className="relative font-semibold transition-colors duration-500 group-hover:text-on-accent">
                        {status === 'sending' ? 'Sending…' : 'Send it ↗'}
                      </span>
                    </button>
                  </Magnetic>
                  {status === 'error' && (
                    <p role="alert" className="max-w-xs text-sm text-red-600 dark:text-red-400">
                      Something went wrong sending your message. Please try again, or email me directly at{' '}
                      <a href={`mailto:${profile.email}`} className="underline">
                        {profile.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
