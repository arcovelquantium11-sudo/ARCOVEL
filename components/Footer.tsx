import React from 'react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#05080f] border-t border-arcovel-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-20">
            <div className="text-center md:text-left">
                {/* Brand Logo */}
                <div className="flex items-center justify-center md:justify-start gap-2 mb-6 opacity-90">
                    <div className="relative w-6 h-6 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                            <circle cx="50" cy="50" r="45" stroke="#2a3548" strokeWidth="2" fill="none" />
                            <path d="M50 20 A30 30 0 1 1 20 50" stroke="#c9a84c" strokeWidth="4" fill="none" strokeLinecap="round" />
                            <line x1="50" y1="50" x2="25" y2="75" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span className="text-lg font-bold tracking-tight lowercase flex">
                        <span className="text-slate-500">arc</span>
                        <span className="text-arcovel-gold">ovel</span>
                    </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-arcovel-text mb-4">
                    If you build at the frontier,<br/>we want to talk.
                </h2>
                <p className="text-arcovel-muted">
                    We are selectively partnering with aerospace, defense, and intelligence leaders.
                </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <a href="mailto:technical@arcovel.com">
                    <Button variant="primary">Request Technical Briefing</Button>
                </a>
                <a href="mailto:investors@arcovel.com">
                    <Button variant="outline">Investor Enquiries</Button>
                </a>
            </div>
        </div>

        <div className="border-t border-arcovel-border/30 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-arcovel-muted">
            <p>&copy; 2026 Arcovel Pty Ltd. Cape Town, South Africa. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-arcovel-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-arcovel-gold transition-colors">Terms of Service</a>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;