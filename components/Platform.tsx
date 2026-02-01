import React from 'react';
import { PLATFORM_FEATURES } from '../constants';

const Platform: React.FC = () => {
  return (
    <section id="platform" className="py-24 bg-arcovel-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text mb-4">The Arcovel Quark Platform</h2>
          <p className="text-arcovel-muted max-w-2xl mx-auto">
            A vertically integrated stack designed for the real world. From atomic fabrication to room-temperature deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PLATFORM_FEATURES.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-arcovel-card p-8 rounded-xl border border-arcovel-border transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(201,168,76,0.1)] overflow-hidden"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-arcovel-gold to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Icon */}
              <div className="w-12 h-12 mb-6 rounded-lg bg-arcovel-dark border border-arcovel-border flex items-center justify-center group-hover:border-arcovel-gold/50 transition-colors">
                 {/* Distinct Abstract Icons for each */}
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

              <h3 className="text-xl font-bold text-arcovel-text mb-4">{feature.title}</h3>
              <p className="text-arcovel-muted mb-6 leading-relaxed text-sm">
                {feature.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {feature.keywords.map(kw => (
                    <span key={kw} className="text-[10px] uppercase tracking-wider font-semibold text-arcovel-blue bg-arcovel-blue/10 px-2 py-1 rounded">
                        {kw}
                    </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platform;