// src/features/renderer/themes/ethereal-noir/SponsorsEtherealNoir.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { FadeInUp } from '@/shared/components/animations/FadeInUp';
import { MoveRight } from 'lucide-react';

interface Sponsor {
  role: string;
  names: string;
}

interface SponsorsData {
  title?: string;
  list: Sponsor[];
}

export const SponsorEtherealNoir: React.FC<{ data: SponsorsData }> = ({ data }) => {
  // Datos de prueba por si el dashboard aún está vacío
  const sponsorsList = data.list?.length > 0 ? data.list : [
    { role: 'Velación', names: 'Alejandro & Carmen' },
    { role: 'Anillos', names: 'Roberto & Sofía' },
    { role: 'Arras', names: 'Fernando & Lucía' },
    { role: 'Lazo', names: 'Miguel & Elena' }
  ];

  return (
    <section className="w-full py-32 sm:py-40 relative flex flex-col items-center justify-center z-20 overflow-hidden bg-neutral-950 border-t border-neutral-900/30">
      
      {/* Reflector Animado de Fondo */}
      <motion.div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/30 via-neutral-950/90 to-neutral-950 pointer-events-none"
        animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap');
          .font-ethereal { font-family: 'Cormorant Garamond', serif; }
          .antialiased-elegant { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
          
          /* Ocultar barra de scroll pero mantener funcionalidad (Swipe) */
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <div className="w-full flex flex-col items-center justify-center antialiased-elegant relative z-10">
        
        {/* Título Principal */}
        <FadeInUp delayMs={100}>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.6em] text-neutral-500 mb-12 sm:mb-20 block text-center px-4">
            {data.title || 'Con la bendición de nuestros padrinos'}
          </span>
        </FadeInUp>

        {/* CONTENEDOR DESLIZABLE (El Slider Magnético) */}
        <FadeInUp delayMs={300} className="w-full">
          <div className="w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar pb-10 cursor-grab active:cursor-grabbing">
            
            {sponsorsList.map((sponsor, index) => (
              <div 
                key={index} 
                // Cada "tarjeta" ocupa el 100% de la pantalla y hace "snap" al centro
                className="w-full flex-shrink-0 snap-center flex flex-col items-center justify-center px-8"
              >
                {/* Hilo superior */}
                <div className="h-16 sm:h-20 w-px bg-gradient-to-b from-transparent to-neutral-700 mb-8"></div>
                
                {/* Contenido del Padrino */}
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.5em] text-neutral-600 mb-4">
                  {sponsor.role}
                </span>
                
                {/* Texto Metálico Animado */}
                <motion.h3 
                  className="text-4xl sm:text-5xl md:text-6xl font-ethereal font-light text-center leading-snug bg-gradient-to-r from-neutral-600 via-neutral-100 to-neutral-600 bg-clip-text text-transparent"
                  style={{ backgroundSize: "200% auto" }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  {sponsor.names}
                </motion.h3>

                {/* Hilo inferior */}
                <div className="h-16 sm:h-20 w-px bg-gradient-to-t from-transparent to-neutral-700 mt-8"></div>
              </div>
            ))}
            
          </div>
        </FadeInUp>

        {/* INDICADOR VISUAL: Pista elegante para que el usuario sepa que puede deslizar */}
        {sponsorsList.length > 1 && (
          <FadeInUp delayMs={500}>
            <div className="mt-4 flex items-center gap-4 text-neutral-600 opacity-60">
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em]">Desliza</span>
              <MoveRight size={14} className="animate-pulse" strokeWidth={1} />
            </div>
          </FadeInUp>
        )}

      </div>
    </section>
  );
};