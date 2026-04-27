// src/features/renderer/themes/ethereal-noir/CountDownEtherealNoir.tsx
import React from 'react';
import { Heart } from 'lucide-react';
import { CountdownThemeProps } from '../../components/CountdownRenderer';

export const CountDownEtherealNoir: React.FC<CountdownThemeProps> = ({ time, data }) => {
  const units = [
    { label: 'Días', value: time.days },
    { label: 'Horas', value: time.hours },
    { label: 'Minutos', value: time.minutes },
    { label: 'Segundos', value: time.seconds }
  ];

  return (
    
    <div className="w-full flex flex-col items-center justify-center relative z-20">
  
      <section className="w-full py-24 sm:py-32 bg-neutral-950 rounded-t-[2rem] sm:rounded-t-[3rem] border-t border-neutral-800 shadow-[0_-15px_40px_-15px_rgba(0,0,0,0.5)]">
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap');
            .font-ethereal { font-family: 'Cormorant Garamond', serif; }
            .antialiased-elegant { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
          `}
        </style>

        <div className="w-full px-0 sm:px-4 flex flex-col items-center justify-center antialiased-elegant">
          
          <div className="flex items-center gap-4 md:gap-6 mb-12 sm:mb-16 opacity-20">
            <div className="h-px w-18 sm:w-22 md:w-30 bg-neutral-100"></div>
            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart text-neutral-100" aria-hidden="true">
              <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path>
            </svg>
            <div className="h-px w-18 sm:w-22 md:w-30 bg-neutral-100"></div>
          </div>

          <div className="flex w-full justify-between items-start sm:gap-6 md:gap-14 lg:gap-20">
            {units.map((unit, idx) => (
              <div key={unit.label} className="flex flex-col items-center group flex-1">
                <div className="relative flex items-center justify-center w-full">
                  
                  <span className="text-4xl sm:text-5xl md:text-8xl lg:text-9xl font-ethereal font-light text-neutral-100 tabular-nums tracking-tighter transition-all duration-700 group-hover:text-white group-hover:scale-105">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  
                  {idx < 3 && (
                    <span className="absolute -right-1 sm:-right-4 md:-right-8 lg:-right-12 top-1/2 -translate-y-1/2 text-neutral-800 font-ethereal text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extralight pointer-events-none opacity-40">
                      /
                    </span>
                  )}
                </div>
                
                <span className="text-[8px] sm:text-[9px] md:text-xs uppercase tracking-[0.2em] sm:tracking-[0.5em] text-neutral-500 mt-6 sm:mt-8 font-light transition-colors duration-500 group-hover:text-neutral-300 text-center w-full break-words">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
          
          <p className="mt-16 sm:mt-24 text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.4em] sm:tracking-[0.6em] text-neutral-600 italic font-light opacity-50 text-center px-4">
            Faltan para el gran día
          </p>
        </div>
      </section>

      {/* 3. BLOQUE DE IMAGEN: 
        Aparece justo debajo, de forma limpia y separada. 
        Le damos una altura fija (h-[60vh]) para que mantenga proporciones tipo editorial.
      */}
      {data?.imageUrl && (
        <figure className="w-full h-[50vh] sm:h-[70vh] relative overflow-hidden bg-neutral-900">
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-[10000ms] hover:scale-105"
            style={{ backgroundImage: `url(${data.imageUrl})` }}
          />
        </figure>
      )}

    </div>
  );
};