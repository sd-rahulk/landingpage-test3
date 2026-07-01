import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      gsap.to('.loading-overlay', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className="loading-overlay fixed inset-0 z-[10000] bg-dark flex items-center justify-center"
    >
      <div className="animate-pulse-logo">
        <svg
          width="64"
          height="64"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 28L8 4H12L16 18L20 4H24L28 28H24L21.5 12L17.5 28H14.5L10.5 12L8 28H4Z"
            fill="#ff5800"
          />
        </svg>
      </div>
    </div>
  );
};

export default LoadingScreen;
