import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CounterAnimationProps {
  endValue: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

const CounterAnimation: React.FC<CounterAnimationProps> = ({
  endValue,
  suffix = '',
  duration = 2,
  className = '',
}) => {
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const obj = { value: 0 };
        gsap.to(obj, {
          value: endValue,
          duration,
          ease: 'expo.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.value) + suffix;
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [endValue, suffix, duration]);

  return (
    <span ref={counterRef} className={className}>
      0{suffix}
    </span>
  );
};

export default CounterAnimation;
