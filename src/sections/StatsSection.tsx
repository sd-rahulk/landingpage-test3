import React from 'react';
import CounterAnimation from '@/components/CounterAnimation';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 25, suffix: '+', label: 'Years of Excellence' },
  { value: 120, suffix: '+', label: 'Expert Engineers' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const StatsSection: React.FC = () => {
  return (
    <section className="w-full bg-grey-bg section-padding-m">
      <div className="container-monument">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center py-4 ${
                i < 3 ? 'md:border-r md:border-grey-light' : ''
              }`}
            >
              <CounterAnimation
                endValue={stat.value}
                suffix={stat.suffix}
                duration={2}
                className="font-general text-display-m text-dark"
              />
              <span className="font-general text-body-s text-grey-text mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
