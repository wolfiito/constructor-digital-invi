import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { HeroBackground, HeroFadeIn } from '../../components/shared/HeroShared';

export const HeroFloralChic: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.imageUrl} themeClass="bg-green-50" overlayClass="bg-green-50/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="border-2 border-rose-200 rounded-[3rem] p-8 md:p-16 max-w-2xl mx-auto bg-white/40 backdrop-blur-md shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-24 h-24 bg-rose-100 rounded-br-full opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-green-100 rounded-tl-full opacity-50"></div>
        <div className="relative z-10">
          {data.featuredImage && (
            <div className="relative w-40 h-40 md:w-52 md:h-52 mx-auto mb-8">
              <div className="absolute inset-[-8px] border-[3px] border-rose-200 border-dotted rounded-full"></div>
              <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover rounded-full p-1 bg-white shadow-sm" />
            </div>
          )}
          <span className="text-sm tracking-widest text-green-700 uppercase mb-6 block font-medium">{data.subTitle}</span>
          <h1 className="text-5xl md:text-7xl font-serif text-rose-900 mb-8 leading-tight">{data.title}</h1>
          <p className="text-lg text-rose-700/80 font-serif italic mb-6">{data.date}</p>
          {data.location && <p className="text-xs text-green-800 uppercase tracking-[0.2em] pt-6 border-t border-rose-200/50">{data.location}</p>}
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);
