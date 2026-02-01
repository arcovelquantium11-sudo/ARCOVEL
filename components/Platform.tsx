import React, { useState, useRef, MouseEvent } from 'react';
import { PLATFORM_FEATURES } from '../constants';

const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}> = ({ children, className = "", spotlightColor = "rgba(201, 168, 76, 0.15)" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-xl border border-arcovel-border bg-arcovel-card overflow-hidden group ${className}`}
    >
      {/* Spotlight Gradient Overlay */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />
      {/* Content */}
      <div className="relative h-full">{children}</div>
    </div>
  );
};

const Platform: React.FC = () => {
  return (
    <section id="platform" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text mb-4">The Arcovel Quark Platform</h2>
          <p className="text-arcovel-muted max-w-2xl mx-auto">
            A vertically integrated stack designed for the real world. From atomic fabrication to room-temperature deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PLATFORM_FEATURES.map((feature, index) => (
            <SpotlightCard key={index} className="p-8 transition-transform duration-300 hover:-translate-y-1">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-arcovel-gold to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Icon */}
              <div className="w-12 h-12 mb-6 rounded-lg bg-arcovel-dark border border-arcovel-border flex items-center justify-center group-hover:border-arcovel-gold/50 group-hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all">
                 {index === 0 && (
                     <svg className="w-6 h-6 text-arcovel-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                         <path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19" strokeLinecap="round" strokeLinejoin="round"/>
                     </svg>
                 )}
                 {index === 1 && (
                     <svg className="w-6 h-6 text-arcovel-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                         <path d="M4 12a8 8 0 0116 0M12 4v16m-4-4l8-8" strokeLinecap="round" strokeLinejoin="round"/>
                         <rect x="8" y="8" width="8" height="8" rx="1" />
                     </svg>
                 )}
                 {index === 2 && (
                     <svg className="w-6 h-6 text-arcovel-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                         <circle cx="12" cy="12" r="3" />
                         <circle cx="19" cy="12" r="2" />
                         <circle cx="5" cy="12" r="2" />
                         <path d="M7 12h2m6 0h2" />
                     </svg>
                 )}
              </div>

              <h3 className="text-xl font-bold text-arcovel-text mb-4 group-hover:text-arcovel-gold transition-colors">{feature.title}</h3>
              <p className="text-arcovel-muted mb-6 leading-relaxed text-sm group-hover:text-slate-300 transition-colors">
                {feature.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {feature.keywords.map(kw => (
                    <span key={kw} className="text-[10px] uppercase tracking-wider font-semibold text-arcovel-blue bg-arcovel-blue/10 px-2 py-1 rounded border border-transparent group-hover:border-arcovel-blue/20 transition-colors">
                        {kw}
                    </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platform;