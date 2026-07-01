import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const footerNav = [
  {
    header: 'Services',
    links: ['Residential', 'Commercial', 'Industrial', 'Renovation', 'Architecture'],
  },
  {
    header: 'Company',
    links: ['About', 'Careers', 'News', 'Contact', 'Partners'],
  },
  {
    header: 'Projects',
    links: ['Featured', 'Residential', 'Commercial', 'Industrial', 'Sustainable'],
  },
  {
    header: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licenses'],
  },
];

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

const FooterSection: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const groups = footerRef.current?.querySelectorAll('.footer-group');
    if (!groups) return;

    gsap.set(groups, { opacity: 0, y: 50 });

    const trigger = ScrollTrigger.create({
      trigger: footerRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(groups, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.1,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="w-full min-h-screen"
      style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #d5e8f7 100%)',
      }}
    >
      <div className="container-monument section-padding-xl">
        {/* Main Footer */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Left Column - Logo & Description */}
          <div className="footer-group lg:col-span-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-general font-medium text-2xl text-dark"
            >
              Monument
            </a>
            <p className="font-general text-body-s text-grey-text mt-4 max-w-[320px] leading-relaxed">
              Building Tomorrow's Landmarks. Delivering exceptional construction
              projects with innovation and precision since 1998.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {footerNav.map((column) => (
            <div key={column.header} className="footer-group">
              <h5 className="font-inter font-medium text-h5 text-dark mb-4">
                {column.header}
              </h5>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="font-general text-body-s text-grey-text hover:text-primary hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="footer-group mt-16 md:mt-24 pt-8 border-t border-grey-line">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-inter text-caption text-grey-text">
              &copy; 2025 Monument Construction. All rights reserved.
            </p>
            <p className="font-inter text-caption text-grey-line">
              Designed with precision. Built to last.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
