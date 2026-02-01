import React from 'react';
import { SCIENCE_STEPS } from '../constants';

const Science: React.FC = () => {
  return (
    <section id="science" className="py-24 bg-[#05080f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text">How It Works</h2>
          <p className="text-arcovel-muted mt-2">First-principles engineering.</p>
        </div>

        <div className="relative">
          {/* Vertical Line for Mobile/Tablet */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-arcovel-gold/0 via-arcovel-gold/50 to-arcovel-gold/0 md:hidden"></div>

          {/* Grid for Desktop */}
          <div className="grid md:grid-cols-4 gap-8">
            {SCIENCE_STEPS.map((step, index) => (
              <div key={index} className="relative pl-12 md:pl-0 group">
                 {/* Desktop Connecting Line */}
                 <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-arcovel-border group-last:hidden"></div>
                 
                 {/* Indicator Node */}
                 <div className="absolute left-2.5 top-1 md:left-0 md:top-4 w-3 h-3 -translate-x-1/2 md:translate-x-0 bg-arcovel-dark border border-arcovel-gold rounded-full z-10 group-hover:bg-arcovel-gold transition-colors shadow-[0_0_10px_rgba(201,168,76,0.3)]"></div>

                 <div className="md:pt-12">
                    <span className="block text-4xl font-bold text-arcovel-border mb-4 opacity-50 select-none group-hover:text-arcovel-gold/20 transition-colors">
                        {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-arcovel-text mb-3 group-hover:text-arcovel-gold transition-colors">
                        {step.title}
                    </h3>
                    <p className="text-sm text-arcovel-muted leading-relaxed">
                        {step.description}
                    </p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Science;