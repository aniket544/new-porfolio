import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effects (background blur changing & active section detection)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect which section is currently on screen
      const sections = ['home', 'about', 'work', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', num: '// 01.' },
    { id: 'about', label: 'About', num: '// 02.' },
    { id: 'work', label: 'Work', num: '// 03.' },
    { id: 'contact', label: 'Contact', num: '// 04.' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
      scrolled 
        ? 'bg-[#000000]/80 backdrop-blur-md border-zinc-800/80 py-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]' 
        : 'bg-transparent border-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        
        {/* Left Side: Logo with Hover Glow */}
        <div className="relative group cursor-pointer font-mono text-xl font-bold tracking-tighter text-white px-3 py-1.5 rounded-md transition-all duration-300">
          <div className="absolute inset-0 bg-zinc-800/30 rounded-md opacity-0 scale-75 blur-md group-hover:opacity-100 group-hover:scale-110 group-hover:blur-sm transition-all duration-500 ease-out -z-10"></div>
          Anii<span className="text-zinc-500 group-hover:text-white transition-colors duration-300">.</span>
        </div>

        {/* Right Side: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              className={`transition-colors duration-300 ${
                activeSection === link.id ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span className={`mr-1 transition-colors duration-300 ${
                activeSection === link.id ? 'text-zinc-400' : 'text-zinc-700'
              }`}>{link.num}</span> {link.label}
            </a>
          ))}
        </div>

        {/* Hamburger Menu Icon for Mobile */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-zinc-400 hover:text-white transition-colors focus:outline-none"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-[#000000]/95 backdrop-blur-lg border-b border-zinc-800 transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
      }`}>
        <div className="flex flex-col gap-5 px-6 py-6 font-mono text-sm tracking-wider">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              onClick={() => setIsOpen(false)}
              className={`transition-colors duration-300 ${
                activeSection === link.id ? 'text-white' : 'text-zinc-400'
              }`}
            >
              <span className="text-zinc-600 mr-2">{link.num}</span> {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;