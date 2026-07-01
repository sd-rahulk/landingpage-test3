import { useRef, useCallback, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticConfig {
  strength?: number;
  radius?: number;
}

export function useMagneticButton(config: MagneticConfig = {}) {
  const { strength = 0.4, radius = 80 } = config;
  const elementRef = useRef<HTMLElement | null>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!elementRef.current) return;
      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < radius) {
        const factor = 1 - distance / radius;
        positionRef.current = {
          x: distX * strength * factor,
          y: distY * strength * factor,
        };
      } else {
        positionRef.current = { x: 0, y: 0 };
      }
    },
    [strength, radius]
  );

  const handleMouseLeave = useCallback(() => {
    positionRef.current = { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const animate = () => {
      gsap.to(el, {
        x: positionRef.current.x,
        y: positionRef.current.y,
        duration: 0.3,
        ease: 'power2.out',
      });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return elementRef;
}
