import React from 'react';
import HeroCanvas from './HeroCanvas';
import Button from './Button';

const Hero: React.FC = () => {
  const scrollToPlatform = () => {
    document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-arcovel-dark to-black">
      <HeroCanvas />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-3 py-1 border border-arcovel-blue/30 rounded-full bg-arcovel-blue/5 backdrop-blur-sm">
            <span className="text-arcovel-blue text-xs font-semibold tracking-widest uppercase">
                Frontier Physics
            </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-arcovel-text tracking-tight mb-6 leading-tight">
          Room temperature.<br />
          Full coherence.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-arcovel-gold to-arcovel-gold-light">
            No compromise.
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-arcovel-muted mb-10 font-light">
          The quantum-classical boundary is a timescale. We tune it. 
          Arcovel engineers quantum systems that operate stably at 310 Kelvin.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button onClick={scrollToPlatform}>Explore the Platform</Button>
          <a href="#science" className="text-arcovel-muted hover:text-arcovel-text transition-colors text-sm font-semibold tracking-wide border-b border-transparent hover:border-arcovel-muted pb-0.5">
            Read the Science &rarr;
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg className="w-6 h-6 text-arcovel-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;