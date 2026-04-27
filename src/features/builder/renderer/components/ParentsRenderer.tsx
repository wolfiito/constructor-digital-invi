'use client';

import React from 'react';
import { ParentsModule } from '@/shared/types/invitation';
import { ParentsEtherealNoir } from '../themes/ethereal-noir/ParentsEtherealNoir';

// ==========================================
// REGISTRO DE TEMAS (PARENTS)
// ==========================================
const ThemeRegistry: Record<string, React.FC<{ data: ParentsModule['data'] }>> = {
  'ethereal-noir': ParentsEtherealNoir,
};

export const ParentsRenderer = ({ module }: { module: ParentsModule }) => {
  const { layoutVariant } = module.data;
  
  // Fallback seguro: Si el tema no existe, usa ethereal-noir por defecto
  const SelectedTheme = ThemeRegistry[layoutVariant] || ThemeRegistry['ethereal-noir'];

  return <SelectedTheme data={module.data} />;
};