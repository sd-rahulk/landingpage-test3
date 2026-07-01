import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Building, Mountain, Landmark, TreePine, Crown } from 'lucide-react';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { name: 'BuildCore Industries', icon: Building },
  { name: 'ArchStone Partners', icon: Landmark },
  { name: 'Summit Realty Group', icon: Mountain },
  { name: 'Metro Development', icon: Building },
  { name: 'Greenfield Investments', icon: TreePine },
  { name: 'Pinnacle Properties', icon: Crown },
  { name: 'Urban Dynamics', icon: Building },
  { name: 'Apex Infrastructure', icon: Mountain },
  { name: 'Horizon Ventures', icon: Landmark },
  { name: 'Sterling Capital', icon: Crown },
];

const TrustedBySection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.logo-card');
    if (!cards) return;

    gsap.set(cards, { opacity: 0, y: 20, scale: 0.95 });

    const trigger = ScrollTrigger.create({
      trigger: gridRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.08,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="w-full bg-white section-padding-xl">
      <div className="container-monument">
        {/* Client Logos */}
        <div className="text-center mb-12 md:mb-20">
          <HeadingReveal as="h2" className="font-general text-h2 text-dark">
            Trusted by Industry Leaders
          </HeadingReveal>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {clients.map((client) => {
            const Icon = client.icon;
            return (
              <div
                key={client.name}
                className="logo-card bg-white border border-grey-light rounded-10 p-5 md:p-6 flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-card transition-all duration-300 group cursor-default"
              >
                <Icon className="w-8 h-8 text-grey-line group-hover:text-primary transition-colors duration-300" />
                <span className="font-inter text-caption text-grey-text group-hover:text-dark transition-colors duration-300 text-center leading-tight">
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Newsletter */}
        <div className="mt-20 md:mt-32 pt-12 md:pt-16 border-t border-grey-light">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h3 className="font-general text-h2 text-dark">Stay Updated</h3>
              <p className="font-general text-body text-grey-text mt-4 leading-relaxed">
                Subscribe to our newsletter for the latest projects, industry
                insights, and company news.
              </p>
            </div>
            <div>
              {subscribed ? (
                <div className="flex items-center gap-3 text-green-dark">
                  <div className="w-10 h-10 rounded-full bg-green-light flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="font-inter font-medium text-body">
                    Thank you for subscribing!
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-white border border-dark/20 rounded-10 px-4 py-3 font-inter text-body-s text-dark placeholder:text-grey-line focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white font-inter font-medium text-caption-l rounded-10 px-6 py-3 hover:bg-primary-hover transition-all duration-300 hover:scale-[1.02] whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
