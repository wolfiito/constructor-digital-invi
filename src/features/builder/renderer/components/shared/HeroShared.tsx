import React from 'react';
import { motion } from 'framer-motion';

export const HeroFadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: 'easeOut', delay }}
    className="w-full relative z-10"
  >
    {children}
  </motion.div>
);

export const HeroBackground: React.FC<{ 
  bgUrl?: string; 
  themeClass: string; 
  overlayClass: string;
  children: React.ReactNode;
}> = ({ bgUrl, themeClass, overlayClass, children }) => {
  return (
    <div className={`relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden ${themeClass}`}>
      {bgUrl && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bgUrl})` }}
          />
          <div className={`absolute inset-0 ${overlayClass}`} />
        </>
      )}
      <div className="relative z-10 w-full p-8 flex flex-col items-center text-center">
        {children}
      </div>
    </div>
  );
};
