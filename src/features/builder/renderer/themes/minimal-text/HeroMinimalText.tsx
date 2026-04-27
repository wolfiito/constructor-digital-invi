import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { HeroBackground, HeroFadeIn } from '../../components/shared/HeroShared';

export const HeroMinimalText: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.imageUrl} themeClass="bg-white" overlayClass="bg-white/90">
    <HeroFadeIn delay={0.2}>
      <div className="max-w-5xl mx-auto py-12 md:py-20 text-left w-full px-4 md:px-12 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="text-2xl md:text-4xl font-serif text-stone-400 italic mb-8">{data.subTitle}</h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-stone-900 mb-12 leading-none tracking-tighter">{data.title}</h1>
          <div className="flex flex-col gap-4 text-stone-500 font-sans tracking-wide">
            <p className="text-lg uppercase">{data.date}</p>
            {data.location && <p className="text-lg uppercase">{data.location}</p>}
          </div>
        </div>
        {data.featuredImage && (
          <div className="flex-1 w-full">
            <img src={data.featuredImage} alt={data.title} className="w-full aspect-[3/4] object-cover shadow-2xl rounded-sm" />
          </div>
        )}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);
