import React from 'react';
import { HeroModule } from '@/shared/types/invitation';
import { HeroBackground, HeroFadeIn } from '../../components/shared/HeroShared';
import { ChevronDown } from 'lucide-react';

export const HeroClassic: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.imageUrl} themeClass="bg-stone-100" overlayClass="bg-stone-100/70 backdrop-blur-sm">
    <HeroFadeIn>
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-stone-50 font-sans">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-stone-50 to-stone-100"></div>
      <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-emerald-200/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"></div>
      <div className="absolute -bottom-40 -right-20 w-[35rem] h-[35rem] bg-teal-200/40 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"></div>
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-green-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-50"></div>
      <div className="absolute inset-0 z-0 opacity-[0.015] mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full max-w-4xl mx-auto">
        <p className="text-stone-500 tracking-[0.25em] md:tracking-[0.35em] uppercase text-xs md:text-sm mb-4 font-medium">
          Tenemos el honor de invitarte
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-stone-800 mb-4 tracking-wide">
          {data.title.split(" y ")[0]} <span className="text-emerald-600 italic text-5xl md:text-7xl font-light">&</span> {data.title.split(" y ")[1]}
        </h1>
        <p className="text-stone-600 text-lg md:text-2xl font-light mb-12 italic">
          Un nuevo capítulo comienza.
        </p>
        <div className="flex flex-col items-center space-y-3 border-t border-emerald-200 pt-8 px-8 md:px-16">
          <p className="text-stone-800 text-xl md:text-2xl font-medium tracking-widest uppercase">
            {data.date}
          </p>
          <p className="text-emerald-700 text-xs md:text-sm tracking-widest uppercase font-semibold">
            Valle de Bravo, México
          </p>
        </div>
      </div>
      <div className="absolute bottom-8 z-10 flex flex-col items-center animate-bounce text-emerald-700 cursor-pointer hover:text-emerald-500 transition-colors">
        <span className="text-[10px] md:text-xs uppercase tracking-widest mb-2 font-bold">Descubrir</span>
        <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background-color: #10b981;
          border-radius: 50%;
          opacity: 0;
          animation: float 8s infinite ease-in-out;
        }
        .particle:nth-child(even) {
          background-color: #d97706;
          width: 3px;
          height: 3px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          25% { opacity: 0.4; }
          50% { transform: translateY(-40px) translateX(20px) scale(1.2); opacity: 0.15; }
          75% { opacity: 0.4; }
        }
      `}} />
      <div className="particle" style={{ top: '20%', left: '15%', animationDelay: '0s' }}></div>
      <div className="particle" style={{ top: '65%', left: '85%', animationDelay: '2.5s' }}></div>
      <div className="particle" style={{ top: '45%', left: '70%', animationDelay: '5s' }}></div>
      <div className="particle" style={{ top: '75%', left: '25%', animationDelay: '1.5s' }}></div>
      <div className="particle" style={{ top: '85%', left: '60%', animationDelay: '3.5s' }}></div>
      <div className="particle" style={{ top: '30%', left: '80%', animationDelay: '4s' }}></div>
    </div>  
    </HeroFadeIn>
  </HeroBackground>
);
