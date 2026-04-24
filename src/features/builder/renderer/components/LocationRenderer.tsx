// src/features/renderer/components/LocationRenderer.tsx
import { LocationModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

export const LocationRenderer = ({ module }: { module: LocationModule }) => {
  const { venueName, address, googleMapsUrl, layoutVariant } = module.data;

  // Renderizamos una tarjeta clásica y elegante.
  // Más adelante, si layoutVariant es "full-image", podrías cambiar este diseño para que tenga una foto de fondo.
  return (
    <section className="py-20 px-6 bg-white flex flex-col items-center text-center">
      <FadeIn>
        <h2 className="text-3xl font-serif text-stone-800 mb-8 tracking-wide">Ubicación</h2>
      </FadeIn>

      <FadeIn delay={0.2} direction="up">
        <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 shadow-sm w-full max-w-sm mx-auto relative overflow-hidden">
          
          {/* Adorno superior (Le da un toque premium estilo sobre) */}
          <div className="absolute top-0 left-0 w-full h-2 bg-amber-600/30"></div>

          {/* Icono Flotante */}
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-stone-100 text-2xl">
            📍
          </div>

          {/* Datos inyectados desde tu Gestor de Eventos */}
          <h3 className="text-2xl font-serif text-stone-800 mb-3">{venueName}</h3>
          
          <p className="text-stone-500 text-sm mb-8 leading-relaxed px-2">
            {address}
          </p>

          {/* Botón interactivo de Google Maps */}
          {googleMapsUrl ? (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-600 text-white font-medium text-sm px-8 py-3 rounded-full shadow-md hover:bg-amber-700 hover:shadow-lg transition-all"
            >
              Abrir en Google Maps
            </a>
          ) : (
            <p className="text-xs text-stone-400 italic">El anfitrión no agregó enlace al mapa</p>
          )}
        </div>
      </FadeIn>
    </section>
  );
};