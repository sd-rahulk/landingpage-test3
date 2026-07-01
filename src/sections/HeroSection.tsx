import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import MagneticWrapper from '@/components/MagneticWrapper';
import CounterAnimation from '@/components/CounterAnimation';

gsap.registerPlugin(ScrollTrigger);

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const headlineInnerRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.8 });

    // Step 1: Label fade in
    tl.to(labelRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Step 2: Headline reveal
    tl.to(
      headlineInnerRef.current,
      {
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      },
      '-=0.6'
    );

    // Step 3: Subheadline fade in
    tl.to(
      subheadlineRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.7'
    );

    // Step 4: CTA buttons fade in
    tl.to(
      ctaRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=0.5'
    );

    // Step 5: Stats bar slide up
    tl.to(
      statsRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      '-=0.3'
    );

    // Scroll-triggered fade out
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '50% top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.set('.hero-content-inner', {
          opacity: 1 - progress,
          y: -50 * progress,
        });
      },
    });

    // Scroll indicator fade on scroll
    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity =
          window.scrollY > 100 ? '0' : '1';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === sectionRef.current) t.kill();
      });
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: -1 }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlays */}
      <div
        className="absolute top-0 left-0 right-0 h-[60%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,25,23,0.5) 0%, transparent 60%)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[50%]"
        style={{
          background:
            'linear-gradient(0deg, rgba(28,25,23,0.6) 0%, transparent 50%)',
          zIndex: 0,
        }}
      />

      {/* Particle Canvas */}
      <ParticleCanvas />

      {/* Content */}
      <div
        className="hero-content-inner relative z-10 flex flex-col items-center text-center px-4 max-w-[900px] mx-auto"
      >
        {/* Label */}
        <div
          ref={labelRef}
          className="opacity-0 translate-y-5"
        >
          <span className="font-inter font-medium text-caption uppercase tracking-[0.15em] text-primary">
            Building Excellence Since 1998
          </span>
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="overflow-hidden mt-4">
          <h1
            ref={headlineInnerRef}
            className="font-general text-display-xl text-white translate-y-full"
          >
            Building Tomorrow's Landmarks
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="font-general text-body-l text-white/70 max-w-[640px] mt-6 opacity-0 translate-y-5 leading-relaxed"
        >
          Delivering exceptional residential, commercial, and industrial
          construction projects with innovation, precision, and uncompromising
          quality.
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 opacity-0 translate-y-2.5"
        >
          <MagneticWrapper>
            <a
              href="#footer"
              onClick={(e) => handleNavClick(e, '#footer')}
              className="bg-primary text-white font-inter font-medium text-caption-l rounded-10 px-6 py-3.5 hover:bg-primary-hover transition-all duration-300 hover:scale-[1.02]"
            >
              Start Your Project
            </a>
          </MagneticWrapper>
          <MagneticWrapper>
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, '#projects')}
              className="inline-flex items-center gap-2 bg-transparent text-white border border-white font-inter font-medium text-caption-l rounded-10 px-6 py-3.5 hover:bg-white hover:text-dark transition-all duration-300"
            >
              Explore Our Work
            </a>
          </MagneticWrapper>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-opacity duration-500"
      >
        <span className="font-inter text-caption text-white/50">
          Scroll to explore
        </span>
        <ChevronDown className="w-5 h-5 text-white/50 animate-bounce-chevron" />
      </div>

      {/* Statistics Bar */}
      <div
        ref={statsRef}
        className="absolute bottom-0 left-0 right-0 z-10 opacity-0 translate-y-10"
        style={{
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        <div className="container-monument py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
            {[
              { value: 25, suffix: '+', label: 'Years Experience' },
              { value: 500, suffix: '+', label: 'Projects Delivered' },
              { value: 120, suffix: '+', label: 'Expert Engineers' },
              { value: 98, suffix: '%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center ${
                  i < 3 ? 'md:border-r md:border-white/20' : ''
                }`}
              >
                <CounterAnimation
                  endValue={stat.value}
                  suffix={stat.suffix}
                  className="font-general text-h3 font-medium text-white"
                />
                <span className="font-general text-caption text-white/70 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
