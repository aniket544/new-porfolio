import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SiDjango, SiGithub, SiJavascript, SiPython, SiReact } from 'react-icons/si';
import { twMerge } from 'tailwind-merge';

const DELAY_IN_MS = 2500;
const TRANSITION_DURATION_IN_SECS = 1.5;

const technologyLogos = [
  { label: 'Python', icon: <SiPython aria-hidden="true" />, className: 'bg-[#1e1e1e] text-[#3776ab]' },
  { label: 'React', icon: <SiReact aria-hidden="true" />, className: 'bg-[#1e1e1e] text-[#61dafb]' },
  { label: 'JavaScript', icon: <SiJavascript aria-hidden="true" />, className: 'bg-[#f7df1e] text-[#1e1e1e]' },
  { label: 'GitHub', icon: <SiGithub aria-hidden="true" />, className: 'bg-[#f4f4f5] text-[#18181b]' },
  { label: 'Django', icon: <SiDjango aria-hidden="true" />, className: 'bg-[#092e20] text-[#44b78b]' },
];

export function LogoItem({ children, className, label }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={twMerge(
        'grid h-36 w-52 place-content-center rounded-lg bg-zinc-700 text-6xl text-zinc-50',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function LogoRolodex({ items }) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const itemCount = items.length;

  useEffect(() => {
    if (prefersReducedMotion || itemCount < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % itemCount);
    }, DELAY_IN_MS);

    return () => window.clearInterval(intervalId);
  }, [itemCount, prefersReducedMotion]);

  if (itemCount === 0) return null;

  const activeItem = items[index % itemCount];

  return (
    <div
      role="img"
      className="relative z-0 h-44 w-60 shrink-0 rounded-xl border border-zinc-700 bg-zinc-800"
      style={{ transform: 'rotateY(-20deg)', transformStyle: 'preserve-3d' }}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          aria-hidden="true"
          key={`top-${index}`}
          style={{
            y: '-50%',
            x: '-50%',
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            zIndex: -index,
            backfaceVisibility: 'hidden',
          }}
          transition={{ duration: TRANSITION_DURATION_IN_SECS, ease: 'easeInOut' }}
          initial={{ rotateX: '0deg' }}
          animate={{ rotateX: '0deg' }}
          exit={{ rotateX: '-180deg' }}
          className="absolute left-1/2 top-1/2"
        >
          {activeItem}
        </motion.div>
        <motion.div
          aria-hidden="true"
          key={`bottom-${index}`}
          style={{
            y: '-50%',
            x: '-50%',
            clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)',
            zIndex: index,
            backfaceVisibility: 'hidden',
          }}
          initial={{ rotateX: '180deg' }}
          animate={{ rotateX: '0deg' }}
          exit={{ rotateX: '0deg' }}
          transition={{ duration: TRANSITION_DURATION_IN_SECS, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2"
        >
          {activeItem}
        </motion.div>
      </AnimatePresence>

      <hr
        aria-hidden="true"
        style={{ transform: 'translateZ(1px)' }}
        className="absolute left-0 right-0 top-1/2 z-[999999999] -translate-y-1/2 border-t-2 border-zinc-800"
      />
      <span className="sr-only">{activeItem.props.label}</span>
    </div>
  );
}

export function DivOrigami() {
  return (
    <section
      aria-label="Technology logo showcase"
      className="flex min-h-[220px] flex-col items-center justify-center gap-8 bg-black px-4 py-10 md:flex-row md:gap-16"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
        A few tools in the mix
      </p>
      <LogoRolodex
        items={technologyLogos.map((item) => (
          <LogoItem key={item.label} label={item.label} className={item.className}>
            {item.icon}
          </LogoItem>
        ))}
      />
    </section>
  );
}

export default DivOrigami;
