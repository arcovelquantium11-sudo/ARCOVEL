import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-arcovel-dark/90 backdrop-blur-md border-b border-arcovel-border py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
                 {/* Outer decorative ring */}
                 <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_20s_linear_infinite]">
                    <circle cx="50" cy="50" r="48" stroke="#2a3548" strokeWidth="1" fill="none" strokeDasharray="10 10" />
                    <circle cx="50" cy="50" r="42" stroke="#2a3548" strokeWidth="1" fill="none" strokeDasharray="5 5" opacity="0.5" />
                 </svg>
                 
                 {/* Inner active ring */}
                 <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                    <defs>
                        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#c9a84c" />
                            <stop offset="100%" stopColor="#e2c97e" />
                        </linearGradient>
                    </defs>
                    <path d="M50 20 A30 30 0 1 1 20 50" stroke="url(#logoGradient)" strokeWidth="3" fill="none" strokeLinecap="round" className="opacity-90" />
                    <line x1="50" y1="50" x2="25" y2="75" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="50" cy="50" r="3" fill="#f1f5f9" />
                    <circle cx="25" cy="75" r="2" fill="#c9a84c" />
                 </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight lowercase flex">
                <span className="text-slate-400 group-hover:text-slate-300 transition-colors">arc</span>
                <span className="text-arcovel-gold group-hover:text-arcovel-gold-light transition-colors">ovel</span>
            </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-medium text-arcovel-muted hover:text-arcovel-gold transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-arcovel-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-arcovel-text p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-arcovel-dark border-b border-arcovel-border">
            <div className="flex flex-col p-6 space-y-4">
                {NAV_ITEMS.map((item) => (
                    <a 
                    key={item.label} 
                    href={item.href}
                    className="text-arcovel-text hover:text-arcovel-gold font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                    >
                    {item.label}
                    </a>
                ))}
            </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;