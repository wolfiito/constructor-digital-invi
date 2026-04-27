// src/features/renderer/themes/ethereal-noir/ParentsEtherealNoir.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { FadeInUp } from '@/shared/components/animations/FadeInUp';

interface ParentsData {
  title?: string;
  brideParents: string;
  groomParents: string;
  message?: string;
}

export const ParentsEtherealNoir: React.FC<{ data: ParentsData }> = ({ data }) => {
  return (
   <section className="w-full py-32 sm:py-40 relative flex flex-col items-center justify-center px-6 z-20 overflow-hidden bg-neutral-950">
      
      {/* 1. REFLECTOR ANIMADO (Breathe continua) - Se mantiene igual */}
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
        `}
      </style>

      <div className="w-full max-w-5xl flex flex-col items-center justify-center antialiased-elegant relative z-10">
        
        <FadeInUp delayMs={100}>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.6em] text-neutral-500 mb-20 sm:mb-28 block text-center">
            {data.title || 'Con la bendición de nuestros padres'}
          </span>
        </FadeInUp>

        {/* Contenedor de Nombres (Flexbox responsivo) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 w-full">
          
          {/* Padres de la Novia - Con animación de aparición de tamaño */}
          <FadeInUp delayMs={300} className="flex flex-col items-center text-center flex-1">
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] text-neutral-600 mb-6">
              Padres de la Novia
            </span>
            
            {/* NUEVO CONTENEDOR DE ANIMACIÓN DE APARICIÓN: Escala de 0.8 a 1 al entrar en vista */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: "some", margin: "0px 0px -100px 0px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }} // retraso para coincidir con FadeInUp
            >
              {/* Nombres con TINTA METÁLICA ANIMADA (Shimmer continua) - Se mantiene igual */}
              <motion.h3 
                className="text-3xl sm:text-4xl md:text-5xl font-ethereal font-light leading-snug whitespace-pre-line bg-gradient-to-r from-neutral-600 via-neutral-100 to-neutral-600 bg-clip-text text-transparent"
                style={{ backgroundSize: "200% auto" }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                {data.brideParents}
              </motion.h3>
            </motion.div>
          </FadeInUp>

          {/* Divisor con acento metálico difuminado - Se mantiene igual */}
          <FadeInUp delayMs={400} className="flex items-center justify-center">
            <div className="hidden md:block h-32 w-px bg-gradient-to-b from-transparent via-neutral-500/50 to-transparent"></div>
            <div className="block md:hidden h-px w-24 bg-gradient-to-r from-transparent via-neutral-500/50 to-transparent my-6"></div>
          </FadeInUp>

          {/* Padres del Novio - Con animación de aparición de tamaño */}
          <FadeInUp delayMs={500} className="flex flex-col items-center text-center flex-1">
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] text-neutral-600 mb-6">
              Padres del Novio
            </span>
            
            {/* NUEVO CONTENEDOR DE ANIMACIÓN DE APARICIÓN: Escala de 0.8 a 1 al entrar en vista */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: "some", margin: "0px 0px -100px 0px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }} // retraso para coincidir con FadeInUp
            >
              <motion.h3 
                className="text-3xl sm:text-4xl md:text-5xl font-ethereal font-light leading-snug whitespace-pre-line bg-gradient-to-r from-neutral-600 via-neutral-100 to-neutral-600 bg-clip-text text-transparent"
                style={{ backgroundSize: "200% auto" }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                {data.groomParents}
              </motion.h3>
            </motion.div>
          </FadeInUp>

        </div>

        {/* Mensaje emotivo de agradecimiento - Se mantiene igual */}
        {data.message && (
          <FadeInUp delayMs={700}>
            <p className="mt-24 sm:mt-32 max-w-md mx-auto text-center text-xs sm:text-sm text-neutral-400/80 font-light leading-relaxed italic px-4">
              "{data.message}"
            </p>
          </FadeInUp>
        )}

      </div>
    </section>
  );
};