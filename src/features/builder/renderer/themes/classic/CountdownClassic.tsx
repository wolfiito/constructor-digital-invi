import React from 'react';
import { TimeLeft } from '../../components/shared/CountdownTypes';

export const CountdownClassic: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="flex gap-4 flex-wrap justify-center">
    {[
      { label: 'DÍAS', value: time.days }, { label: 'HRS', value: time.hours },
      { label: 'MIN', value: time.minutes }, { label: 'SEG', value: time.seconds },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center bg-stone-50 border border-stone-200 rounded-md p-4 w-20 shadow-sm">
        <span className="text-2xl font-semibold text-stone-800">{item.value.toString().padStart(2, '0')}</span>
        <span className="text-xs text-stone-500 tracking-widest mt-1">{item.label}</span>
      </div>
    ))}
  </div>
);
