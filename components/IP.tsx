import React from 'react';

const IP: React.FC = () => {
  return (
    <section id="ip" className="py-20 bg-arcovel-card border-y border-arcovel-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="md:w-1/2">
            <h2 className="text-sm font-semibold text-arcovel-gold uppercase tracking-widest mb-2">Intellectual Property</h2>
            <h3 className="text-3xl font-bold text-arcovel-text mb-6">A Portfolio Built on First Principles.</h3>
            <p className="text-arcovel-muted mb-4">
                We protect the physics, not just the implementation. Our IP strategy covers the fundamental Rate-Matching framework, the Bölke Protocol for material quenching, and the symmetric coupling architecture of the Quark chip.
            </p>
            <p className="text-sm text-arcovel-muted opacity-70">
                Provisional applications lodged with the CIPC (South Africa). Immutable priority date established.
            </p>
        </div>

        <div className="md:w-1/2 flex flex-col items-center md:items-end">
            <div className="text-center md:text-right">
                <span className="block text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
                    42
                </span>
                <span className="block text-xl text-arcovel-text font-medium mt-2">
                    Patent Families
                </span>
                <span className="block text-sm text-arcovel-gold mt-1 font-mono">
                    Filed Dec 13, 2025
                </span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default IP;