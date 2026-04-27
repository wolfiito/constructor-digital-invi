'use client';
import React, { useEffect, useState } from 'react';

/**
 * ANIMACIÓN REUTILIZABLE: FadeInUp
 * 
 * ¿QUÉ HACE ESTA ANIMACIÓN?
 * Toma cualquier contenido que metas dentro de ella y hace que "resurja" desde abajo hacia arriba.
 * Inicia invisible (opacity-0) y desplazado hacia abajo (translate-y-10). Al montarse el componente
 * en pantalla, espera un pequeño retraso opcional (delayMs) y luego flota suavemente hacia
 * su posición original 100% visible, logrando un efecto muy elegante típico de sitios web premium.
 * 
 * ¿CÓMO SE USA?
 * <FadeInUp delayMs={300}>
 *   <h1>Mi Título</h1>
 * </FadeInUp>
 */
export const FadeInUp: React.FC<{ children: React.ReactNode, delayMs?: number, className?: string }> = ({ children, delayMs = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Cuando el componente carga, iniciamos un temporizador
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delayMs);
    
    // Limpiamos la memoria si el usuario cierra la página antes
    return () => clearTimeout(timer);
  }, [delayMs]);

  return (
    <div className={`transition-all duration-1000 transform flex flex-col items-center ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${className}`}>
      {children}
    </div>
  );
};
