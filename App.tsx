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
    <div className="min-h-screen bg-arcovel-dark text-arcovel-text selection:bg-arcovel-gold selection:text-arcovel-dark">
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
  );
};

export default App;