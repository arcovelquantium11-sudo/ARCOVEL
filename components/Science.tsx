import React, { useEffect, useRef, useState } from 'react';
import { SCIENCE_STEPS } from '../constants';

const Science: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      // Start animating when the section enters the viewport
      const startOffset = windowHeight * 0.5; // Starts when section is half way up
      
      // Calculate how much of the section has been scrolled past
      // relative to the start point
      let progress = -rect.top + startOffset;
      
      // Clamp values
      if (progress < 0) progress = 0;
      if (progress > sectionHeight) progress = sectionHeight;

      setLineHeight(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="science" ref={sectionRef} className="py-24 bg-[#05080f]/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text">How It Works</h2>
          <p className="text-arcovel-muted mt-2">First-principles engineering.</p>
        </div>

        <div className="relative">
          {/* Vertical Grid Line (Desktop) */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-arcovel-border/30 hidden md:block"></div>
          
          {/* Animated Laser Line (Desktop) - Moves Down */}
          <div 
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-arcovel-gold via-arcovel-gold-light to-transparent shadow-[0_0_15px_rgba(201,168,76,0.6)] hidden md:block transition-all duration-75 ease-linear"
            style={{ height: `${lineHeight}px`, maxHeight: '100%' }}
          >
             {/* Glowing Head of the laser */}
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-arcovel-gold rounded-full blur-[4px]"></div>
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>

          {/* Vertical Line (Mobile) - Static gradient */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-arcovel-gold/0 via-arcovel-gold/50 to-arcovel-gold/0 md:hidden"></div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-4 gap-8">
            {SCIENCE_STEPS.map((step, index) => (
              <div key={index} className="relative pl-12 md:pl-8 group">
                 {/* Desktop Connecting Line (Horizontal) */}
                 <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-arcovel-border group-last:hidden"></div>
                 
                 {/* Indicator Node */}
                 <div className="absolute left-2.5 top-1 md:left-0 md:top-4 w-3 h-3 -translate-x-1/2 md:translate-x-[0px] bg-arcovel-dark border border-arcovel-border group-hover:border-arcovel-gold rounded-full z-10 transition-colors duration-500 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    <div className="absolute inset-0 bg-arcovel-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 </div>

                 <div className="md:pt-12">
                    <span className="block text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-arcovel-border to-transparent mb-4 opacity-30 select-none group-hover:from-arcovel-gold group-hover:opacity-100 transition-all duration-500 transform group-hover:-translate-y-1">
                        {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-arcovel-text mb-3 group-hover:text-arcovel-gold transition-colors duration-300">
                        {step.title}
                    </h3>
                    <p className="text-sm text-arcovel-muted leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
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