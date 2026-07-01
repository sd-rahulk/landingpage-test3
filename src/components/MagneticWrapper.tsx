import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}

const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  className = '',
  strength = 0.4,
  radius = 80,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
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
    };

    const handleMouseLeave = () => {
      positionRef.current = { x: 0, y: 0 };
    };

    const animate = () => {
      gsap.to(el, {
        x: positionRef.current.x,
        y: positionRef.current.y,
        duration: 0.3,
        ease: 'power2.out',
      });
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, radius]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};

export default MagneticWrapper;
