// src/features/renderer/InvitationRenderer.tsx
import { InvitationConfig, InvitationModule } from '@/shared/types/invitation';
import { HeroRenderer } from './components/HeroRenderer';
import { CountdownRenderer } from './components/CountdownRenderer';
import { TimelineRenderer } from './components/TimelineRenderer';
import { LocationRenderer } from './components/LocationRenderer';
import { DresscodeRenderer } from './components/DresscodeRenderer';
import { RsvpRenderer } from './components/RsvpRenderer';
import { GiftsRenderer } from './components/GiftsRenderer';
import { SponsorsRenderer } from './components/SponsorsRenderer';
import { ParentsRenderer } from './components/ParentsRenderer';

// Diccionario de renderizadores (Composition Pattern)
const ModuleComponents: Record<InvitationModule['type'], React.FC<{ module: any }>> = {
  HERO: HeroRenderer,
  COUNTDOWN: CountdownRenderer,
  TIMELINE: TimelineRenderer,
  LOCATION: LocationRenderer,
  DRESSCODE: DresscodeRenderer,
  RSVP: RsvpRenderer,
  GIFTS: GiftsRenderer,
  SPONSORS: SponsorsRenderer,
  PARENTS: ParentsRenderer,
};

export const InvitationRenderer = ({ config }: { config: InvitationConfig }) => {
  const sortedModules = [...config.modules]
    .filter((m) => m.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <main 
      className="w-full min-h-screen bg-white relative"
      style={{
        '--color-primary': config.theme.primaryColor,
        '--color-secondary': config.theme.secondaryColor,
      } as React.CSSProperties}
    >
      {sortedModules.map((module) => {
        const Component = ModuleComponents[module.type];
        
        if (!Component) {
          console.warn(`No se encontró un renderizador para el módulo: ${module.type}`);
          return null;
        }

        return <Component key={module.id} module={module} />;
      })}
    </main>
  );
};