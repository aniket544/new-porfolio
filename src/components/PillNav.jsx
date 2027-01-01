import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Download } from 'lucide-react';

const PillNav = ({
  items,
  activeHref,
  ease = 'power3.easeOut'
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach(circle => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`
        });

        const label = pill.querySelector('.pill-label');
        const white = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (white) gsap.set(white, { y: h + 12, opacity: 0 });

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.4, ease, overwrite: 'auto' }, 0);

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 0.4, ease, overwrite: 'auto' }, 0);
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 20), opacity: 0 });
          tl.to(white, { y: 0, opacity: 1, duration: 0.4, ease, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    const menu = mobileMenuRef.current;
    if (menu) {
      gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 1, y: 0 });
    }

    return () => window.removeEventListener('resize', onResize);
  }, [items, ease]);

  const handleEnter = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.3, ease, overwrite: 'auto' });
  };

  const handleLeave = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.2, ease, overwrite: 'auto' });
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);
    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
      }
    }

    if (menu) {
      if (newState) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(menu, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease });
      } else {
        gsap.to(menu, { opacity: 0, y: 10, duration: 0.2, ease, onComplete: () => gsap.set(menu, { visibility: 'hidden' }) });
      }
    }
  };

  return (
    <div className="fixed top-6 left-0 w-full z-[1000] px-6 md:px-16 flex justify-between items-center box-border">
      
      {/* Left Side: Glowing Logo */}
      <div 
        ref={logoRef}
        className="relative group cursor-pointer font-mono text-xl font-bold tracking-tighter text-white px-5 py-2.5 rounded-xl border border-zinc-800/80 bg-black/50 backdrop-blur-md transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.02)] select-none"
      >
        <div className="absolute inset-0 bg-zinc-800/20 rounded-xl blur-lg scale-105 opacity-100 group-hover:bg-zinc-700/40 transition-all duration-500 -z-10"></div>
        Anii<span className="text-zinc-500 group-hover:text-white transition-colors duration-300">.</span>
      </div>

      {/* Right Side Tabs Container (Fixing inline text-widths layout collapse) */}
      <div ref={navItemsRef} className="hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:flex items-center rounded-full bg-zinc-950/80 border border-zinc-800/80 p-1 min-w-max h-[46px]">
        <ul role="menubar" className="list-none flex items-center m-0 p-0 h-full gap-2">
          {items.map((item, i) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} role="none" className="h-full flex items-center">
                <a
                  role="menuitem"
                  href={item.href}
                  className={`relative overflow-hidden inline-flex items-center justify-center h-[38px] px-6 no-underline rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold cursor-pointer select-none transition-all duration-300 ${
                    isActive ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                  onMouseEnter={() => !isActive && handleEnter(i)}
                  onMouseLeave={() => !isActive && handleLeave(i)}
                >
                  <span className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none" style={{ background: '#ffffff', willChange: 'transform' }} ref={el => { circleRefs.current[i] = el; }} />
                  <span className="label-stack relative inline-block z-[2]">
                    <span className="pill-label relative z-[2] inline-block">{item.label}</span>
                    <span className="pill-label-hover absolute left-0 top-0 z-[3] inline-block opacity-0 font-bold text-black">{item.label}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <a
        href="/tech/Aniket%20Kumar%20Resume%20(1).pdf"
        download="Aniket Kumar Resume.pdf"
        className="hidden md:inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-white px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Download size={14} aria-hidden="true" />
        Download Resume
      </a>

      {/* Mobile Menu Button */}
      <button
        ref={hamburgerRef}
        onClick={toggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
        aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="md:hidden rounded-full border border-zinc-800 flex flex-col items-center justify-center gap-1 cursor-pointer p-0 w-[42px] h-[42px] bg-zinc-900"
      >
        <span className="hamburger-line w-4 h-0.5 rounded bg-white" />
        <span className="hamburger-line w-4 h-0.5 rounded bg-white" />
      </button>

      {/* Mobile Drops */}
      <div ref={mobileMenuRef} className="md:hidden absolute top-[65px] left-6 right-6 rounded-2xl border border-zinc-800/80 p-2 bg-black/95 backdrop-blur-xl z-[998] origin-top">
        <ul className="list-none m-0 p-0 flex flex-col gap-1">
          {items.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block py-3 px-5 text-xs font-mono tracking-wider text-zinc-400 rounded-full hover:bg-white hover:text-black hover:font-bold transition-all duration-200"
                onClick={() => {
                  if (isMobileMenuOpen) toggleMobileMenu();
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-1">
            <a
              href="/tech/Aniket%20Kumar%20Resume%20(1).pdf"
              download="Aniket Kumar Resume.pdf"
              className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-mono font-semibold tracking-wider text-black transition-colors hover:bg-zinc-200"
              onClick={() => {
                if (isMobileMenuOpen) toggleMobileMenu();
              }}
            >
              <Download size={15} aria-hidden="true" />
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PillNav;