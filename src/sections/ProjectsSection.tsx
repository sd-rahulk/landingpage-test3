import React, { useRef, useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Azure Tower',
    category: 'Commercial',
    location: 'Dubai, UAE',
    image: '/images/projects/project-azure-tower.jpg',
  },
  {
    title: 'Horizon Residences',
    category: 'Residential',
    location: 'Miami, USA',
    image: '/images/projects/project-horizon.jpg',
  },
  {
    title: 'Nexus Industrial Park',
    category: 'Industrial',
    location: 'Singapore',
    image: '/images/projects/project-nexus.jpg',
  },
  {
    title: 'The Grand Plaza',
    category: 'Hospitality',
    location: 'London, UK',
    image: '/images/projects/project-grand-plaza.jpg',
  },
  {
    title: 'EcoVillage Complex',
    category: 'Sustainable',
    location: 'Copenhagen, Denmark',
    image: '/images/projects/project-ecovillage.jpg',
  },
  {
    title: 'Sterling Medical Center',
    category: 'Healthcare',
    location: 'New York, USA',
    image: '/images/projects/project-sterling.jpg',
  },
  {
    title: 'Pacific Bridge',
    category: 'Infrastructure',
    location: 'Vancouver, Canada',
    image: '/images/projects/project-pacific-bridge.jpg',
  },
  {
    title: 'Monarch Shopping District',
    category: 'Retail',
    location: 'Sydney, Australia',
    image: '/images/projects/project-monarch.jpg',
  },
  {
    title: 'Skyline Office Tower',
    category: 'Corporate',
    location: 'Tokyo, Japan',
    image: '/images/projects/project-skyline.jpg',
  },
  {
    title: 'Heritage Restoration',
    category: 'Renovation',
    location: 'Rome, Italy',
    image: '/images/projects/project-heritage.jpg',
  },
];

const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    // Scroll callback for any future scroll-based effects
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('scroll', onScroll);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('scroll', onScroll);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect, onScroll]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Get 3D transform for each slide based on its distance from center
  const getSlideStyle = (index: number) => {
    const diff = index - selectedIndex;
    // Handle loop wrapping
    let distance = diff;
    if (diff > projects.length / 2) distance = diff - projects.length;
    if (diff < -projects.length / 2) distance = diff + projects.length;

    const absDist = Math.abs(distance);
    let rotateY = 0;
    let scale = 1;
    let opacity = 1;
    let zIndex = 10;

    if (absDist === 0) {
      rotateY = 0;
      scale = 1;
      opacity = 1;
      zIndex = 10;
    } else if (absDist === 1) {
      rotateY = distance > 0 ? -35 : 35;
      scale = 0.85;
      opacity = 0.7;
      zIndex = 5;
    } else if (absDist === 2) {
      rotateY = distance > 0 ? -50 : 50;
      scale = 0.7;
      opacity = 0.4;
      zIndex = 2;
    } else {
      rotateY = distance > 0 ? -65 : 65;
      scale = 0.55;
      opacity = 0.2;
      zIndex = 1;
    }

    return {
      transform: `perspective(1200px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'transform 0.5s ease-out, opacity 0.5s ease-out',
    };
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-white section-padding-xl overflow-hidden"
    >
      <div className="container-monument">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 md:mb-20">
          <HeadingReveal as="h2" className="font-general text-display-l text-dark">
            Featured Projects
          </HeadingReveal>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 font-inter font-medium text-caption-l text-primary hover:underline underline-offset-4 group mt-4 sm:mt-0"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
          </a>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative" style={{ perspective: '1200px' }}>
        <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
          <div className="flex">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="flex-none w-[75vw] sm:w-[55vw] md:w-[40vw] lg:w-[35vw] px-3"
                style={getSlideStyle(index)}
              >
                <div className="relative group rounded-16 overflow-hidden aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <span className="inline-block bg-primary text-white font-inter font-medium text-caption px-3 py-1 rounded-lg mb-3">
                        {project.category}
                      </span>
                      <h3 className="font-general text-h3 text-white">
                        {project.title}
                      </h3>
                      <p className="font-general text-body-s text-white/70 mt-1">
                        {project.location}
                      </p>
                    </div>
                  </div>
                  {/* Always-visible title for center slide */}
                  {index === selectedIndex && (
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                      <span className="inline-block bg-primary text-white font-inter font-medium text-caption px-3 py-1 rounded-lg mb-3">
                        {project.category}
                      </span>
                      <h3 className="font-general text-h3 text-white">
                        {project.title}
                      </h3>
                      <p className="font-general text-body-s text-white/70 mt-1">
                        {project.location}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full border border-grey-light bg-white flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === selectedIndex
                    ? 'bg-primary w-6'
                    : 'bg-grey-line hover:bg-grey-text'
                }`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={scrollNext}
            className="w-12 h-12 rounded-full border border-grey-light bg-white flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
