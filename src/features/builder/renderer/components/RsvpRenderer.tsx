// src/features/renderer/components/RsvpRenderer.tsx
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/shared/config/firebase';
import { RsvpConfigModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

export const RsvpRenderer = ({ module }: { module: RsvpConfigModule }) => {
  const { title, successMessage, deadline } = module.data;
  
  const searchParams = useSearchParams();
  const ticketId = searchParams.get('ticket'); 

  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  
  // NUEVO: Estado para el mensaje especial
  const [specialMessage, setSpecialMessage] = useState('');

  useEffect(() => {
    if (!ticketId) return;

    const fetchGuestData = async () => {
      try {
        const guestRef = doc(db, 'guests', ticketId);
        const snap = await getDoc(guestRef);
        
        if (snap.exists()) {
          const data = snap.data();
          setMembers(data.members || []);
          if (data.status === 'confirmed') {
            setIsConfirmed(true);
          }
        }
      } catch (error) {
        console.error("Error al cargar RSVP:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGuestData();
  }, [ticketId]);

  const toggleMember = (index: number) => {
    const newMembers = [...members];
    newMembers[index].isConfirmed = !newMembers[index].isConfirmed;
    setMembers(newMembers);
  };

  const handleSubmit = async () => {
    if (!ticketId) return;
    setSubmitting(true);
    
    try {
      const guestRef = doc(db, 'guests', ticketId);
      // NUEVO: Ahora enviamos también el mensaje especial
      await updateDoc(guestRef, {
        members: members,
        status: 'confirmed',
        message: specialMessage // Guardamos el mensaje en Firebase
      });
      setIsConfirmed(true);
    } catch (error) {
      console.error("Error confirmando:", error);
      alert("Hubo un error al enviar tu confirmación. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;

  return (
    <section className="py-24 px-6 bg-stone-900 text-stone-100 flex flex-col items-center text-center">
      <FadeIn>
        {isConfirmed ? (
          <div className="bg-stone-800 p-10 rounded-3xl border border-stone-700 shadow-xl max-w-sm w-full mx-auto">
            <div className="text-5xl mb-6">🥂</div>
            <h2 className="text-2xl font-serif text-amber-500 mb-4">{successMessage}</h2>
            <p className="text-stone-400 text-sm">
              Hemos registrado tu respuesta exitosamente. ¡Nos vemos en la boda!
            </p>
          </div>
        ) : (
          <div className="w-full max-w-sm mx-auto">
            <h2 className="text-3xl font-serif text-amber-500 mb-4">{title}</h2>
            <p className="text-stone-400 text-sm mb-8">
              Por favor, selecciona quiénes nos acompañarán este gran día.
            </p>

            <div className="bg-stone-800 rounded-2xl border border-stone-700 p-6 mb-6 text-left space-y-4 shadow-inner">
              {members.map((member, index) => (
                <label 
                  key={index} 
                  className="flex items-center justify-between p-3 rounded-lg bg-stone-900/50 border border-stone-700 cursor-pointer hover:border-amber-600/50 transition-colors"
                >
                  <span className="text-stone-200 font-medium">{member.name}</span>
                  <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input 
                      type="checkbox" 
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-stone-700 appearance-none cursor-pointer checked:right-0 checked:border-amber-500 transition-all duration-300"
                      style={{ right: member.isConfirmed ? '0' : '1.5rem' }}
                      checked={member.isConfirmed}
                      onChange={() => toggleMember(index)}
                    />
                    <label className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${member.isConfirmed ? 'bg-amber-500' : 'bg-stone-700'}`}></label>
                  </div>
                </label>
              ))}
            </div>

            {/* NUEVO: Campo de texto para el mensaje especial */}
            <div className="mb-8 text-left">
              <label className="block text-sm font-medium text-stone-400 mb-2">
                Mensaje para los novios o restricciones alimenticias (Opcional)
              </label>
              <textarea
                value={specialMessage}
                onChange={(e) => setSpecialMessage(e.target.value)}
                placeholder="¡Felicidades! / Soy alérgico a..."
                rows={3}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-200 outline-none focus:border-amber-500 transition-colors resize-none shadow-inner"
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full bg-amber-600 text-white text-lg font-medium py-4 rounded-xl shadow-lg hover:bg-amber-700 transition-all disabled:opacity-50"
            >
              {submitting ? 'Enviando...' : 'Confirmar Asistencia'}
            </button>
            
            <p className="text-xs text-stone-500 mt-6 tracking-widest uppercase">
              Fecha límite: {new Date(deadline).toLocaleDateString()}
            </p>
          </div>
        )}
      </FadeIn>
    </section>
  );
};