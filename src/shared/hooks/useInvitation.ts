// src/shared/hooks/useInvitation.ts
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/shared/config/firebase';
import { InvitationConfig } from '@/shared/types/invitation';

export type LoadedInvitation = InvitationConfig & {
  guestName?: string;
  passes?: number;
  guestId?: string; // Guardamos el ID del documento original del gestor
};

export const useInvitation = (ticketId: string | undefined) => {
  const [data, setData] = useState<LoadedInvitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInvitation = async () => {
      if (!ticketId) {
        setError('No se proporcionó un enlace válido.');
        setLoading(false);
        return;
      }

      try {
        // 1. Buscamos el INVITADO directamente en la colección de tu Gestor ('guests')
        // En tu gestor, el ticketId de la URL es en realidad el ID del documento del invitado
        const guestRef = doc(db, 'guests', ticketId);
        const guestSnap = await getDoc(guestRef);

        if (!guestSnap.exists()) {
          setError('Esta invitación no existe o fue cancelada.');
          setLoading(false);
          return;
        }

        const guestData = guestSnap.data();

        // Extraemos los datos basados en tu estructura real
        const familyName = guestData.familyName || "Familia";
        const passes = guestData.members ? guestData.members.length : 0;
        const eventId = guestData.eventId;

        if (!eventId) {
          setError('El invitado no está asignado a ningún evento.');
          setLoading(false);
          return;
        }

        // 2. Buscamos los DATOS DEL EVENTO en tu Gestor ('events')
        const eventRef = doc(db, 'events', eventId);
        const eventSnap = await getDoc(eventRef);
        
        if (!eventSnap.exists()) {
          setError('El evento de esta invitación ya no está disponible.');
          setLoading(false);
          return;
        }
        
        const eventData = eventSnap.data();

        // 3. Buscamos el DISEÑO (Plantilla)
        // Como el evento ahora es quien debe saber qué diseño usar, buscamos un templateId
        // Si no lo tiene, usaremos un template "por defecto" para que no se rompa la app.
        // *Nota: Más adelante deberás agregar un campo 'templateId' en la creación de eventos de tu gestor.
        const templateId = eventData.templateId || 'default-template'; 
        
        const templateRef = doc(db, 'templates', templateId);
        const templateSnap = await getDoc(templateRef);

        let templateData: InvitationConfig;

        if (templateSnap.exists()) {
          templateData = templateSnap.data() as InvitationConfig;
        } else {
          // Si no encontramos la plantilla, cargamos una estructura mínima de emergencia
          console.warn(`No se encontró la plantilla: ${templateId}`);
          templateData = {
             ticketId: 'fallback',
             coupleNames: eventData.name || 'Nuestra Boda',
             theme: { primaryColor: '#000000', secondaryColor: '#FFFFFF', fontFamilyTitle: 'sans', fontFamilyBody: 'sans' },
             modules: []
          };
        }

        // 4. LA FUSIÓN: Inyectamos los datos del Gestor en el Diseño
        let mergedModules = templateData.modules;

        if (eventData) {
          mergedModules = templateData.modules.map((mod) => {
            if (mod.type === 'HERO') {
               // Inyectamos el nombre de los novios desde tu gestor
               return { 
                ...mod, 
                data: { 
                  ...mod.data, 
                  title: eventData.name || mod.data.title, 
                  date: eventData.date || mod.data.date 
                } 
              } as any;
            }
            
            if (mod.type === 'COUNTDOWN' && eventData.date) {
              return { 
                ...mod, 
                data: { 
                  ...mod.data, 
                  targetDate: eventData.date 
                } 
              } as any;
            }
            
            if (mod.type === 'PARENTS' && eventData.parents){

            }

            if (mod.type === 'TIMELINE' && eventData.timeline && eventData.timeline.length > 0) {
              return { ...mod, data: { ...mod.data, events: eventData.timeline } } as any;
            }
            if (mod.type === 'LOCATION') {
              return {
                ...mod,
                data: {
                  ...mod.data,
                  venueName: eventData.locationName || mod.data.venueName,
                  address: eventData.address || mod.data.address,
                  googleMapsUrl: eventData.googleMapsUrl || mod.data.googleMapsUrl,
                }
              } as any;
            }
            if (mod.type === 'GIFTS' && eventData.gifts) {
              return {
                ...mod,
                data: {
                  ...mod.data,
                  bankAccount: eventData.gifts.bankAccount || mod.data.bankAccount,
                  registries: eventData.gifts.registries || mod.data.registries,
                  cashInstructions: eventData.gifts.cashInstructions || mod.data.cashInstructions,
                }
              } as any;
            }
            return mod;
          });
        }

        // 5. Entregamos la Invitación Lista para renderizar
        setData({
          ...templateData,
          modules: mergedModules,
          ticketId, 
          guestId: guestSnap.id, 
          guestName: familyName, 
          passes: passes
        });

      } catch (err) {
        console.error("Error consultando Firebase:", err);
        setError('Hubo un error de conexión al cargar la invitación.');
      } finally {
        setLoading(false);
      }
    };

    fetchInvitation();
  }, [ticketId]);

  return { data, loading, error };
};