import React from 'react';

/**
 * ANIMACIÓN REUTILIZABLE: SlowZoomBackground
 * 
 * ¿QUÉ HACE ESTA ANIMACIÓN?
 * Crea el efecto cinematográfico de que la imagen de fondo está creciendo o acercándose
 * súper lentamente (25 segundos de duración). Lo hace inyectando nativamente `@keyframes` 
 * para alternar una escala visual en la imagen de 1 a 1.15 veces su tamaño.
 * Al terminar los 25 segundos, se reversa (`infinite alternate`).
 * 
 * ¿CÓMO SE USA?
 * Solo colócalo al inicio del div contenedor (que tenga relative).
 * <SlowZoomBackground imageUrl={data.imageUrl} />
 */
export const SlowZoomBackground: React.FC<{ imageUrl?: string; altText?: string }> = ({ imageUrl, altText = "Fondo de Portada" }) => {
  // Si no subieron foto, no renderizamos nada o un color negro por defecto.
  if (!imageUrl) return <div className="absolute inset-0 bg-neutral-950 z-0" />;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <img
        src={imageUrl}
        alt={altText}
        // Usamos object-top para asegurar que las caras (parte superior del retrato) nunca se corten
        className="w-full h-full object-cover object-top filter grayscale contrast-125 brightness-[0.4] scale-105 animate-[slow-zoom_25s_infinite_alternate]"
      />
      {/* Overlay artístico que oscurece los bordes superior e inferior */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-transparent to-neutral-950/80"></div>

      {/* Declaración CSS Local que hace la magia de Tailwind 'animate-' funcionar nativamente */}
      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};
