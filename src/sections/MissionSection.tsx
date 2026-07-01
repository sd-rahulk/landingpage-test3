import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const counterItems = [
  {
    number: '01',
    title: 'Innovation First',
    description:
      'We leverage cutting-edge technology and modern methodologies to deliver smarter, faster, and more efficient construction solutions.',
  },
  {
    number: '02',
    title: 'Sustainable Building',
    description:
      'Our green building practices minimize environmental impact while maximizing energy efficiency and long-term value.',
  },
  {
    number: '03',
    title: 'Quality Craftsmanship',
    description:
      'Every project is executed with meticulous attention to detail, ensuring superior quality that exceeds industry standards.',
  },
  {
    number: '04',
    title: 'Client Partnership',
    description:
      'We work collaboratively with our clients, maintaining transparent communication throughout every phase of construction.',
  },
];

const MissionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftEls = leftRef.current?.querySelectorAll('.animate-in');
    const rightEls = rightRef.current?.querySelectorAll('.counter-item');

    if (leftEls) {
      gsap.set(leftEls, { opacity: 0, y: 20 });
      ScrollTrigger.create({
        trigger: leftRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(leftEls, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.15,
          });
        },
      });
    }

    if (rightEls) {
      gsap.set(rightEls, { opacity: 0, y: 30 });
      ScrollTrigger.create({
        trigger: rightRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(rightEls, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.15,
          });
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative w-full bg-grey-bg section-padding-xl overflow-hidden"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231c1917' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="container-monument relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column */}
          <div ref={leftRef}>
            <div className="animate-in">
              <span className="font-inter font-medium text-caption uppercase tracking-[0.1em] text-primary">
                About Monument
              </span>
            </div>
            <div className="mt-4">
              <HeadingReveal
                as="h2"
                className="font-general text-display-l text-dark"
                delay={0.1}
              >
                Engineering the Future of Construction
              </HeadingReveal>
            </div>
            <p className="animate-in font-general text-body-l text-grey-text leading-relaxed mt-8">
              For over 25 years, Monument has been at the forefront of the
              construction industry, pioneering innovative building techniques
              and sustainable practices. We believe every structure tells a
              story — of ambition, precision, and human ingenuity.
            </p>
            <p className="animate-in font-general text-body text-grey-text leading-relaxed mt-4">
              Our commitment to excellence drives us to push boundaries, embrace
              new technologies, and deliver projects that stand the test of
              time. From residential homes to commercial landmarks, we bring the
              same dedication to every blueprint.
            </p>
            <div className="animate-in mt-10">
              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 border border-dark text-dark font-inter font-medium text-caption-l rounded-10 px-6 py-3.5 hover:border-primary hover:text-primary transition-all duration-300 group"
              >
                Learn Our Story
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
              </a>
            </div>
          </div>

          {/* Right Column - Counter List */}
          <div ref={rightRef} className="lg:pt-12">
            {counterItems.map((item, i) => (
              <div
                key={item.number}
                className={`counter-item py-6 ${
                  i > 0 ? 'border-t border-grey-light' : ''
                }`}
              >
                <span className="font-general text-display-m text-primary font-light">
                  {item.number}
                </span>
                <h4 className="font-general text-h4 text-dark mt-2">
                  {item.title}
                </h4>
                <p className="font-general text-body-s text-grey-text leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
