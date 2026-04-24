// src/features/renderer/components/CountdownRenderer.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { CountdownModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

// ==========================================
// 1. TIPOS Y ESTRUCTURAS
// ==========================================
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}

// ==========================================
// 2. MOTOR DEL TIEMPO (Custom Hook)
// ==========================================
const useCountdown = (targetDate: string): TimeLeft => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      if (!targetDate) return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };

      const difference = new Date(targetDate).getTime() - new Date().getTime();

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isOver: false,
      };
    };

    setTimeLeft(calculateTime());
    const timer = setInterval(() => setTimeLeft(calculateTime()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};

// ==========================================
// 3. LOTE 1: DISEÑOS DE CUENTA REGRESIVA
// ==========================================
const ClassicTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEG', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-stone-50 border border-stone-200 rounded-md p-4 w-20 shadow-sm">
        <span className="text-2xl font-semibold text-stone-800">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-stone-500 tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const ModernDarkTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-6 flex-wrap justify-center bg-slate-900 p-8 rounded-2xl w-full max-w-lg mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Minutos', value: time.minutes }, { label: 'Segundos', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-slate-800 rounded-lg p-4 w-20 sm:w-24 shadow-xl border-b-4 border-amber-500">
        <span className="text-3xl font-bold text-white">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-slate-400 mt-2 uppercase tracking-wider">{item.label}</span>
      </div>
    ))}
  </div>
);

const MinimalTextTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="text-center px-4">
    <p className="text-xl sm:text-2xl font-serif text-stone-700 leading-relaxed italic">
      "Faltan <span className="font-bold">{time.days}</span> días, <span className="font-bold">{time.hours}</span> horas, <span className="font-bold">{time.minutes}</span> minutos y <span className="font-bold">{time.seconds}</span> segundos para nuestro momento."
    </p>
  </div>
);

const FloralChicTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex justify-center gap-3 sm:gap-5 flex-wrap">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-green-50 border-2 border-rose-100 rounded-full w-20 h-20 sm:w-24 sm:h-24 shadow-sm">
        <span className="text-2xl font-serif text-rose-900">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] sm:text-xs text-rose-700/70 uppercase tracking-widest">{item.label}</span>
      </div>
    ))}
  </div>
);

const NeonPartyTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="bg-black p-8 rounded-xl border border-pink-500/30 flex justify-center w-full max-w-xl mx-auto drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]">
    <div className="flex gap-4 sm:gap-8 flex-wrap justify-center">
      {[
        { label: 'DAYS', value: time.days }, { label: 'HOURS', value: time.hours },
        { label: 'MINS', value: time.minutes }, { label: 'SECS', value: time.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className="text-4xl font-mono font-bold text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]">
            {item.value.toString().padStart(2, '0')}
          </span>
          <span className="text-xs font-mono text-cyan-400 mt-2 tracking-[0.2em]">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

// ==========================================
// 4. LOTE 2: ROMÁNTICOS Y RÚSTICOS
// ==========================================
const VintageWoodTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-[#fdfaf5] border-2 border-dashed border-[#8b5a2b] p-4 w-20 sm:w-24 shadow-sm">
        <span className="text-3xl font-serif text-[#5c3a21]">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-[#8b5a2b] tracking-widest mt-1 uppercase">{item.label}</span>
      </div>
    ))}
  </div>
);

const OceanBreezeTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center p-6 bg-cyan-50/50 rounded-full border border-cyan-100 max-w-fit mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-white rounded-full w-20 h-20 sm:w-24 sm:h-24 shadow-[0_4px_20px_-4px_rgba(6,182,212,0.3)] border border-cyan-50">
        <span className="text-2xl font-light text-cyan-700">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-cyan-500 uppercase tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const GothicRomanceTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-6 flex-wrap justify-center bg-zinc-950 p-8 rounded-md border border-rose-950 shadow-2xl w-full max-w-lg mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Minutos', value: time.minutes }, { label: 'Segundos', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-3 w-16 sm:w-20">
        <span className="text-3xl font-serif text-rose-800 drop-shadow-[0_2px_8px_rgba(225,29,72,0.3)]">{item.value.toString().padStart(2, '0')}</span>
        <div className="h-px w-full bg-rose-900/50 my-3"></div>
        <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{item.label}</span>
      </div>
    ))}
  </div>
);

const RoyalGoldTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HORAS', value: time.hours },
      { label: 'MINUTOS', value: time.minutes }, { label: 'SEGUNDOS', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-gradient-to-b from-yellow-50 to-white border border-yellow-400 p-4 w-20 sm:w-24 shadow-lg rounded-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300"></div>
        <span className="text-3xl font-serif text-yellow-700">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[9px] text-yellow-600/80 uppercase tracking-widest mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

const RusticCountryTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center items-center py-4">
    {[
      { label: 'Días', value: time.days, rotation: '-rotate-3' },
      { label: 'Hrs', value: time.hours, rotation: 'rotate-2' },
      { label: 'Min', value: time.minutes, rotation: '-rotate-1' },
      { label: 'Seg', value: time.seconds, rotation: 'rotate-3' },
    ].map((item, i) => (
      <div key={i} className={`flex flex-col items-center bg-amber-50 border border-amber-900/20 p-4 w-20 sm:w-24 shadow-md ${item.rotation} transition-transform hover:rotate-0`}>
        <span className="text-3xl font-mono text-amber-900">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-amber-800/70 font-serif italic mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 5. LOTE 3: NATURALEZA Y MINIMALISMO
// ==========================================
const TerracottaDesertTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEG', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-[#f4ece3] border-t-4 border-[#c8795a] rounded-t-full p-4 pt-6 w-20 sm:w-24 shadow-sm">
        <span className="text-3xl font-serif text-[#8a4b31]">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-[#c8795a] tracking-widest mt-2 font-medium">{item.label}</span>
      </div>
    ))}
  </div>
);

const CelestialNightTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center p-8 bg-indigo-950/80 rounded-3xl border border-indigo-800 shadow-[0_0_30px_rgba(49,46,129,0.5)] max-w-xl mx-auto backdrop-blur-sm">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-2 w-16 sm:w-20">
        <span className="text-3xl font-light text-indigo-100 drop-shadow-[0_0_8px_rgba(224,231,255,0.6)]">{item.value.toString().padStart(2, '0')}</span>
        <div className="flex items-center justify-center my-2 opacity-50">
           <div className="w-1.5 h-1.5 bg-yellow-200 rotate-45"></div>
        </div>
        <span className="text-[9px] text-indigo-300 uppercase tracking-widest">{item.label}</span>
      </div>
    ))}
  </div>
);

const WinterWonderlandTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-5 flex-wrap justify-center relative">
    <div className="absolute inset-0 bg-blue-50/20 blur-xl rounded-full z-0"></div>
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="relative z-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-md border border-white/80 rounded-xl w-20 h-24 sm:w-24 sm:h-28 shadow-[0_8px_32px_rgba(186,230,253,0.4)]">
        <span className="text-3xl font-light text-sky-800">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-sky-600/80 uppercase tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const TropicalParadiseTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEG', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-emerald-50 border border-emerald-200 p-4 w-20 sm:w-24 shadow-sm rounded-tr-[1.5rem] rounded-bl-[1.5rem] hover:rounded-tl-[1.5rem] hover:rounded-br-[1.5rem] transition-all duration-500">
        <span className="text-3xl font-serif text-emerald-800">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-emerald-600 tracking-widest mt-1 font-bold">{item.label}</span>
      </div>
    ))}
  </div>
);

const MinimalMonochromeTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center">
    {[
      { label: 'DAYS', value: time.days }, { label: 'HOURS', value: time.hours },
      { label: 'MINS', value: time.minutes }, { label: 'SECS', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-white border-2 border-black p-4 w-20 sm:w-24 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <span className="text-3xl font-black text-black tracking-tighter">{item.value.toString().padStart(2, '0')}</span>
        <div className="w-full h-0.5 bg-black my-2"></div>
        <span className="text-[10px] text-black font-bold tracking-widest uppercase">{item.label}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 6. LOTE 4: ESTILOS DE ÉPOCA
// ==========================================
const ArtDecoTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center p-6 bg-zinc-950 border-[6px] border-double border-yellow-600/80 max-w-fit mx-auto">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HORAS', value: time.hours },
      { label: 'MINS', value: time.minutes }, { label: 'SEGS', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-2 w-16 sm:w-20">
        <span className="text-3xl font-serif text-yellow-500">{item.value.toString().padStart(2, '0')}</span>
        <div className="h-0.5 w-8 bg-yellow-600/50 my-2"></div>
        <span className="text-[9px] text-yellow-600 uppercase tracking-[0.2em]">{item.label}</span>
      </div>
    ))}
  </div>
);

const BohemianMacrameTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-[#FAF7F2] border-t-2 border-b-2 border-orange-900/20 py-5 w-20 sm:w-24 shadow-sm relative">
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4 border border-orange-900/10 rounded-full"></div>
        <span className="text-3xl font-serif text-[#785942] mt-2">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-[#A88B77] italic mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const PastelDreamTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-gradient-to-br from-fuchsia-100 to-cyan-100 rounded-3xl p-4 w-20 sm:w-24 shadow-sm border border-white">
        <span className="text-3xl font-light text-purple-900">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-purple-700 uppercase tracking-widest mt-1 font-medium">{item.label}</span>
      </div>
    ))}
  </div>
);

const EmeraldEleganceTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center p-6 bg-emerald-950 rounded-sm border border-yellow-500/40 shadow-2xl max-w-xl mx-auto">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HORAS', value: time.hours },
      { label: 'MINUTOS', value: time.minutes }, { label: 'SEGUNDOS', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center w-20 sm:w-24 border-r border-yellow-500/20 last:border-r-0">
        <span className="text-3xl font-serif text-emerald-50">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[9px] text-yellow-600 uppercase tracking-widest mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

const SunsetGlowTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-5 flex-wrap justify-center p-6 bg-gradient-to-tr from-orange-500 via-rose-500 to-purple-600 rounded-2xl shadow-lg max-w-xl mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl w-20 h-24 sm:w-24 sm:h-24 border border-white/30">
        <span className="text-3xl font-bold text-white drop-shadow-md">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-white/90 uppercase tracking-wider mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 7. LOTE 5: TEXTURAS Y ARTE
// ==========================================
const IndustrialChicTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center">
    {[
      { label: 'DAYS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEC', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-zinc-800 border border-zinc-600 p-4 w-20 sm:w-24 shadow-[inset_0_4px_10px_rgba(0,0,0,0.5)]">
        <span className="text-3xl font-mono text-zinc-300">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-zinc-500 font-mono tracking-widest mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

const CherryBlossomTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-pink-50/80 border border-pink-200 rounded-full p-4 w-20 h-20 sm:w-24 sm:h-24 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 bg-pink-100 rounded-bl-full opacity-50"></div>
        <span className="text-2xl font-serif text-rose-800">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-rose-400 tracking-widest uppercase">{item.label}</span>
      </div>
    ))}
  </div>
);

const WatercolorWashTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-gradient-to-br from-cyan-100/60 via-purple-100/50 to-pink-100/60 backdrop-blur-md rounded-tl-3xl rounded-br-3xl p-4 w-20 sm:w-24 shadow-sm">
        <span className="text-3xl font-light text-slate-700">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-slate-500 font-serif italic mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const VelvetPlumTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center p-8 bg-[#4A0E4E] border border-[#6B2A6B] rounded-sm max-w-xl mx-auto shadow-xl">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center w-16 sm:w-20 border-b-2 border-[#D4AF37] pb-3">
        <span className="text-3xl font-serif text-[#FFFDD0]">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

const StarlightGlamourTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center bg-slate-950 p-6 rounded-lg border border-zinc-800 relative overflow-hidden">
    <div className="absolute top-2 left-4 w-1 h-1 bg-white rounded-full opacity-70 shadow-[0_0_8px_white]"></div>
    <div className="absolute bottom-3 right-6 w-1.5 h-1.5 bg-yellow-100 rounded-full opacity-50 blur-[1px]"></div>
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HORAS', value: time.hours },
      { label: 'MINUTOS', value: time.minutes }, { label: 'SEGUNDOS', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-3 w-20 sm:w-24 z-10">
        <span className="text-4xl font-light text-zinc-200">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[9px] text-zinc-500 uppercase tracking-[0.2em] mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 8. LOTE 6: TENDENCIAS MODERNAS
// ==========================================
const GlassmorphismTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-5 flex-wrap justify-center p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] max-w-xl mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-2 w-16 sm:w-20">
        <span className="text-3xl font-light text-white drop-shadow-sm">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-white/70 uppercase tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const RetroPopTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEG', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-yellow-300 border-4 border-black p-4 w-20 sm:w-24 shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-all">
        <span className="text-3xl font-black text-black">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs font-bold text-black uppercase tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const ZenGardenTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center p-4">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-stone-100 rounded-full border-[0.5px] border-stone-300 w-20 h-20 sm:w-24 sm:h-24 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
        <span className="text-2xl font-light text-stone-600">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] text-stone-400 uppercase tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);

const NeonCyberTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center bg-black p-6 rounded-md border border-cyan-900 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
    {[
      { label: 'SYS_DAYS', value: time.days }, { label: 'SYS_HRS', value: time.hours },
      { label: 'SYS_MIN', value: time.minutes }, { label: 'SYS_SEC', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center border border-cyan-400 p-3 w-20 sm:w-24 shadow-[0_0_10px_rgba(34,211,238,0.5),inset_0_0_10px_rgba(34,211,238,0.2)]">
        <span className="text-3xl font-mono text-cyan-400">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[9px] font-mono text-cyan-600 mt-2">{item.label}</span>
      </div>
    ))}
  </div>
);

const PurePearlTheme: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 sm:gap-6 flex-wrap justify-center bg-slate-50 p-6 rounded-[2rem] border border-white shadow-[0_10px_40px_rgba(200,200,220,0.5)]">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center p-3 w-16 sm:w-20">
        <span className="text-3xl font-light text-slate-800">{item.value.toString().padStart(2, '0')}</span>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-2"></div>
        <span className="text-[10px] text-slate-400 uppercase tracking-widest">{item.label}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 9. REGISTRO DE TEMAS (Arquitectura Escalable)
// ==========================================
const ThemeRegistry: Record<string, React.FC<{ time: TimeLeft }>> = {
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
// 10. COMPONENTE PRINCIPAL RENDERER
// ==========================================
export const CountdownRenderer = ({ module }: { module: CountdownModule }) => {
  const { targetDate, message, layoutVariant } = module.data;
  const timeLeft = useCountdown(targetDate);

  // Prevención de Hydration Mismatch en Next.js
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // Fallback seguro al diseño 'classic' si el layoutVariant no existe
  const SelectedTheme = ThemeRegistry[layoutVariant] || ThemeRegistry['classic'];
  
  // Lista de temas oscuros (para ajustar textos externos al módulo de la cuenta regresiva)
  const darkThemes = [
    'modern-dark', 'neon-party', 'gothic-romance', 'celestial-night', 
    'art-deco', 'emerald-elegance', 'sunset-glow', 'industrial-chic', 
    'velvet-plum', 'starlight-glamour', 'glassmorphism', 'neon-cyber'
  ];
  
  const isDarkTheme = darkThemes.includes(layoutVariant);

  return (
    <section className={`py-20 px-4 w-full flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 ${isDarkTheme ? 'bg-zinc-900' : 'bg-transparent'}`}>
      <FadeIn>
        <div className="w-full flex flex-col items-center justify-center">
          
          {/* Renderizado de mensaje opcional superior */}
          {message && !timeLeft.isOver && (
            <h3 className={`text-center mb-8 uppercase tracking-[0.2em] text-xs font-bold ${isDarkTheme ? 'text-white/60' : 'text-stone-400'}`}>
              {message}
            </h3>
          )}

          {/* Lógica de estado finalizado vs en progreso */}
          {timeLeft.isOver ? (
            <div className="text-center p-8 bg-amber-50 rounded-2xl border border-amber-200 shadow-sm max-w-sm mx-auto">
              <h2 className="text-3xl font-serif font-bold text-amber-700 mb-2">¡El gran día ha llegado!</h2>
              <p className="text-amber-600/70 text-sm">Disfrutemos juntos este momento.</p>
            </div>
          ) : (
            <SelectedTheme time={timeLeft} />
          )}
        </div>
      </FadeIn>
    </section>
  );
};