// src/features/renderer/components/DresscodeRenderer.tsx
import { DresscodeModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

export const DresscodeRenderer = ({ module }: { module: DresscodeModule }) => {
  const { style, description, forbiddenColors, layoutVariant } = module.data;

  // Por defecto, renderizamos un diseño elegante con iconos.
  return (
    <section className="py-20 px-6 bg-stone-100 flex flex-col items-center text-center">
      <FadeIn>
        <h2 className="text-3xl font-serif text-stone-800 mb-6 tracking-wide">Dress Code</h2>
      </FadeIn>

      <FadeIn delay={0.2} direction="up">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 w-full max-w-sm mx-auto">
          
          {/* Icono Elegante */}
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
            👔
          </div>

          {/* Estilo Principal (Ej: Formal, Etiqueta, Guayabera) */}
          <h3 className="text-2xl font-serif text-amber-700 mb-2">{style}</h3>
          
          <p className="text-stone-600 text-sm mb-6 leading-relaxed px-4">
            {description}
          </p>

          {/* Sección de Colores Prohibidos / Reservados (Renderizado Condicional) */}
          {/* Si en la base de datos agregamos ["Blanco", "Beige"], aparecerán aquí */}
          {forbiddenColors && forbiddenColors.length > 0 && (
            <div className="mt-6 pt-6 border-t border-stone-100">
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-3 font-semibold">
                Por favor evita los colores:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {forbiddenColors.map((color, index) => (
                  <span
                    key={index}
                    className="inline-block bg-red-50 text-red-800 text-xs px-3 py-1 rounded-full border border-red-100 font-medium"
                  >
                    🚫 {color}
                  </span>
                ))}
              </div>
            </div>
          )}
          
        </div>
      </FadeIn>
    </section>
  );
};