// src/features/renderer/components/HeroRenderer.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HeroModule } from '@/shared/types/invitation';
import { Leaf, ChevronDown } from 'lucide-react';

import { HeroClassic } from '../themes/classic/HeroClassic';
import { HeroModernDark } from '../themes/modern-dark/HeroModernDark';
import { HeroMinimalText } from '../themes/minimal-text/HeroMinimalText';
import { HeroFloralChic } from '../themes/floral-chic/HeroFloralChic';
import { HeroNeonParty } from '../themes/neon-party/HeroNeonParty';
import { HeroEtherealNoir } from '../themes/ethereal-noir/HeroEtherealNoir';

// ==========================================
// 8. REGISTRO DE TEMAS HERO
// ==========================================
const ThemeRegistry: Record<string, React.FC<{ data: HeroModule['data'] }>> = {
  // Lote 1
  'classic': HeroClassic, 'modern-dark': HeroModernDark, 'minimal-text': HeroMinimalText,
  'floral-chic': HeroFloralChic, 'neon-party': HeroNeonParty,

  // Custom Premium
  'ethereal-noir': HeroEtherealNoir,
};

export const HeroRenderer: React.FC<{ module: HeroModule }> = ({ module }) => {
  const { layoutVariant } = module.data;
  
  // Fallback seguro en caso de que el tema no exista
  const SelectedTheme = ThemeRegistry[layoutVariant] || ThemeRegistry['classic'];

  return <SelectedTheme data={module.data} />;
};