import React from 'react';

const ParadigmShift: React.FC = () => {
  return (
    <section id="paradigm" className="py-24 bg-arcovel-dark relative border-t border-arcovel-border">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text">
                Why Rate-Matching<br/>Changes Everything
            </h2>
            <div className="space-y-4 text-arcovel-muted leading-relaxed">
                <p>
                    For decades, the industry has equated quantum coherence with zero energy. 
                    This "Cryogenic Paradigm" traps the future of computing in dilution refrigerators, 
                    fighting a losing battle against thermodynamics.
                </p>
                <p>
                    Arcovel flips the equation. We don't freeze the system; we match the rate of the environment.
                    By engineering the bath interaction, we turn thermal noise into a stabilizing force.
                </p>
            </div>
            
            <blockquote className="border-l-2 border-arcovel-gold pl-6 italic text-arcovel-gold-light text-lg">
                "The quantum-classical boundary is not an energy threshold. It is a timescale. We tune it."
                <footer className="text-sm text-arcovel-muted mt-2 not-italic font-semibold">— Dr. S. Bölke, Chief Architect</footer>
            </blockquote>
        </div>

        {/* Right: Infographic */}
        <div className="relative bg-arcovel-card rounded-xl border border-arcovel-border overflow-hidden shadow-2xl">
            <div className="grid grid-cols-2 h-96">
                {/* Cold Side */}
                <div className="bg-[#0f172a] p-6 flex flex-col items-center justify-center relative border-r border-arcovel-border/50">
                    <div className="absolute top-4 text-xs font-mono text-arcovel-blue uppercase tracking-widest">Old Paradigm</div>
                    <div className="mb-4 text-center">
                        <div className="w-16 h-16 rounded-full border border-arcovel-blue/30 flex items-center justify-center mx-auto mb-2 animate-pulse">
                             <div className="w-2 h-2 bg-arcovel-blue rounded-full"></div>
                        </div>
                        <span className="text-arcovel-blue font-bold">0.01 Kelvin</span>
                    </div>
                    <p className="text-xs text-center text-slate-500 max-w-[150px]">
                        Cryogenic lock-in.
                        Expensive. Fragile.
                        Scaling impossible.
                    </p>
                </div>

                {/* Warm Side */}
                <div className="bg-gradient-to-br from-[#1a1f2e] to-[#251f15] p-6 flex flex-col items-center justify-center relative">
                    <div className="absolute top-4 text-xs font-mono text-arcovel-gold uppercase tracking-widest">Rate-Matching</div>
                    <div className="mb-4 text-center">
                         <div className="w-16 h-16 relative mx-auto mb-2">
                            <div className="absolute inset-0 border border-arcovel-gold rounded-full animate-[spin_10s_linear_infinite]"></div>
                            <div className="absolute inset-2 border border-arcovel-gold/50 rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-3 h-3 bg-arcovel-gold rounded-full shadow-[0_0_10px_#c9a84c]"></div>
                            </div>
                         </div>
                        <span className="text-arcovel-gold font-bold">310 Kelvin</span>
                    </div>
                    <p className="text-xs text-center text-arcovel-muted max-w-[150px]">
                        Room temperature.
                        Dynamic stability.
                        Infinite scale.
                    </p>
                </div>
            </div>
            
            {/* Overlay Graphic Line */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-arcovel-dark rounded-full border border-arcovel-border flex items-center justify-center z-10">
                <span className="text-arcovel-text font-bold text-lg">VS</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ParadigmShift;