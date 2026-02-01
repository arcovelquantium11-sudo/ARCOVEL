import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ParadigmShift from './components/ParadigmShift';
import Platform from './components/Platform';
import Science from './components/Science';
import IP from './components/IP';
import Team from './components/Team';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-arcovel-dark text-arcovel-text selection:bg-arcovel-gold selection:text-arcovel-dark relative overflow-hidden">
      {/* Dynamic Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-arcovel-blue/5 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-arcovel-gold/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-3s' }}></div>
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-arcovel-gold/5 rounded-full blur-[150px] animate-pulse-slow"></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <ParadigmShift />
          <Platform />
          <Science />
          <IP />
          <Team />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;