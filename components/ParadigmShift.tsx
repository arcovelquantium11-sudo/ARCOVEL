import React from 'react';

const ParadigmShift: React.FC = () => {
  return (
    <section id="paradigm" className="py-24 bg-transparent relative border-t border-arcovel-border/50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="space-y-8 z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text">
                Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-arcovel-gold to-white">Rate-Matching</span><br/>Changes Everything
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
        <div className="relative bg-arcovel-card rounded-xl border border-arcovel-border overflow-hidden shadow-2xl group">
            <div className="grid grid-cols-2 h-96">
                {/* Cold Side */}
                <div className="bg-[#0f172a] p-6 flex flex-col items-center justify-center relative border-r border-arcovel-border/50">
                    <div className="absolute top-4 text-xs font-mono text-arcovel-blue uppercase tracking-widest opacity-70">Old Paradigm</div>
                    <div className="mb-4 text-center">
                        <div className="w-16 h-16 rounded-full border border-arcovel-blue/30 flex items-center justify-center mx-auto mb-2 animate-pulse">
                             <div className="w-2 h-2 bg-arcovel-blue rounded-full shadow-[0_0_10px_#4fa3e0]"></div>
                        </div>
                        <span className="text-arcovel-blue font-bold tracking-wider">0.01 K</span>
                    </div>
                    <p className="text-xs text-center text-slate-500 max-w-[150px]">
                        Cryogenic lock-in.
                        Expensive. Fragile.
                    </p>
                </div>

                {/* Warm Side */}
                <div className="bg-gradient-to-br from-[#1a1f2e] to-[#251f15] p-6 flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Heat Haze Effect Background */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.15),transparent_70%)] animate-pulse-slow"></div>
                    
                    <div className="absolute top-4 text-xs font-mono text-arcovel-gold uppercase tracking-widest font-bold z-10">Rate-Matching</div>
                    <div className="mb-4 text-center z-10 relative">
                         <div className="w-20 h-20 relative mx-auto mb-2">
                            {/* Spinning Rings */}
                            <div className="absolute inset-0 border-2 border-arcovel-gold/30 border-t-arcovel-gold rounded-full animate-[spin_3s_linear_infinite]"></div>
                            <div className="absolute inset-2 border-2 border-arcovel-gold/20 border-b-arcovel-gold rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                            
                            {/* Core Glow */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-4 h-4 bg-arcovel-gold rounded-full shadow-[0_0_20px_#c9a84c] animate-pulse"></div>
                            </div>
                         </div>
                        <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-arcovel-gold to-white">310 K</span>
                    </div>
                    <p className="text-xs text-center text-arcovel-gold/80 max-w-[150px] z-10">
                        Room temperature.
                        Dynamic stability.
                    </p>
                </div>
            </div>
            
            {/* Overlay Graphic VS Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-arcovel-dark rounded-full border-2 border-arcovel-border flex items-center justify-center z-20 shadow-lg">
                <span className="text-arcovel-text font-black text-xs italic tracking-widest">VS</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ParadigmShift;