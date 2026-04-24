// src/shared/components/animations/EnvelopeReveal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnvelopeRevealProps {
  children: React.ReactNode; // La invitación completa
  coupleNames: string;
  guestName?: string;
}

export const EnvelopeReveal = ({ children, coupleNames, guestName }: EnvelopeRevealProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Usamos AnimatePresence para poder animar la "salida" (desaparición) del sobre */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="envelope"
            // Animación de salida cuando isOpen cambia a true
            exit={{ opacity: 0, y: -100, scale: 0.9 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-100 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <motion.div
              // Animación de latido sutil para invitar al clic
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-center"
            >
              <div className="w-32 h-32 rounded-full border-4 border-amber-600 flex items-center justify-center mb-6 mx-auto">
                <span className="text-amber-600 font-serif text-3xl">Sello</span>
              </div>
              <h2 className="text-2xl font-serif text-stone-800 mb-2">{coupleNames}</h2>
              {guestName && (
                <div className="mb-4">
                  <p className="text-xs text-stone-400 uppercase tracking-widest">Pase especial para</p>
                  <p className="text-lg font-medium text-stone-700">{guestName}</p>
                </div>
              )}
              <p className="text-stone-500 uppercase tracking-widest text-sm">Toca para abrir</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* La invitación real: Solo se muestra si el sobre se abrió */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }} // Espera a que el sobre desaparezca
        >
          {children}
        </motion.div>
      )}
    </>
  );
};