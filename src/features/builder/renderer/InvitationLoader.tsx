// src/features/renderer/InvitationLoader.tsx
'use client';

import { useInvitation } from '@/shared/hooks/useInvitation';
import { InvitationRenderer } from './InvitationRenderer';
import { EnvelopeReveal } from '@/shared/components/animations/EnvelopeReveal';

export const InvitationLoader = ({ ticketId }: { ticketId: string }) => {
  const { data, loading, error } = useInvitation(ticketId);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-100">
        {/* Un spinner de carga minimalista */}
        <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-stone-500 font-serif tracking-widest uppercase text-sm">Preparando invitación...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-100 p-6 text-center">
        <h1 className="text-2xl text-red-800 font-serif mb-2">Oops!</h1>
        <p className="text-stone-600">{error}</p>
      </div>
    );
  }

  // Si todo sale bien, inyectamos los datos reales de Firebase en tu arquitectura
  return (
    <EnvelopeReveal coupleNames={data.coupleNames} guestName={data.guestName}>
      <InvitationRenderer config={data} />
    </EnvelopeReveal>
  );
};