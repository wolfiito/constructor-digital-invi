import React from 'react';
import { TimeLeft } from '../../components/shared/CountdownTypes';

export const CountdownNeonParty: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="bg-black p-8 rounded-xl border border-pink-500/30 flex justify-center w-full max-w-xl mx-auto drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]">
    <div className="flex gap-4 sm:gap-8 flex-wrap justify-center">
      {[
        { label: 'DAYS', value: time.days }, { label: 'HOURS', value: time.hours },
        { label: 'MINS', value: time.minutes }, { label: 'SECS', value: time.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className="text-4xl font-mono font-bold text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]">
            {item.value.toString().padStart(2, '0')}
          </span>
          <span className="text-xs font-mono text-cyan-400 mt-2 tracking-[0.2em]">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);
