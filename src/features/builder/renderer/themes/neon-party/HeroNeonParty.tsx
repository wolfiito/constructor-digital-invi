import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { HeroBackground, HeroFadeIn } from '../../components/shared/HeroShared';

export const HeroNeonParty: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.imageUrl} themeClass="bg-black" overlayClass="bg-black/80">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center border border-cyan-900/50 p-8 md:p-12 shadow-[inset_0_0_30px_rgba(34,211,238,0.1)] relative">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400"></div>
        
        {data.featuredImage && (
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10 overflow-hidden rotate-45 border-2 border-transparent">
             <img src={data.featuredImage} alt={data.title} className="relative w-full h-full object-cover -rotate-45 scale-150" />
             <div className="absolute inset-0 border border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
          </div>
        )}
        <span className="text-xs font-mono tracking-[0.4em] text-cyan-600 uppercase mb-4 block">&lt; {data.subTitle} /&gt;</span>
        <h1 className="text-5xl md:text-7xl font-mono font-bold text-cyan-400 mb-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">{data.title}</h1>
        <p className="text-lg text-cyan-100 font-mono tracking-widest mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-cyan-500/80 font-mono uppercase tracking-[0.3em] mt-8 bg-cyan-950/50 inline-block px-4 py-2 border border-cyan-900">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);
