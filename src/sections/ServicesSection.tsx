import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Home, Building2, Factory, Hammer, Compass } from 'lucide-react';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    title: 'Residential Construction',
    description:
      'Custom homes, luxury villas, and residential developments built with precision and care. We transform living spaces into architectural masterpieces.',
  },
  {
    icon: Building2,
    title: 'Commercial Buildings',
    description:
      'Office complexes, retail centers, and mixed-use developments designed for modern business needs.',
  },
  {
    icon: Factory,
    title: 'Industrial Projects',
    description:
      'Manufacturing plants, warehouses, and distribution centers engineered for efficiency and scale.',
  },
  {
    icon: Hammer,
    title: 'Renovation & Remodeling',
    description:
      'Transform existing structures with modern upgrades, structural improvements, and aesthetic refinements.',
  },
  {
    icon: Compass,
    title: 'Architecture & Design',
    description:
      'Innovative architectural solutions from concept drawings to detailed blueprints, blending form and function.',
  },
];

const ServiceCard: React.FC<{
  service: (typeof services)[0];
  index: number;
}> = ({ service, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = service.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || window.innerWidth < 1024) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={cardRef}
      className="service-card bg-white border border-grey-light rounded-10 p-6 md:p-8 shadow-card transition-all duration-400 ease-out hover:shadow-card-hover"
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.4s ease-out, box-shadow 0.3s ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-service-index={index}
    >
      <Icon className="w-12 h-12 text-dark stroke-[1.5] mb-6" />
      <h3 className="font-general text-h3 text-dark mb-3">{service.title}</h3>
      <p className="font-general text-body-s text-grey-text leading-relaxed mb-6">
        {service.description}
      </p>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className="inline-flex items-center gap-2 font-inter font-medium text-caption-l text-primary hover:underline underline-offset-4 group"
      >
        Learn More
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
      </a>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cards entrance animation
    const cards = cardsRef.current?.querySelectorAll('.service-card');
    if (!cards) return;

    gsap.set(cards, { opacity: 0, y: 40 });

    const trigger = ScrollTrigger.create({
      trigger: cardsRef.current,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.12,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full bg-white section-padding-xl"
    >
      <div className="container-monument">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 md:mb-20">
          <div>
            <HeadingReveal as="h2" className="font-general text-display-l text-dark">
              What We Build
            </HeadingReveal>
            <p className="font-general text-body-l text-grey-text mt-6 leading-relaxed">
              From concept to completion, we deliver construction solutions that
              transform visions into reality.
            </p>
          </div>
          <div className="lg:pt-4">
            <p className="font-general text-body text-grey-text leading-relaxed">
              Our multidisciplinary team brings together architects, engineers,
              and craftsmen to deliver projects that exceed expectations.
            </p>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 font-inter font-medium text-caption-l text-primary hover:underline underline-offset-4 group mt-6"
            >
              View All Services
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>
        </div>

        {/* Services Grid - 3+2 asymmetric */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-[calc(66.666%-12px)] mx-auto lg:mx-0 lg:ml-0">
          {services.slice(3).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
