import React from 'react';
import { TEAM_MEMBER } from '../constants';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-arcovel-dark">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-arcovel-text mb-12">Leadership</h2>
        
        <div className="bg-gradient-to-b from-arcovel-card to-arcovel-dark border border-arcovel-border p-8 rounded-2xl relative overflow-hidden group hover:border-arcovel-border/80 transition-all">
           {/* Abstract Avatar */}
           <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-arcovel-dark border-2 border-arcovel-gold/30 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(201,168,76,0.2),_transparent)]"></div>
                <svg className="w-12 h-12 text-arcovel-gold opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
           </div>
           
           <h3 className="text-2xl font-bold text-arcovel-text">{TEAM_MEMBER.name}</h3>
           <p className="text-arcovel-gold text-sm font-medium tracking-wide uppercase mb-6">{TEAM_MEMBER.role}</p>
           
           <p className="text-arcovel-muted leading-relaxed">
             {TEAM_MEMBER.bio}
           </p>
        </div>

        <p className="mt-12 text-sm text-arcovel-muted opacity-50 tracking-widest uppercase">
            More introductions coming soon
        </p>
      </div>
    </section>
  );
};

export default Team;