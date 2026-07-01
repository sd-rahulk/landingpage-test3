import React, { useEffect, useState } from 'react';

const ScrollProgressIndicator: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="fixed top-6 right-6 z-[900] w-10 h-10 hidden md:block">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
        {/* Track */}
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="#e7e5e4"
          strokeWidth="3"
        />
        {/* Progress */}
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="#ff5800"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-150"
        />
      </svg>
    </div>
  );
};

export default ScrollProgressIndicator;
