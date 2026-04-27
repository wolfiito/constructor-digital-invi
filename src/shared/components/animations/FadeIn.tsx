// src/shared/components/animations/FadeIn.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const FadeIn = ({ children, className = "", delayMs = 0 }: FadeInProps) => {
  return (
    <motion.div
      // 1. ESTADO INICIAL (Abajo y transparente)
      initial={{ opacity: 0, y: 40 }}
      
      // 2. ESTADO ANIMADO (Posición original y visible)
      whileInView={{ opacity: 1, y: 0 }}
      
      // 3. EL RESET: once: false hace que se repita al scrollear hacia arriba
      // amount: "some" asegura que se dispare en cuanto asome un poco en la pantalla
      viewport={{ once: false, amount: "some", margin: "0px 0px -100px 0px" }}
      
      // 4. LA FLUIDEZ: Una curva de aceleración (ease) "Apple-like" que empieza rápido y frena suave
      transition={{ 
        duration: 0.8, 
        delay: delayMs / 1000, 
        ease: [0.16, 1, 0.3, 1] // Curva de Bézier Premium
      }}
      
      // 5. ACELERACIÓN POR HARDWARE: Obligamos a la GPU a procesar esta capa
      style={{ willChange: "transform, opacity" }}
      
      className={className}
    >
      {children}
    </motion.div>
  );
};