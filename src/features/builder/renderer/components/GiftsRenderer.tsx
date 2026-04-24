// src/features/renderer/components/GiftsRenderer.tsx
'use client';

import { GiftsModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

export const GiftsRenderer = ({ module }: { module: GiftsModule }) => {
  const { title, message, bankAccount, registries, cashInstructions } = module.data;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('¡Copiado al portapapeles!');
  };

  return (
    <section className="py-20 px-6 bg-stone-50 flex flex-col items-center text-center border-t border-stone-200">
      <FadeIn>
        <div className="text-4xl mb-4">🎁</div>
        <h2 className="text-3xl font-serif text-stone-800 mb-4 tracking-wide">{title}</h2>
        <p className="text-stone-500 text-sm mb-10 leading-relaxed max-w-sm mx-auto">
          {message}
        </p>
      </FadeIn>

      <div className="w-full max-w-sm space-y-6">
        
        {/* TARJETA 1: Mesa de Regalos (Links) */}
        {registries && registries.length > 0 && (
          <FadeIn delay={0.2} direction="up">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <h3 className="text-lg font-serif text-amber-700 mb-4">Mesa de Regalos</h3>
              <div className="space-y-3">
                {registries.map((registry) => (
                  <a
                    key={registry.id}
                    href={registry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-stone-50 border border-stone-200 text-stone-700 py-3 rounded-xl hover:border-amber-400 hover:text-amber-700 transition-colors text-sm font-medium"
                  >
                    Ver en {registry.store}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* TARJETA 2: Transferencia Bancaria */}
        {bankAccount && bankAccount.clabe && (
          <FadeIn delay={0.3} direction="up">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-stone-200"></div>
              <h3 className="text-lg font-serif text-stone-800 mb-4">Transferencia</h3>
              <div className="text-sm text-stone-600 space-y-2 mb-4 text-left bg-stone-50 p-4 rounded-lg">
                <p><span className="font-semibold text-stone-800">Banco:</span> {bankAccount.bankName}</p>
                <p><span className="font-semibold text-stone-800">Titular:</span> {bankAccount.holder}</p>
                <p className="font-mono text-xs mt-1 text-stone-500 break-all">{bankAccount.clabe}</p>
              </div>
              <button
                onClick={() => copyToClipboard(bankAccount.clabe)}
                className="text-xs font-bold uppercase tracking-widest text-amber-600 hover:text-amber-800"
              >
                Copiar CLABE
              </button>
            </div>
          </FadeIn>
        )}

        {/* TARJETA 3: Lluvia de Sobres (Efectivo) */}
        {cashInstructions && (
          <FadeIn delay={0.4} direction="up">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <div className="text-2xl mb-2">✉️</div>
              <h3 className="text-lg font-serif text-stone-800 mb-2">Lluvia de Sobres</h3>
              <p className="text-sm text-stone-500">
                {cashInstructions}
              </p>
            </div>
          </FadeIn>
        )}

      </div>
    </section>
  );
};