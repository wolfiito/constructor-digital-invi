// src/features/renderer/components/CountdownRenderer.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { CountdownModule } from '@/shared/types/invitation';
import { FadeIn } from '@/shared/components/animations/FadeIn';

// ==========================================
// 1. TIPOS Y ESTRUCTURAS
// ==========================================
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}

// ==========================================
// 2. MOTOR DEL TIEMPO (Custom Hook)
// ==========================================
const useCountdown = (targetDate: string): TimeLeft => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      if (!targetDate) return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };

      const difference = new Date(targetDate).getTime() - new Date().getTime();

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isOver: false,
      };
    };

    setTimeLeft(calculateTime());
    const timer = setInterval(() => setTimeLeft(calculateTime()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};

import { CountDownEtherealNoir } from '../themes/ethereal-noir/CountDownEtherealNoir';

// Tipado Estricto (Cero Any)
export type CountdownThemeProps = { time: TimeLeft; data: CountdownModule['data'] };

const ThemeRegistry: Record<string, React.FC<CountdownThemeProps>> = {
  'ethereal-noir': CountDownEtherealNoir as React.FC<CountdownThemeProps>,
};

export const CountdownRenderer = ({ module }: { module: CountdownModule }) => {
  const { targetDate, message, layoutVariant } = module.data;
  const timeLeft = useCountdown(targetDate);

  // Prevención de Hydration Mismatch en Next.js
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const SelectedTheme = ThemeRegistry[layoutVariant] || ThemeRegistry['ethereal-noir'] || (() => null);

  const darkThemes = ['modern-dark', 'neon-party', 'ethereal-noir'];
  const isDarkTheme = darkThemes.includes(layoutVariant);

  return (
    <div className="w-full">
      <FadeIn>
        <div className="w-full flex flex-col items-center justify-center relative z-10">          
          {timeLeft.isOver ? (
            <div className="text-center p-8 bg-amber-50 rounded-2xl border border-amber-200 shadow-sm max-w-sm mx-auto mx-4">
              <h2 className="text-3xl font-serif font-bold text-amber-700 mb-2">¡El gran día ha llegado!</h2>
              <p className="text-amber-600/70 text-sm">Disfrutemos juntos este momento.</p>
            </div>
          ) : (
            <SelectedTheme time={timeLeft} data={module.data} />
          )}

        </div>
      </FadeIn>
    </div>
  );
};