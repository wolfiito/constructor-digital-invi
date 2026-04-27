// src/features/renderer/themes/ethereal-noir/HeroEtherealNoir.tsx
import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { Calendar, MapPin, ChevronDown, Music, Share2 } from 'lucide-react';
import { FadeInUp } from '@/shared/components/animations/FadeInUp';
import { SlowZoomBackground } from '@/shared/components/animations/SlowZoomBackground';
import { StickyBackground } from '@/shared/components/animations/StickyBackground';

export const HeroEtherealNoir: React.FC<{ data: HeroModule['data'] }> = ({ data }) => {
  const nameParts = data.title.split('&');

  return (
    <StickyBackground>
      {/* Tu Hero vuelve a ser totalmente normal (relative, h-full, z-0) */}
      <div className="relative w-full h-full z-0 bg-neutral-950 font-sans text-neutral-100 selection:bg-neutral-50 selection:text-neutral-900 overflow-hidden">
        
        <SlowZoomBackground imageUrl={data.imageUrl} />

        <main className="w-full relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center">
          
          <FadeInUp delayMs={100}>
            <span className="text-xs md:text-sm uppercase tracking-[0.6em] text-neutral-400 mb-8 block">
              {data.subTitle || 'Estás invitado a celebrar'}
            </span>
          </FadeInUp>

          <FadeInUp delayMs={300} className="mb-12 w-full">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif tracking-tighter flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <span>{nameParts[0]}</span>
              {nameParts.length > 1 && (
                <span className="italic font-light text-neutral-400 text-4xl md:text-6xl">&</span>
              )} 
              <span>{nameParts[1]}</span>
            </h1>
            <div className="h-px w-12 bg-neutral-700 mx-auto mt-6"></div>
          </FadeInUp>

          <FadeInUp delayMs={500} className="space-y-6 w-full">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3 text-neutral-300">
                <Calendar size={18} className="text-neutral-500 shrink-0" />
                <span className="text-sm sm:text-lg md:text-xl font-light tracking-widest uppercase text-center">
                  {data.date}
                </span>
              </div>
              {data.location && (
                <div className="flex items-center gap-3 text-neutral-300">
                  <MapPin size={18} className="text-neutral-500 shrink-0" />
                  <span className="text-xs sm:text-sm md:text-base font-light tracking-wide italic text-center">
                    {data.location}
                  </span>
                </div>
              )}
            </div>

            {(data as any).welcomeMessage && (
              <p className="max-w-xs md:max-w-md mx-auto text-sm md:text-base text-neutral-400 font-light leading-relaxed italic px-4">
                {(data as any).welcomeMessage}
              </p>
            )}
          </FadeInUp>

          <FadeInUp delayMs={700} className="mt-12 flex flex-col gap-4 w-full max-w-[280px] sm:max-w-xs">
            <button className="w-full group relative overflow-hidden px-6 sm:px-8 py-4 bg-neutral-100 text-neutral-900 rounded-full font-medium transition-all duration-500 hover:pr-12 cursor-pointer flex justify-center items-center">
              <span className="relative z-10 uppercase tracking-widest text-[10px] sm:text-xs">Confirmar Asistencia</span>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Share2 size={16} />
              </div>
            </button>
            
            <button className="w-full px-6 sm:px-8 py-4 border border-neutral-800 rounded-full font-medium text-neutral-300 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer">
              <Music size={16} />
              <span className="uppercase tracking-widest text-[9px] sm:text-[10px]">Lista de Regalos</span>
            </button>
          </FadeInUp>

          <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3 opacity-40 w-full">
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] text-center">Detalles</span>
            <ChevronDown size={20} className="animate-bounce" />
          </div>
        </main>
      </div>
    </StickyBackground>
  );
};