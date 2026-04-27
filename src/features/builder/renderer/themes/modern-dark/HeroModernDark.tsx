import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { HeroBackground, HeroFadeIn } from '../../components/shared/HeroShared';

export const HeroModernDark: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.imageUrl} themeClass="bg-slate-950" overlayClass="bg-slate-950/80">
    <HeroFadeIn>
      <div className="border border-amber-500/30 p-8 md:p-12 rounded-2xl backdrop-blur-md bg-slate-900/40 shadow-2xl max-w-3xl w-full mx-auto">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full shadow-[0_0_30px_rgba(245,158,11,0.15)] mx-auto mb-8 border border-amber-500/50 grayscale hover:grayscale-0 transition-all duration-700" />
        )}
        <span className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-6 block font-semibold">{data.subTitle}</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">{data.title}</h1>
        <p className="text-xl text-slate-300 font-light mb-4">{data.date}</p>
        {data.location && (
          <p className="text-sm text-slate-400 uppercase tracking-wider flex items-center justify-center gap-2 mt-6">
            <span className="w-4 h-px bg-amber-500/50"></span>{data.location}<span className="w-4 h-px bg-amber-500/50"></span>
          </p>
        )}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);
