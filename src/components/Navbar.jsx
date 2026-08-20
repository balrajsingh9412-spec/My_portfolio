import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/90 dark:bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#E2DDD5] dark:border-[#252525] py-3.5 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo / Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#161616] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 flex items-center justify-center text-[#B89535] dark:text-[#DDBE6B] group-hover:scale-105 group-hover:border-[#B89535]/60 dark:group-hover:border-[#DDBE6B]/60 transition-all">
            <Code2 className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-[#1A1917] dark:text-[#F2F0E8] text-lg tracking-tight group-hover:text-[#B89535] dark:group-hover:text-[#DDBE6B] transition-colors">
              Balraj Singh Boparai
            </span>
            <span className="text-[11px] font-medium text-[#6E6A60] dark:text-[#9A978F] tracking-wider uppercase -mt-1">
              Front-End Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#F2EFE9] dark:bg-[#111111] p-1.5 rounded-full border border-[#E2DDD5] dark:border-[#252525]">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-[#161616] text-[#B89535] dark:text-[#DDBE6B] border border-[#E2DDD5] dark:border-[#DDBE6B]/30 shadow-xs font-semibold'
                    : 'text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8]'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#6E6A60] dark:text-[#9A978F] hover:text-[#1A1917] dark:hover:text-[#F2F0E8] hover:bg-white dark:hover:bg-[#161616] border border-[#E2DDD5] dark:border-[#252525] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E2DDD5] dark:border-[#252525] bg-[#FAF8F5]/95 dark:bg-[#0B0B0B]/95 backdrop-blur-lg px-4 pt-3 pb-5 mt-2 transition-all">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white dark:bg-[#161616] text-[#B89535] dark:text-[#DDBE6B] font-semibold border border-[#E2DDD5] dark:border-[#DDBE6B]/30'
                      : 'text-[#6E6A60] dark:text-[#9A978F] hover:bg-[#F2EFE9] dark:hover:bg-[#111111] hover:text-[#1A1917] dark:hover:text-[#F2F0E8]'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
