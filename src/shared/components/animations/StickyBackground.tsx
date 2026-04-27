// src/shared/components/animations/StickyBackground.tsx
'use client';
import React from 'react';

/**
 * ANIMACIÓN REUTILIZABLE: StickyBackground (Efecto Cortina)
 * * ¿QUÉ HACE ESTA ANIMACIÓN?
 * Mantiene el componente envuelto "congelado" en el fondo de la pantalla (pegado arriba).
 * Al hacer scroll hacia abajo, este componente no sube; se queda anclado, permitiendo
 * que los componentes que le siguen en el código pasen por encima como si fueran un telón.
 * * REQUISITO IMPORTANTE:
 * El contenedor padre principal de la página NO debe tener `overflow-x-hidden` ni `overflow-hidden`.
 * * ¿CÓMO SE USA?
 * <StickyBackground>
 * <MiComponenteHero />
 * </StickyBackground>
 */
export const StickyBackground: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => {
  return (
    // 'sticky top-0' lo ancla, '-z-10' lo manda al fondo para que el resto le pase por encima
    <div className={`sticky top-0 w-full h-[100dvh] z-0 ${className}`}>
      {children}
    </div>
  );
};