// src/app/page.tsx
import { InvitationLoader } from '@/features/builder/renderer/InvitationLoader';

// Next.js pasa los SearchParams (como ?ticket=...) automáticamente a la página principal.
// En Next.js 15, searchParams es una Promesa, por lo que la función debe ser asíncrona.
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const ticket = typeof params.ticket === 'string' ? params.ticket : '';

  return (
    <div className="bg-gray-900 min-h-screen flex justify-center">
      {/* Si no hay ticket, el Loader mostrará el mensaje de error automáticamente */}
      <InvitationLoader ticketId={ticket} />
    </div>
  );
}