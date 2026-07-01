import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeadingRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'div' | 'span';
}

const HeadingReveal: React.FC<HeadingRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 1.2,
  as: Tag = 'div',
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(inner, {
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [delay, duration]);

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <Tag
        ref={innerRef as React.Ref<HTMLHeadingElement>}
        className={`translate-y-full ${className}`}
      >
        {children}
      </Tag>
    </div>
  );
};

export default HeadingReveal;
