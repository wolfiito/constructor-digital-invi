import React from 'react';
import { TimeLeft } from '../../components/shared/CountdownTypes';

export const CountdownModernDark: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-3 sm:gap-6 flex-wrap justify-center bg-slate-900 p-8 rounded-2xl w-full max-w-lg mx-auto">
    {[
      { label: 'Días', value: time.days }, { label: 'Horas', value: time.hours },
      { label: 'Minutos', value: time.minutes }, { label: 'Segundos', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-slate-800 rounded-lg p-4 w-20 sm:w-24 shadow-xl border-b-4 border-amber-500">
        <span className="text-3xl font-bold text-white">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-slate-400 mt-2 uppercase tracking-wider">{item.label}</span>
      </div>
    ))}
  </div>
);
