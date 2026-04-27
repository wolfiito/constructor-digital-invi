// src/features/renderer/components/SponsorsRenderer.tsx
import { SponsorsModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';
import { SponsorEtherealNoir } from '../themes/ethereal-noir/SponsorEtherealNoir';

const ThemeRegistry: Record<string, React.FC<{ data: SponsorsModule['data'] }>> = {
  'ethereal-noir': SponsorEtherealNoir
};

export const SponsorsRenderer = ({ module }: { module: SponsorsModule }) => {
  const { title, list, layoutVariant } = module.data;

  // Renderizado dinámico vía Registry
  const SelectedTheme = ThemeRegistry[layoutVariant];
  if (SelectedTheme) {
    return <SelectedTheme data={module.data} />;
  }

  // layoutVariant nos permite alternar entre una cuadrícula (grid) de 2 columnas 
  // o una lista elegante de 1 sola columna.
  return (
    <section className="py-20 px-6 bg-white flex flex-col items-center text-center border-t border-stone-100">
      <FadeIn>
        <h2 className="text-3xl font-serif text-stone-800 mb-12 tracking-wide">
          {title}
        </h2>
      </FadeIn>

      <div 
        className={`w-full max-w-md mx-auto ${
          layoutVariant === 'grid' 
            ? 'grid grid-cols-2 gap-x-6 gap-y-10' 
            : 'flex flex-col space-y-10'
        }`}
      >
        {list.map((sponsor, index) => (
          <FadeIn key={index} delayMs={index * 100}>
            <div className="flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest text-amber-600 font-bold mb-2">
                {sponsor.role}
              </span>
              <span className="text-lg font-serif text-stone-700 leading-snug">
                {sponsor.names}
              </span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};