// src/features/renderer/components/TimelineRenderer.tsx
import { TimelineModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

export const TimelineRenderer = ({ module }: { module: TimelineModule }) => {
  const { events, layoutVariant } = module.data;

  // Renderizamos una línea vertical elegante. 
  // Más adelante puedes agregar el switch(layoutVariant) para alternar diseños.
  return (
    <section className="py-16 px-6 bg-stone-50">
      <FadeIn>
        <h2 className="text-3xl font-serif text-center text-stone-800 mb-12">Itinerario</h2>
      </FadeIn>

      <div className="relative border-l-2 border-amber-200 ml-4 md:ml-6">
        {events.map((event, index) => (
          // Usamos el hook de animación para que cada evento aparezca uno por uno al hacer scroll
          <FadeIn key={index} delay={index * 0.2} direction="left">
            <div className="mb-10 ml-8 relative">
              
              {/* El Círculo/Icono sobre la línea */}
              <div className="absolute -left-[41px] bg-amber-100 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center shadow-sm">
                <span className="text-amber-700 text-sm">
                  {/* Un mapeo temporal de iconos por emojis, luego pondrás tus SVG */}
                  {event.icon === 'church' ? '⛪' : event.icon === 'glasses' ? '🥂' : '📍'}
                </span>
              </div>
              
              {/* La Tarjeta de Contenido */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-stone-100">
                <span className="text-amber-600 font-bold tracking-widest text-sm block mb-1">
                  {event.time}
                </span>
                <h3 className="text-xl font-serif text-stone-800">{event.title}</h3>
                {event.description && (
                  <p className="text-stone-500 text-sm mt-2">{event.description}</p>
                )}
              </div>

            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};