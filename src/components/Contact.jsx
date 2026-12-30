import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';

const EMAIL = 'aniketsingh73842@gmail.com';
const PHONE = '+91 9958482409';
const PHONE_LINK = '+919958482409';

const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [copyState, setCopyState] = useState('idle');
  const resetCopyTimer = useRef(null);

  useEffect(
    () => () => {
      if (resetCopyTimer.current) window.clearTimeout(resetCopyTimer.current);
    },
    [],
  );

  const showCopyState = (state) => {
    setCopyState(state);
    if (resetCopyTimer.current) window.clearTimeout(resetCopyTimer.current);
    resetCopyTimer.current = window.setTimeout(
      () => setCopyState('idle'),
      2400,
    );
  };

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const field = document.createElement('textarea');
        field.value = EMAIL;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard copy was not available');
      }

      showCopyState('copied');
    } catch (error) {
      console.error('Unable to copy the contact email', error);
      showCopyState('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#09090b] px-5 py-24 sm:px-8 md:px-12 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(78,91,130,0.12),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0.15 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-5"
        >
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            04 <span className="mx-2 text-zinc-700">/</span> Get in touch
          </p>
          <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl">
            Let&apos;s create
            <span className="block text-zinc-500">something together.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
            Have a project in mind, want to collaborate, or just say hello?
            I&apos;d love to hear what you&apos;re working on.
          </p>
          <motion.a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's talk")}`}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Let&apos;s talk
            <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
          </motion.a>
        </motion.div>

        <div className="flex flex-col gap-3 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reduceMotion ? 0.15 : 0.6,
              delay: reduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.04] sm:gap-5 sm:p-5"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="flex min-w-0 flex-1 items-center gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition-colors group-hover:text-white sm:size-12">
                <Mail aria-hidden="true" size={19} strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Email
                </span>
                <span className="block break-all text-sm font-medium text-zinc-100 sm:text-base">
                  {EMAIL}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={
                copyState === 'copied'
                  ? 'Email copied to clipboard'
                  : copyState === 'error'
                    ? 'Copy failed. Use the email link instead.'
                    : 'Copy email address'
              }
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/[0.08] px-3 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4"
            >
              {copyState === 'copied' ? (
                <Check aria-hidden="true" size={15} />
              ) : (
                <Copy aria-hidden="true" size={15} />
              )}
              <span className="hidden sm:inline">
                {copyState === 'copied'
                  ? 'Copied'
                  : copyState === 'error'
                    ? 'Copy failed'
                    : 'Copy'}
              </span>
            </button>
          </motion.div>

          <motion.a
            href={`tel:${PHONE_LINK}`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reduceMotion ? 0.15 : 0.6,
              delay: reduceMotion ? 0 : 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-5 sm:p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition-colors group-hover:text-white sm:size-12">
              <Phone aria-hidden="true" size={19} strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Phone
              </span>
              <span className="block text-sm font-medium text-zinc-100 sm:text-base">
                {PHONE}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              size={17}
              strokeWidth={1.7}
              className="ml-auto shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
            />
          </motion.a>

          <p
            role="status"
            aria-live="polite"
            className={`min-h-5 px-1 pt-1 text-xs ${
              copyState === 'error' ? 'text-rose-300' : 'text-zinc-400'
            }`}
          >
            {copyState === 'copied'
              ? 'Email copied to clipboard.'
              : copyState === 'error'
                ? 'Could not copy automatically. Use the email link instead.'
                : ''}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
