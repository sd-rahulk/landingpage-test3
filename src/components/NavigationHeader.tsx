import React, { useEffect, useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import MagneticWrapper from './MagneticWrapper';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#mission' },
  { label: 'Contact', href: '#footer' },
];

const NavigationHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? 'frosted-glass shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="container-monument">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`font-general font-medium text-xl transition-colors duration-300 ${
                scrolled ? 'text-dark' : 'text-white'
              }`}
            >
              Monument
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-inter font-medium text-sm transition-colors duration-300 hover:text-primary ${
                    scrolled ? 'text-dark' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <MagneticWrapper>
                <a
                  href="#footer"
                  onClick={(e) => handleNavClick(e, '#footer')}
                  className="bg-primary text-white font-inter font-medium text-sm rounded-10 px-5 py-2.5 hover:bg-primary-hover transition-all duration-300 hover:scale-[1.02]"
                >
                  Start Your Project
                </a>
              </MagneticWrapper>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 transition-colors ${
                scrolled ? 'text-dark' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-dark transition-all duration-500 md:hidden ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-white font-general text-h2 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#footer"
            onClick={(e) => handleNavClick(e, '#footer')}
            className="bg-primary text-white font-inter font-medium rounded-10 px-8 py-3 mt-4"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </>
  );
};

export default NavigationHeader;
