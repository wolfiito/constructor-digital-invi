// src/features/renderer/components/HeroRenderer.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HeroModule } from '@/shared/types/invitation';
import { Leaf, ChevronDown } from 'lucide-react';
// ==========================================
// 1. COMPONENTES REUTILIZABLES & WRAPPERS
// ==========================================

// FadeIn específico para el Hero (con mayor duración y desplazamiento)
const HeroFadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: 'easeOut', delay }}
    className="w-full relative z-10"
  >
    {children}
  </motion.div>
);

// Wrapper inteligente para fondos
const HeroBackground: React.FC<{ 
  bgUrl?: string; 
  themeClass: string; 
  overlayClass: string;
  children: React.ReactNode;
}> = ({ bgUrl, themeClass, overlayClass, children }) => {
  return (
    <div className={`relative w-full min-h-[70vh] flex flex-col items-center justify-center overflow-hidden ${themeClass}`}>
      {bgUrl && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bgUrl})` }}
          />
          <div className={`absolute inset-0 ${overlayClass}`} />
        </>
      )}
      <div className="relative z-10 w-full p-8 flex flex-col items-center text-center">
        {children}
      </div>
    </div>
  );
};

// ==========================================
// 2. LOTE 1: DISEÑOS DE HERO (PORTADA)
// ==========================================
const ClassicTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-stone-100" overlayClass="bg-stone-100/70 backdrop-blur-sm">
    <HeroFadeIn>
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-stone-50 font-sans">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-stone-50 to-stone-100"></div>
      {/* Textura de Acuarela Verde - Superior Izquierda */}
      <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-emerald-200/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"></div>
      {/* Textura de Acuarela Verde - Inferior Derecha */}
      <div className="absolute -bottom-40 -right-20 w-[35rem] h-[35rem] bg-teal-200/40 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"></div>
      {/* Textura de Acuarela Verde - Centro Izquierda (sutil) */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-green-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-50"></div>
      {/* Textura sutil de ruido (simula grano de papel fino) */}
      <div className="absolute inset-0 z-0 opacity-[0.015] mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full max-w-4xl mx-auto">
        
        {/* Pre-título */}
        <p className="text-stone-500 tracking-[0.25em] md:tracking-[0.35em] uppercase text-xs md:text-sm mb-4 font-medium">
          Tenemos el honor de invitarte
        </p>

        {/* Nombres (Tipografía Serif para elegancia) */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-stone-800 mb-4 tracking-wide">
          {data.title.split(" y ")[0]} <span className="text-emerald-600 italic text-5xl md:text-7xl font-light">&</span> {data.title.split(" y ")[1]}
        </h1>

        {/* Subtítulo temático */}
        <p className="text-stone-600 text-lg md:text-2xl font-light mb-12 italic">
          Un nuevo capítulo comienza.
        </p>

        {/* Separador y Fecha */}
        <div className="flex flex-col items-center space-y-3 border-t border-emerald-200 pt-8 px-8 md:px-16">
          <p className="text-stone-800 text-xl md:text-2xl font-medium tracking-widest uppercase">
            {data.date}
          </p>
          <p className="text-emerald-700 text-xs md:text-sm tracking-widest uppercase font-semibold">
            Valle de Bravo, México
          </p>
        </div>
      </div>

      {/* PASO 1.3: Llamado a la Acción (Scroll) */}
      <div className="absolute bottom-8 z-10 flex flex-col items-center animate-bounce text-emerald-700 cursor-pointer hover:text-emerald-500 transition-colors">
        <span className="text-[10px] md:text-xs uppercase tracking-widest mb-2 font-bold">Descubrir</span>
        <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
      </div>

      {/* PASO 1.4: Detalles visuales (Partículas sutiles) adaptadas a fondo claro */}
      <style dangerouslySetInnerHTML={{__html: `
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background-color: #10b981; /* Verde esmeralda */
          border-radius: 50%;
          opacity: 0;
          animation: float 8s infinite ease-in-out;
        }
        .particle:nth-child(even) {
          background-color: #d97706; /* Toque cálido ámbar */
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

      {/* Instancias de partículas */}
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

const ModernDarkTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-slate-950" overlayClass="bg-slate-950/80">
    <HeroFadeIn>
      <div className="border border-amber-500/30 p-8 md:p-12 rounded-2xl backdrop-blur-md bg-slate-900/40 shadow-2xl max-w-3xl w-full mx-auto">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full shadow-[0_0_30px_rgba(245,158,11,0.15)] mx-auto mb-8 border border-amber-500/50 grayscale hover:grayscale-0 transition-all duration-700" />
        )}
        <span className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-6 block font-semibold">{data.subtitle}</span>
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

const MinimalTextTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-white" overlayClass="bg-white/90">
    <HeroFadeIn delay={0.2}>
      <div className="max-w-5xl mx-auto py-12 md:py-20 text-left w-full px-4 md:px-12 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="text-2xl md:text-4xl font-serif text-stone-400 italic mb-8">{data.subtitle}</h2>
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

const FloralChicTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-green-50" overlayClass="bg-green-50/80 backdrop-blur-sm">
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
          <span className="text-sm tracking-widest text-green-700 uppercase mb-6 block font-medium">{data.subtitle}</span>
          <h1 className="text-5xl md:text-7xl font-serif text-rose-900 mb-8 leading-tight">{data.title}</h1>
          <p className="text-lg text-rose-700/80 font-serif italic mb-6">{data.date}</p>
          {data.location && <p className="text-xs text-green-800 uppercase tracking-[0.2em] pt-6 border-t border-rose-200/50">{data.location}</p>}
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const NeonPartyTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-black" overlayClass="bg-black/70">
    <HeroFadeIn>
      <div className="flex flex-col items-center justify-center mix-blend-screen">
        {data.featuredImage && (
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-cyan-500 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
            <img src={data.featuredImage} alt={data.title} className="relative w-full h-full object-cover rounded-xl border-2 border-cyan-400 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" />
          </div>
        )}
        <span className="text-xs md:text-sm font-mono tracking-[0.5em] text-cyan-400 uppercase mb-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">// {data.subtitle} //</span>
        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mb-8 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">{data.title}</h1>
        <div className="bg-pink-500/10 border border-pink-500/50 px-6 py-3 rounded-full backdrop-blur-md">
          <p className="text-lg md:text-xl text-pink-300 font-mono tracking-widest">{data.date}</p>
        </div>
        {data.location && <p className="text-sm text-cyan-500/80 font-mono uppercase tracking-[0.3em] mt-8">LOC: {data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 3. LOTE 2: ROMÁNTICOS Y RÚSTICOS
// ==========================================
const VintageWoodTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-[#fdfaf5]" overlayClass="bg-[#fdfaf5]/85">
    <HeroFadeIn>
      <div className="border-2 border-dashed border-[#8b5a2b]/30 p-8 md:p-12 max-w-3xl mx-auto bg-white/50 backdrop-blur-sm">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full shadow-lg mx-auto mb-8 border-4 border-[#fdfaf5]" />
        )}
        <span className="text-xs md:text-sm tracking-[0.3em] text-[#8b5a2b] uppercase mb-4 block">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-[#5c3a21] mb-6">{data.title}</h1>
        <p className="text-lg text-[#8b5a2b]/80 font-serif italic mb-6">{data.date}</p>
        {data.location && <p className="text-xs text-[#5c3a21] uppercase tracking-[0.2em] border-t border-[#8b5a2b]/20 pt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const OceanBreezeTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-cyan-50" overlayClass="bg-cyan-50/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center">
        {data.featuredImage && (
          <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto mb-10">
            <div className="absolute inset-[-15px] border border-cyan-200 rounded-full animate-[spin_20s_linear_infinite]"></div>
            <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover rounded-full shadow-[0_10px_30px_rgba(6,182,212,0.2)]" />
          </div>
        )}
        <span className="text-sm tracking-[0.4em] text-cyan-600 uppercase mb-4 block font-light">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-light text-cyan-900 mb-6 tracking-wide">{data.title}</h1>
        <p className="text-lg text-cyan-700 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-cyan-600 uppercase tracking-widest mt-6">~ {data.location} ~</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const GothicRomanceTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-zinc-950" overlayClass="bg-zinc-950/90">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto text-center border-y border-rose-900/40 py-12 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-zinc-950 border border-rose-900 rotate-45"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-zinc-950 border border-rose-900 rotate-45"></div>
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-64 md:w-64 md:h-80 object-cover mx-auto mb-10 border border-rose-900/30 grayscale contrast-125 shadow-[0_0_40px_rgba(159,18,57,0.15)]" />
        )}
        <span className="text-xs tracking-[0.5em] text-zinc-500 uppercase mb-6 block font-serif">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-rose-800 mb-8 drop-shadow-sm">{data.title}</h1>
        <p className="text-lg text-zinc-400 font-light mb-4 tracking-wider">{data.date}</p>
        {data.location && <p className="text-xs text-zinc-500 uppercase tracking-[0.2em] mt-8">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const RoyalGoldTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-yellow-50" overlayClass="bg-yellow-50/90">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto p-2 border border-yellow-300 shadow-xl bg-white/50 backdrop-blur-sm rounded-sm">
        <div className="border border-yellow-400 p-8 md:p-16 flex flex-col items-center">
          {data.featuredImage && (
            <div className="relative w-56 h-72 md:w-72 md:h-96 mx-auto mb-10 p-2 border-[3px] border-double border-yellow-500">
              <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover" />
            </div>
          )}
          <span className="text-xs tracking-[0.4em] text-yellow-700 uppercase mb-4 block font-medium">{data.subtitle}</span>
          <h1 className="text-5xl md:text-7xl font-serif text-yellow-800 mb-6">{data.title}</h1>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6"></div>
          <p className="text-lg text-yellow-700/80 font-serif italic mb-4">{data.date}</p>
          {data.location && <p className="text-xs text-yellow-600 uppercase tracking-[0.3em] mt-6">{data.location}</p>}
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const RusticCountryTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-stone-200" overlayClass="bg-stone-200/80">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <div className="bg-white p-4 pb-12 shadow-xl -rotate-2 hover:rotate-0 transition-transform duration-500 mb-10 max-w-sm w-full mx-auto">
            <img src={data.featuredImage} alt={data.title} className="w-full aspect-square object-cover border border-stone-100" />
          </div>
        )}
        <h2 className="text-2xl md:text-3xl font-serif text-amber-800 italic mb-4">{data.subtitle}</h2>
        <h1 className="text-6xl md:text-8xl font-serif text-stone-800 mb-8">{data.title}</h1>
        <p className="text-xl text-stone-600 font-mono tracking-widest mb-4">{data.date}</p>
        {data.location && (
          <div className="mt-8 border-t border-amber-900/20 pt-6">
             <p className="text-sm text-stone-500 uppercase tracking-widest">{data.location}</p>
          </div>
        )}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 4. LOTE 3: NATURALEZA Y MINIMALISMO
// ==========================================
const TerracottaDesertTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-[#f4ece3]" overlayClass="bg-[#f4ece3]/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        {data.featuredImage && (
          <div className="flex-1 w-full flex justify-center md:justify-end">
            <img src={data.featuredImage} alt={data.title} className="w-56 h-80 md:w-72 md:h-96 object-cover rounded-t-full shadow-lg border-b-8 border-[#c8795a]" />
          </div>
        )}
        <div className={`flex-1 text-center ${data.featuredImage ? 'md:text-left' : ''}`}>
          <span className="text-xs tracking-[0.4em] text-[#c8795a] uppercase mb-4 block font-bold">{data.subtitle}</span>
          <h1 className="text-6xl md:text-7xl font-serif text-[#8a4b31] mb-6 leading-none">{data.title}</h1>
          <p className="text-lg text-[#a66a4f] mb-8 font-serif italic">{data.date}</p>
          {data.location && <p className="text-xs text-[#8a4b31]/70 uppercase tracking-[0.2em] inline-block border border-[#c8795a]/30 px-4 py-2 rounded-full">{data.location}</p>}
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const CelestialNightTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-indigo-950" overlayClass="bg-indigo-950/80">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full"></div>
            <img src={data.featuredImage} alt={data.title} className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border border-indigo-300/30 shadow-[0_0_40px_rgba(165,180,252,0.15)]" />
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-100/10 rotate-45 blur-sm"></div>
          </div>
        )}
        <span className="text-xs tracking-[0.5em] text-indigo-300 uppercase mb-4 block">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-light text-indigo-50 mb-8 drop-shadow-[0_0_10px_rgba(224,231,255,0.5)]">{data.title}</h1>
        <p className="text-lg text-indigo-200/80 font-light tracking-widest mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-indigo-400 uppercase tracking-[0.3em] mt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const WinterWonderlandTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-slate-50" overlayClass="bg-white/60 backdrop-blur-md">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto bg-white/40 p-10 md:p-16 rounded-[2rem] border border-white shadow-[0_8px_32px_rgba(186,230,253,0.3)] backdrop-blur-xl text-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-2xl shadow-sm mx-auto mb-8 border-[4px] border-white/80" />
        )}
        <span className="text-xs tracking-[0.3em] text-sky-600 uppercase mb-4 block font-medium">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-light text-sky-900 mb-6">{data.title}</h1>
        <p className="text-lg text-sky-700/80 font-serif italic mb-6">{data.date}</p>
        {data.location && <p className="text-xs text-sky-600 uppercase tracking-[0.2em] border-t border-sky-100 pt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const TropicalParadiseTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-emerald-50" overlayClass="bg-emerald-50/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-56 h-56 md:w-80 md:h-80 object-cover rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl mx-auto mb-10 border border-emerald-200" />
        )}
        <span className="text-sm tracking-widest text-emerald-600 uppercase mb-4 block font-bold">{data.subtitle}</span>
        <h1 className="text-6xl md:text-8xl font-serif text-emerald-900 mb-6 leading-tight">{data.title}</h1>
        <div className="w-12 h-1 bg-emerald-300 mx-auto mb-6 rounded-full"></div>
        <p className="text-xl text-emerald-700/90 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-sm text-emerald-800 uppercase tracking-[0.2em] mt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const MinimalMonochromeTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-white" overlayClass="bg-white/95">
    <HeroFadeIn>
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className={`text-left ${!data.featuredImage ? 'md:col-span-2 md:text-center' : ''}`}>
          <h2 className="text-xl md:text-2xl font-black text-black uppercase tracking-tighter mb-4 border-b-4 border-black inline-block pb-1">{data.subtitle}</h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-black mb-8 leading-none tracking-tighter uppercase">{data.title}</h1>
          <div className="space-y-2">
            <p className="text-lg font-bold text-black uppercase tracking-widest">{data.date}</p>
            {data.location && <p className="text-base font-bold text-black/60 uppercase tracking-widest">{data.location}</p>}
          </div>
        </div>
        {data.featuredImage && (
          <div className="w-full">
            <img src={data.featuredImage} alt={data.title} className="w-full aspect-[4/5] object-cover grayscale contrast-125 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[16px] hover:translate-y-[16px] transition-all duration-300" />
          </div>
        )}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 5. LOTE 4: ESTILOS DE ÉPOCA
// ==========================================
const ArtDecoTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-zinc-950" overlayClass="bg-zinc-950/90">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto border-[4px] border-double border-yellow-600/80 p-6 md:p-12 relative text-center">
        {data.featuredImage && (
          <div className="w-48 h-64 md:w-64 md:h-80 mx-auto mb-10 p-2 border border-yellow-600/50">
             <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover sepia-[.3] contrast-125" />
          </div>
        )}
        <span className="text-xs md:text-sm tracking-[0.4em] text-yellow-500 uppercase mb-4 block font-serif">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-yellow-400 mb-6 tracking-wide">{data.title}</h1>
        <div className="w-full h-px bg-yellow-600/50 mb-6 relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-zinc-950 border border-yellow-600 rotate-45"></div>
        </div>
        <p className="text-lg text-yellow-600/80 font-light tracking-[0.2em] mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-yellow-700 uppercase tracking-widest mt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const BohemianMacrameTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-[#FAF7F2]" overlayClass="bg-[#FAF7F2]/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-56 h-80 md:w-72 md:h-96 object-cover rounded-full shadow-md mx-auto mb-10 border-8 border-white" />
        )}
        <span className="text-sm tracking-widest text-[#A88B77] uppercase mb-4 block font-serif italic">{data.subtitle}</span>
        <h1 className="text-6xl md:text-8xl font-serif text-[#785942] mb-6">{data.title}</h1>
        <p className="text-xl text-[#A88B77] font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-[#785942]/60 uppercase tracking-[0.3em] mt-6 border-t border-[#A88B77]/30 pt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const PastelDreamTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-gradient-to-br from-fuchsia-50 to-cyan-50" overlayClass="bg-white/40 backdrop-blur-md">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto bg-white/60 p-10 md:p-16 rounded-[3rem] shadow-xl border border-white backdrop-blur-sm text-center">
        {data.featuredImage && (
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10">
             <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-200 to-cyan-200 rounded-full blur-xl opacity-60"></div>
             <img src={data.featuredImage} alt={data.title} className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-sm" />
          </div>
        )}
        <span className="text-xs tracking-[0.4em] text-purple-400 uppercase mb-4 block font-bold">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-light text-purple-900 mb-6">{data.title}</h1>
        <p className="text-lg text-purple-600/80 tracking-widest mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-cyan-600 uppercase tracking-widest mt-8 font-medium">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const EmeraldEleganceTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-emerald-950" overlayClass="bg-emerald-950/90">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center border-y border-yellow-500/30 py-12">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-64 md:w-64 md:h-80 object-cover mx-auto mb-10 border-2 border-emerald-800 shadow-2xl" />
        )}
        <span className="text-xs tracking-[0.4em] text-yellow-600 uppercase mb-6 block font-medium">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-emerald-50 mb-8">{data.title}</h1>
        <p className="text-lg text-emerald-200/60 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-yellow-700 uppercase tracking-widest mt-8">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const SunsetGlowTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-gradient-to-tr from-orange-500 via-rose-500 to-purple-600" overlayClass="bg-black/20">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-8 md:p-16 rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] text-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full mx-auto mb-10 border-4 border-white/30 shadow-lg" />
        )}
        <span className="text-sm tracking-[0.3em] text-white/80 uppercase mb-4 block font-light">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-md">{data.title}</h1>
        <p className="text-xl text-white/90 font-light tracking-wide mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-white/60 uppercase tracking-[0.2em] mt-8 bg-black/20 inline-block px-4 py-2 rounded-full">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 6. LOTE 5: TEXTURAS Y ARTE
// ==========================================
const IndustrialChicTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-zinc-900" overlayClass="bg-zinc-900/90">
    <HeroFadeIn>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">
        {data.featuredImage && (
          <div className="flex-1 w-full relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-zinc-700 z-0"></div>
            <img src={data.featuredImage} alt={data.title} className="relative z-10 w-full aspect-square object-cover grayscale contrast-125 shadow-2xl" />
          </div>
        )}
        <div className="flex-1 text-left w-full">
          <span className="text-xs font-mono tracking-[0.4em] text-zinc-500 uppercase mb-4 block">[{data.subtitle}]</span>
          <h1 className="text-6xl md:text-8xl font-black text-zinc-200 mb-8 leading-none tracking-tighter uppercase">{data.title}</h1>
          <div className="space-y-4 font-mono text-zinc-400">
            <p className="text-lg uppercase border-l-2 border-zinc-700 pl-4">{data.date}</p>
            {data.location && <p className="text-sm uppercase border-l-2 border-zinc-700 pl-4">{data.location}</p>}
          </div>
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const CherryBlossomTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-pink-50" overlayClass="bg-pink-50/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto mb-10 overflow-hidden rounded-full shadow-sm border border-pink-200">
             <div className="absolute inset-0 bg-pink-200 mix-blend-color opacity-20"></div>
             <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover" />
          </div>
        )}
        <span className="text-xs tracking-[0.4em] text-rose-400 uppercase mb-4 block font-medium">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-rose-800 mb-6">{data.title}</h1>
        <p className="text-lg text-rose-600/80 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-rose-400 uppercase tracking-[0.2em] mt-8">~ {data.location} ~</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const WatercolorWashTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-white" overlayClass="bg-white/60 backdrop-blur-sm">
    {!data.backgroundImage && (
      <div className="absolute inset-0 opacity-40 mix-blend-multiply filter blur-3xl">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
    )}
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto text-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-64 md:w-64 md:h-80 object-cover rounded-tl-[4rem] rounded-br-[4rem] shadow-lg mx-auto mb-10 border-4 border-white" />
        )}
        <span className="text-sm tracking-widest text-slate-500 uppercase mb-4 block font-serif italic">{data.subtitle}</span>
        <h1 className="text-6xl md:text-8xl font-light text-slate-800 mb-6 tracking-tight">{data.title}</h1>
        <p className="text-xl text-slate-600 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-slate-400 uppercase tracking-widest mt-8">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const VelvetPlumTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-[#3A0B3D]" overlayClass="bg-[#3A0B3D]/90">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto text-center p-8 md:p-16 border-2 border-[#D4AF37]/40 bg-[#4A0E4E]/50 backdrop-blur-sm">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-64 md:w-64 md:h-80 object-cover mx-auto mb-10 border-4 border-[#D4AF37]/60 shadow-2xl" />
        )}
        <span className="text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4 block font-bold">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-serif text-[#FFFDD0] mb-8 drop-shadow-md">{data.title}</h1>
        <p className="text-lg text-[#FFFDD0]/80 font-serif italic mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-[#D4AF37]/80 uppercase tracking-widest mt-8 border-t border-[#D4AF37]/30 pt-6">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const StarlightGlamourTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-slate-950" overlayClass="bg-slate-950/90">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
        <div className="absolute bottom-10 right-10 w-1.5 h-1.5 bg-yellow-100 rounded-full shadow-[0_0_8px_white]"></div>
        {data.featuredImage && (
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10">
             <div className="absolute inset-0 rounded-full border border-white/20 scale-110"></div>
             <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover rounded-full shadow-[0_0_50px_rgba(255,255,255,0.1)] grayscale contrast-125" />
          </div>
        )}
        <span className="text-xs tracking-[0.5em] text-zinc-400 uppercase mb-4 block font-light">{data.subtitle}</span>
        <h1 className="text-5xl md:text-8xl font-light text-zinc-100 mb-6 tracking-wide drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{data.title}</h1>
        <p className="text-lg text-zinc-400 font-light tracking-[0.2em] mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-zinc-500 uppercase tracking-widest mt-8">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 7. LOTE 6: TENDENCIAS MODERNAS
// ==========================================
const GlassmorphismTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" overlayClass="bg-black/10">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl p-8 md:p-16 rounded-[2rem] border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.2)] text-center">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-2xl mx-auto mb-10 shadow-xl" />
        )}
        <span className="text-sm tracking-[0.3em] text-white/80 uppercase mb-4 block font-medium">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-sm">{data.title}</h1>
        <p className="text-lg text-white/90 font-light tracking-wider mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-white/60 uppercase tracking-[0.2em] mt-8 bg-black/20 inline-block px-4 py-2 rounded-full backdrop-blur-md">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const RetroPopTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-yellow-300" overlayClass="bg-yellow-300/80">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto w-full flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {data.featuredImage && (
          <div className="w-full md:w-1/2 flex justify-center">
            <img src={data.featuredImage} alt={data.title} className="w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] transition-all duration-300" />
          </div>
        )}
        <div className={`w-full text-center md:text-left ${!data.featuredImage ? 'md:w-full md:text-center' : 'md:w-1/2'}`}>
          <span className="inline-block bg-black text-yellow-300 px-3 py-1 font-black uppercase tracking-widest text-xs mb-6 transform -rotate-2">{data.subtitle}</span>
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase tracking-tighter leading-none drop-shadow-[4px_4px_0_rgba(255,255,255,1)]">{data.title}</h1>
          <p className="text-xl font-bold text-black uppercase tracking-widest mb-4 bg-white inline-block px-2 border-2 border-black">{data.date}</p>
          {data.location && <p className="text-sm font-bold text-black uppercase tracking-widest mt-4">{data.location}</p>}
        </div>
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const ZenGardenTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-stone-100" overlayClass="bg-stone-100/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {data.featuredImage && (
          <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto mb-12">
             <div className="absolute inset-[-20px] border border-stone-300 rounded-full"></div>
             <div className="absolute inset-[-40px] border border-stone-200 rounded-full"></div>
             <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover rounded-full grayscale-[0.5]" />
          </div>
        )}
        <span className="text-xs tracking-[0.5em] text-stone-400 uppercase mb-6 block font-light">{data.subtitle}</span>
        <h1 className="text-5xl md:text-6xl font-light text-stone-600 mb-8 tracking-widest">{data.title}</h1>
        <p className="text-sm text-stone-500 font-light tracking-[0.3em] mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-stone-400 uppercase tracking-widest mt-8 border-t border-stone-300 pt-8 w-32 mx-auto">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const NeonCyberTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-black" overlayClass="bg-black/80">
    <HeroFadeIn>
      <div className="max-w-4xl mx-auto text-center border border-cyan-900/50 p-8 md:p-12 shadow-[inset_0_0_30px_rgba(34,211,238,0.1)] relative">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400"></div>
        {data.featuredImage && (
          <div className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-10 overflow-hidden relative group">
             <div className="absolute inset-0 bg-cyan-500 mix-blend-overlay opacity-50 group-hover:opacity-0 transition-opacity"></div>
             <img src={data.featuredImage} alt={data.title} className="w-full h-full object-cover filter contrast-125 saturate-150" />
             <div className="absolute inset-0 border border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
          </div>
        )}
        <span className="text-xs font-mono tracking-[0.4em] text-cyan-600 uppercase mb-4 block">&lt; {data.subtitle} /&gt;</span>
        <h1 className="text-5xl md:text-7xl font-mono font-bold text-cyan-400 mb-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">{data.title}</h1>
        <p className="text-lg text-cyan-100 font-mono tracking-widest mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-cyan-500/80 font-mono uppercase tracking-[0.3em] mt-8 bg-cyan-950/50 inline-block px-4 py-2 border border-cyan-900">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

const PurePearlTheme: React.FC<{ data: HeroModule['data'] }> = ({ data }) => (
  <HeroBackground bgUrl={data.backgroundImage} themeClass="bg-slate-50" overlayClass="bg-white/80 backdrop-blur-sm">
    <HeroFadeIn>
      <div className="max-w-3xl mx-auto bg-white p-12 md:p-20 rounded-[3rem] shadow-[0_20px_60px_rgba(200,200,220,0.3)] text-center border border-white">
        {data.featuredImage && (
          <img src={data.featuredImage} alt={data.title} className="w-48 h-64 md:w-64 md:h-80 object-cover rounded-2xl mx-auto mb-10 shadow-[0_10px_30px_rgba(200,200,220,0.4)]" />
        )}
        <span className="text-xs tracking-[0.4em] text-slate-400 uppercase mb-6 block font-light">{data.subtitle}</span>
        <h1 className="text-5xl md:text-7xl font-light text-slate-800 mb-8">{data.title}</h1>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-6"></div>
        <p className="text-lg text-slate-500 font-light tracking-wide mb-4">{data.date}</p>
        {data.location && <p className="text-xs text-slate-400 uppercase tracking-widest mt-8">{data.location}</p>}
      </div>
    </HeroFadeIn>
  </HeroBackground>
);

// ==========================================
// 8. REGISTRO DE TEMAS HERO
// ==========================================
const ThemeRegistry: Record<string, React.FC<{ data: HeroModule['data'] }>> = {
  // Lote 1
  'classic': ClassicTheme, 'modern-dark': ModernDarkTheme, 'minimal-text': MinimalTextTheme,
  'floral-chic': FloralChicTheme, 'neon-party': NeonPartyTheme,
  // Lote 2
  'vintage-wood': VintageWoodTheme, 'ocean-breeze': OceanBreezeTheme, 'gothic-romance': GothicRomanceTheme,
  'royal-gold': RoyalGoldTheme, 'rustic-country': RusticCountryTheme,
  // Lote 3
  'terracotta-desert': TerracottaDesertTheme, 'celestial-night': CelestialNightTheme, 'winter-wonderland': WinterWonderlandTheme,
  'tropical-paradise': TropicalParadiseTheme, 'minimal-monochrome': MinimalMonochromeTheme,
  // Lote 4
  'art-deco': ArtDecoTheme, 'bohemian-macrame': BohemianMacrameTheme, 'pastel-dream': PastelDreamTheme,
  'emerald-elegance': EmeraldEleganceTheme, 'sunset-glow': SunsetGlowTheme,
  // Lote 5
  'industrial-chic': IndustrialChicTheme, 'cherry-blossom': CherryBlossomTheme, 'watercolor-wash': WatercolorWashTheme,
  'velvet-plum': VelvetPlumTheme, 'starlight-glamour': StarlightGlamourTheme,
  // Lote 6
  'glassmorphism': GlassmorphismTheme, 'retro-pop': RetroPopTheme, 'zen-garden': ZenGardenTheme,
  'neon-cyber': NeonCyberTheme, 'pure-pearl': PurePearlTheme,
};

// ==========================================
// 9. COMPONENTE PRINCIPAL RENDERER
// ==========================================
export const HeroRenderer: React.FC<{ module: HeroModule }> = ({ module }) => {
  const { layoutVariant } = module.data;
  
  // Fallback seguro en caso de que el tema no exista
  const SelectedTheme = ThemeRegistry[layoutVariant] || ThemeRegistry['classic'];

  return <SelectedTheme data={module.data} />;
};