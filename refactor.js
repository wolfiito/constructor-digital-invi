const fs = require('fs');

try {
const heroFile = 'src/features/builder/renderer/components/HeroRenderer.tsx';
let heroContent = fs.readFileSync(heroFile, 'utf8').replace(/\r\n/g, '\n');
const heroStart = '// ==========================================\n// 1. COMPONENTES REUTILIZABLES & WRAPPERS';
const heroEnd = '// ==========================================\n// 3. LOTE 2: ROMÁNTICOS Y RÚSTICOS';

const parts = heroContent.split(heroEnd);
if(parts.length > 1) {
  const headParts = parts[0].split(heroStart);
  const imports = `
import { HeroClassic } from '../../themes/classic/HeroClassic';
import { HeroModernDark } from '../../themes/modern-dark/HeroModernDark';
import { HeroMinimalText } from '../../themes/minimal-text/HeroMinimalText';
import { HeroFloralChic } from '../../themes/floral-chic/HeroFloralChic';
import { HeroNeonParty } from '../../themes/neon-party/HeroNeonParty';

// ==========================================
// 1. COMPONENTES REUTILIZABLES MOVIDOS A components/shared/HeroShared.tsx
// ==========================================

// ==========================================
// 2. LOTE 1: DISEÑOS DE HERO MOVIDOS A themes/
// ==========================================
`;
  let newContent = headParts[0] + imports + heroEnd + parts[1];
  newContent = newContent.replace(
      "'classic': ClassicTheme, 'modern-dark': ModernDarkTheme, 'minimal-text': MinimalTextTheme,\n  'floral-chic': FloralChicTheme, 'neon-party': NeonPartyTheme,",
      "'classic': HeroClassic, 'modern-dark': HeroModernDark, 'minimal-text': HeroMinimalText,\n  'floral-chic': HeroFloralChic, 'neon-party': HeroNeonParty,"
  );
  fs.writeFileSync(heroFile, newContent);
  console.log("Hero refactored")
} else { console.log("Hero split not working") }

const countFile = 'src/features/builder/renderer/components/CountdownRenderer.tsx';
let countContent = fs.readFileSync(countFile, 'utf8').replace(/\r\n/g, '\n');
const countStart = '// ==========================================\n// 3. LOTE 1: DISEÑOS DE CUENTA REGRESIVA';
const countEnd = '// ==========================================\n// 4. LOTE 2: ROMÁNTICOS Y RÚSTICOS';

const countParts = countContent.split(countEnd);
if (countParts.length > 1) {
  const cHeadParts = countParts[0].split(countStart);
  const cImports = `
import { CountdownClassic } from '../../themes/classic/CountdownClassic';
import { CountdownModernDark } from '../../themes/modern-dark/CountdownModernDark';
import { CountdownMinimalText } from '../../themes/minimal-text/CountdownMinimalText';
import { CountdownFloralChic } from '../../themes/floral-chic/CountdownFloralChic';
import { CountdownNeonParty } from '../../themes/neon-party/CountdownNeonParty';

// ==========================================
// 3. LOTE 1: DISEÑOS DE CUENTA REGRESIVA
// ==========================================
// Movidos a carpetas themes/
`;
  let newCountContent = cHeadParts[0] + cImports + countEnd + countParts[1];
  newCountContent = newCountContent.replace(
      "'classic': ClassicTheme, 'modern-dark': ModernDarkTheme, 'minimal-text': MinimalTextTheme,\n  'floral-chic': FloralChicTheme, 'neon-party': NeonPartyTheme,",
      "'classic': CountdownClassic, 'modern-dark': CountdownModernDark, 'minimal-text': CountdownMinimalText,\n  'floral-chic': CountdownFloralChic, 'neon-party': CountdownNeonParty,"
  );
  fs.writeFileSync(countFile, newCountContent);
  console.log("Countdown refactored");
} else { console.log("Count split not working") }

} catch (e) {
  console.error(e);
}
