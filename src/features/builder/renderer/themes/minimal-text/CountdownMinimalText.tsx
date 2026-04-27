import React from 'react';
import { TimeLeft } from '../../components/shared/CountdownTypes';

export const CountdownMinimalText: React.FC<{ time: TimeLeft }> = ({ time }) => (
  <div className="text-center px-4">
    <p className="text-xl sm:text-2xl font-serif text-stone-700 leading-relaxed italic">
      "Faltan <span className="font-bold">{time.days}</span> días, <span className="font-bold">{time.hours}</span> horas, <span className="font-bold">{time.minutes}</span> minutos y <span className="font-bold">{time.seconds}</span> segundos para nuestro momento."
    </p>
  </div>
);
