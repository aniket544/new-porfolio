import { lazy, Suspense, useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PillNav from './components/PillNav';

import SideRays from './components/SideRays';
import About from './components/About';
import Work from './components/Work'
import Contact from './components/Contact';
import TechDockSection from './components/TechDockSection';
import HalftoneWordmarkFooter from './components/HalftoneWordmarkFooter';
// import { DivOrigami } from './components/ui/animated-logo-rolodex';
const Lanyard = lazy(() => import('./components/lanyard/lanyard'));
const greetings = [
  { text: 'Hello', lang: 'en', fontFamily: 'Kanit, sans-serif' },
  { text: 'नमस्ते', lang: 'hi', fontFamily: '"Noto Sans Devanagari", sans-serif' },
  { text: 'こんにちは', lang: 'ja', fontFamily: '"Noto Sans JP", sans-serif' },
  { text: 'Hola', lang: 'es', fontFamily: 'Kanit, sans-serif' },
  { text: 'Ciao', lang: 'it', fontFamily: 'Kanit, sans-serif' },
];

function App() {
  const [activeSection, setActiveSection] = useState('#home');
  const [greetingIndex, setGreetingIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      const sections = ['home', 'about', 'work', 'contact'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % greetings.length);
    }, 1750);

    return () => window.clearInterval(intervalId);
  }, []);

  const navMenuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-zinc-800 selection:text-white relative overflow-x-hidden">
      
      {/* Top Floating Pill Navigation */}
      <PillNav items={navMenuItems} activeHref={activeSection} />
      
      {/* Home / Hero Section */}
     <section id="home" className="min-h-[calc(100vh-70px)] pt-16 flex items-start px-6 md:px-16 max-w-7xl mx-auto w-full relative box-border lg:items-center">
  
  {/* FORCE FULL WRAPPER FOR WEBGL SIDE RAYS */}
  <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
    <div className="absolute -right-[20%] -top-[20%] w-[82%] h-[100%] rounded-full bg-[radial-gradient(circle_at_82%_15%,rgba(228,228,231,0.26)_0%,rgba(113,113,122,0.15)_24%,rgba(39,39,42,0.07)_50%,transparent_76%)] blur-2xl" />
    <div className="absolute right-[-12%] top-[-18%] w-[92%] h-[110%] origin-top-right -rotate-12 opacity-75 bg-[linear-gradient(225deg,transparent_12%,rgba(161,161,170,0.18)_34%,rgba(63,63,70,0.12)_46%,transparent_74%)] blur-md" />
    <div className="absolute right-[-18%] top-[-12%] w-[88%] h-[110%] origin-top-right rotate-12 opacity-55 bg-[linear-gradient(215deg,transparent_12%,rgba(228,228,231,0.14)_38%,rgba(113,113,122,0.09)_52%,transparent_76%)] blur-lg" />
    <SideRays 
      speed={1.8} 
      rayColor1="#d4d4d8"
      rayColor2="#52525b"
      intensity={3} 
      opacity={0.9}
      spread={3.2}
      falloff={1.1}
      origin="top-right"
      className="mix-blend-screen"
    />
  </div>

  <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Typography Content Container */}
          <div className="lg:col-span-7 font-mono space-y-6 text-left order-2 lg:order-1 lg:self-start lg:mt-[55px]">
            <motion.h1
              aria-label="Hello, I'm Anii"
              className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tighter text-white leading-[1.05]"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-grid align-baseline">
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={greetings[greetingIndex].lang}
                    lang={greetings[greetingIndex].lang}
                    className="col-start-1 row-start-1 inline-block whitespace-nowrap"
                    style={{ fontFamily: greetings[greetingIndex].fontFamily }}
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
                    transition={{ duration: prefersReducedMotion ? 0.12 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {greetings[greetingIndex].text}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-zinc-400">, I&apos;m </span>
              <span>Anii</span>
            </motion.h1>

            <motion.p
              className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl font-sans"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              I&apos;m A Creative Developer who enjoys turning ideas into digital experiences. I build modern, interactive and thoughtful websites, where design meets functionality.
Always curious. Always creating. Always learning.
            </motion.p>
          </div>
          
          {/* Right Large Scale Lanyard Card Component */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end items-center order-1 lg:order-2 h-[280px] sm:h-[360px] lg:h-[600px] -translate-y-10 sm:-translate-y-16 lg:-translate-y-30">
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center"
                >
                  <img
                    src="/lanyard-front.jpg"
                    alt=""
                    decoding="async"
                    fetchPriority="high"
                    className="h-[72%] w-auto rounded-xl border border-white/10 object-cover shadow-[0_16px_50px_rgba(0,0,0,0.55)]"
                  />
                </div>
              }
            >
              <Lanyard
                frontImage="/lanyard-front.jpg"
                backImage="/my-photo.png"
                imageFit="cover"
                position={[0, 0, 13]}
                fov={22}
              />
            </Suspense>
          </div>

        </div>
      </section>
        <TechDockSection />
        {/* <DivOrigami /> */}
        <About />
        <Work />
        <Contact />
        <HalftoneWordmarkFooter
          wordmark="ANIKET"
          label="ANIKET"
          height="450px"
          meta={`Frontend Developer · ©${new Date().getFullYear()}`}
          columns={[
            { title: 'Explore', links: [{ label: 'About', href: '#about' }, { label: 'Projects', href: '#work' }] },
            { title: 'Contact', links: [{ label: 'Email', href: 'mailto:aniketsingh73842@gmail.com' }, { label: 'Phone', href: 'tel:+919958482409' }] },
            { title: 'Connect', links: [{ label: 'Get in touch', href: '#contact' }] },
          ]}
        />
    </div>
  );
}

export default App;