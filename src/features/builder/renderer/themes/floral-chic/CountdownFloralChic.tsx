import React from 'react';
import { TimeLeft } from '../../components/shared/CountdownTypes';

export const CountdownFloralChic: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex justify-center gap-3 sm:gap-5 flex-wrap">
    {[
      { label: 'Días', value: time.days }, { label: 'Hrs', value: time.hours },
      { label: 'Min', value: time.minutes }, { label: 'Seg', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center justify-center bg-green-50 border-2 border-rose-100 rounded-full w-20 h-20 sm:w-24 sm:h-24 shadow-sm">
        <span className="text-2xl font-serif text-rose-900">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] sm:text-xs text-rose-700/70 uppercase tracking-widest">{item.label}</span>
      </div>
    ))}
  </div>
);
