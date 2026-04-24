// src/app/(admin)/dashboard/page.tsx
'use client';

import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '@/shared/config/firebase';
import { InvitationConfig, InvitationModule, ModuleType } from '@/shared/types/invitation';
import { InvitationRenderer } from '@/features/builder/renderer/InvitationRenderer';

// --- FACTORY: Generador de datos por defecto para nuevos módulos ---
const getDefaultModuleData = (type: ModuleType) => {
  switch (type) {
    case 'HERO': return { title: 'Nombres', subtitle: '¡Nos casamos!', date: '00 . 00 . 0000', backgroundUrl: '', layoutVariant: 'centered' };
    case 'COUNTDOWN': return { targetDate: '2026-05-09T15:00:00', message: 'Solo faltan...', layoutVariant: 'classic' };
    case 'TIMELINE': return { events: [{ time: '15:00', title: 'Ceremonia', icon: 'church' }], layoutVariant: 'vertical-line' };
    case 'LOCATION': return { venueName: 'Nombre del Lugar', address: 'Dirección completa', googleMapsUrl: '', layoutVariant: 'classic-card' };
    case 'DRESSCODE': return { style: 'Formal / Riguroso', description: 'Nos encantaría verte lucir increíble.', layoutVariant: 'icon-grid' };
    case 'SPONSORS': return { title: 'Nuestros Padrinos', list: [{ role: 'Velación', names: 'Nombre 1 & Nombre 2' }], layoutVariant: 'grid' };
    case 'RSVP': return { deadline: '2026-04-15', title: 'Confirmar Asistencia', successMessage: '¡Gracias por confirmar!', layoutVariant: 'standard-form' };
    case 'GIFTS': return { title: 'Mesa de Regalos', message: 'Su presencia es nuestro mejor regalo, pero si desean tener un detalle con nosotros, estas son nuestras sugerencias:', layoutVariant: 'classic-cards' 
    };
  }
};

export default function DashboardPage() {
  const [saving, setSaving] = useState(false);
  const [moduleToAdd, setModuleToAdd] = useState<ModuleType>('TIMELINE');
  
  const [config, setConfig] = useState<InvitationConfig>({
    ticketId: 'preview-mode', 
    coupleNames: 'Nombre 1 & Nombre 2',
    theme: { primaryColor: '#C0A080', secondaryColor: '#FFFFFF', fontFamilyTitle: 'serif', fontFamilyBody: 'sans' },
    modules: [],
  });

  // --- CONTROLADORES ---

  const handleAddModule = () => {
    // Evitamos duplicar módulos que solo deberían existir una vez (como el Hero o RSVP)
    const uniqueModules = ['HERO', 'COUNTDOWN', 'RSVP'];
    if (uniqueModules.includes(moduleToAdd) && config.modules.some(m => m.type === moduleToAdd)) {
      alert(`Ya tienes un módulo de ${moduleToAdd} activo.`);
      return;
    }

    const newModule: InvitationModule = {
      id: `m-${Date.now()}`,
      type: moduleToAdd,
      order: config.modules.length + 1,
      isVisible: true,
      data: getDefaultModuleData(moduleToAdd),
    } as InvitationModule;

    setConfig(prev => ({ ...prev, modules: [...prev.modules, newModule] }));
  };

  const handleVariantChange = (moduleId: string, newVariant: string) => {
    setConfig(prev => ({
      ...prev,
      modules: prev.modules.map(m => m.id === moduleId ? { ...m, data: { ...m.data, layoutVariant: newVariant } } as any : m),
    }));
  };

  const handleRemoveModule = (moduleId: string) => {
    setConfig(prev => ({ ...prev, modules: prev.modules.filter(m => m.id !== moduleId) }));
  };

  const handleSaveTemplate = async () => {
    setSaving(true);
    try {
      const docRef = await addDoc(collection(db, 'templates'), config);
      alert(`¡Plantilla guardada con éxito!\nID Generado: ${docRef.id}`);
    } catch (error) {
      console.error("Error guardando plantilla:", error);
      alert("Hubo un error al guardar. Revisa la consola.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      
      {/* COLUMNA IZQUIERDA: Controles del Builder */}
      <div className="w-1/2 md:w-5/12 border-r border-slate-200 overflow-y-auto flex flex-col">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Constructor Universal</h1>
          <button onClick={() => signOut(auth)} className="text-sm text-red-600 hover:underline">Salir</button>
        </div>

        <div className="p-6 flex-1">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Ajustes Generales</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nombres de la Pareja (Título)</label>
              <input 
                type="text" 
                value={config.coupleNames}
                onChange={(e) => {
                  const newName = e.target.value;
                  setConfig(prev => ({
                    ...prev, coupleNames: newName,
                    modules: prev.modules.map(m => m.type === 'HERO' ? { ...m, data: { ...m.data, title: newName } } : m)
                  }));
                }}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-amber-600"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Color Principal</label>
                <input type="color" value={config.theme.primaryColor} onChange={(e) => setConfig({ ...config, theme: { ...config.theme, primaryColor: e.target.value } })} className="w-full h-10 border border-slate-300 rounded-lg cursor-pointer" />
              </div>
            </div>
          </div>

          <hr className="my-8 border-slate-200" />

          {/* --- SELECTOR DE MÓDULOS --- */}
          <div className="mb-6 bg-amber-50 p-4 rounded-lg border border-amber-100">
            <label className="block text-sm font-bold text-amber-800 mb-2">Añadir Nuevo Módulo</label>
            <div className="flex gap-2">
              <select 
                value={moduleToAdd} 
                onChange={(e) => setModuleToAdd(e.target.value as ModuleType)}
                className="flex-1 border border-amber-200 rounded-md px-3 py-2 text-sm outline-none focus:border-amber-600"
              >
                <option value="HERO">Hero (Portada principal)</option>
                <option value="COUNTDOWN">Cuenta Regresiva</option>
                <option value="TIMELINE">Itinerario</option>
                <option value="LOCATION">Ubicación y Mapas</option>
                <option value="DRESSCODE">Código de Vestimenta</option>
                <option value="SPONSORS">Padrinos</option>
                <option value="RSVP">Formulario de Confirmación</option>
                <option value="GIFTS">Mesa de Regalos</option>
              </select>
              <button 
                onClick={handleAddModule}
                className="bg-amber-600 text-white px-4 py-2 rounded-md font-medium hover:bg-amber-700 transition-colors text-sm"
              >
                Insertar
              </button>
            </div>
          </div>
          
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Módulos Activos ({config.modules.length})</h2>
          
          <div className="space-y-4">
            {config.modules.map((mod) => (
              <div key={mod.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 shadow-sm relative group">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-slate-700 flex items-center gap-2">
                    <span className="bg-slate-200 text-slate-500 text-xs px-2 py-0.5 rounded-full">{mod.order}</span>
                    {mod.type}
                  </span>
                  <button onClick={() => handleRemoveModule(mod.id)} className="text-red-500 text-xs hover:underline font-medium">Eliminar</button>
                </div>

                <label className="block text-xs font-medium text-slate-500 mb-1">Variante Visual</label>
                <select
                  value={mod.data.layoutVariant}
                  onChange={(e) => handleVariantChange(mod.id, e.target.value)}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-amber-600 bg-white"
                >
                  {mod.type === 'HERO' && (
                    <>
                    <optgroup label="Lote 1: Los Esenciales">
                      <option value="classic">Clásico (Cajas Neutras)</option>
                      <option value="modern-dark">Moderno Oscuro (Tarjetas Flip)</option>
                      <option value="minimal-text">Texto Minimalista (Sin cajas)</option>
                      <option value="floral-chic">Floral Chic (Tonos Pastel)</option>
                      <option value="neon-party">Fiesta Neón (Ciberpunk)</option>
                    </optgroup>
                    <optgroup label="Lote 2: Románticos y Rústicos">
                      <option value="vintage-wood">Madera Vintage (Sepia/Dashed)</option>
                      <option value="ocean-breeze">Brisa Oceánica (Círculos Cyan)</option>
                      <option value="gothic-romance">Romance Gótico (Vino/Negro)</option>
                      <option value="royal-gold">Oro Real (Bordes Metálicos)</option>
                      <option value="rustic-country">Rústico Campestre (Tarjetas Inclinadas)</option>
                    </optgroup>
                    <optgroup label="Lote 3: Naturaleza y Paisajes">
                      <option value="terracotta-desert">Desierto Terracota</option>
                      <option value="celestial-night">Noche Celestial (Cielo Estrellado)</option>
                      <option value="winter-wonderland">Paraíso Invernal (Cristal/Hielo)</option>
                      <option value="tropical-paradise">Paraíso Tropical (Verde Hoja)</option>
                      <option value="minimal-monochrome">Monocromo Minimalista (B&N)</option>
                    </optgroup>
                    <optgroup label="Lote 4: Estilos de Época">
                      <option value="art-deco">Art Deco (Años 20)</option>
                      <option value="bohemian-macrame">Bohemio Macramé</option>
                      <option value="pastel-dream">Sueño Pastel</option>
                      <option value="emerald-elegance">Elegancia Esmeralda</option>
                      <option value="sunset-glow">Resplandor de Atardecer</option>
                    </optgroup>
                    <optgroup label="Lote 5: Texturas y Arte">
                      <option value="industrial-chic">Industrial Chic (Gris Acero)</option>
                      <option value="cherry-blossom">Cerezo en Flor (Japonés)</option>
                      <option value="watercolor-wash">Acuarela</option>
                      <option value="velvet-plum">Ciruela Terciopelo</option>
                      <option value="starlight-glamour">Glamour de Estrellas</option>
                    </optgroup>
                    <optgroup label="Lote 6: Tendencias Modernas">
                      <option value="glassmorphism">Glassmorphism (Efecto Vidrio)</option>
                      <option value="retro-pop">Retro Pop (Años 80)</option>
                      <option value="zen-garden">Jardín Zen</option>
                      <option value="neon-cyber">Ciber Neón</option>
                      <option value="pure-pearl">Perla Pura (Blanco Total)</option>
                    </optgroup>
                  </>
                  )}
                  {mod.type === 'COUNTDOWN' && (
                    <>
                    <optgroup label="Lote 1: Los Esenciales">
                      <option value="classic">Clásico (Cajas Neutras)</option>
                      <option value="modern-dark">Moderno Oscuro (Tarjetas Flip)</option>
                      <option value="minimal-text">Texto Minimalista (Sin cajas)</option>
                      <option value="floral-chic">Floral Chic (Tonos Pastel)</option>
                      <option value="neon-party">Fiesta Neón (Ciberpunk)</option>
                    </optgroup>
                    <optgroup label="Lote 2: Románticos y Rústicos">
                      <option value="vintage-wood">Madera Vintage (Sepia/Dashed)</option>
                      <option value="ocean-breeze">Brisa Oceánica (Círculos Cyan)</option>
                      <option value="gothic-romance">Romance Gótico (Vino/Negro)</option>
                      <option value="royal-gold">Oro Real (Bordes Metálicos)</option>
                      <option value="rustic-country">Rústico Campestre (Tarjetas Inclinadas)</option>
                    </optgroup>
                    <optgroup label="Lote 3: Naturaleza y Paisajes">
                      <option value="terracotta-desert">Desierto Terracota</option>
                      <option value="celestial-night">Noche Celestial (Cielo Estrellado)</option>
                      <option value="winter-wonderland">Paraíso Invernal (Cristal/Hielo)</option>
                      <option value="tropical-paradise">Paraíso Tropical (Verde Hoja)</option>
                      <option value="minimal-monochrome">Monocromo Minimalista (B&N)</option>
                    </optgroup>
                    <optgroup label="Lote 4: Estilos de Época">
                      <option value="art-deco">Art Deco (Años 20)</option>
                      <option value="bohemian-macrame">Bohemio Macramé</option>
                      <option value="pastel-dream">Sueño Pastel</option>
                      <option value="emerald-elegance">Elegancia Esmeralda</option>
                      <option value="sunset-glow">Resplandor de Atardecer</option>
                    </optgroup>
                    <optgroup label="Lote 5: Texturas y Arte">
                      <option value="industrial-chic">Industrial Chic (Gris Acero)</option>
                      <option value="cherry-blossom">Cerezo en Flor (Japonés)</option>
                      <option value="watercolor-wash">Acuarela</option>
                      <option value="velvet-plum">Ciruela Terciopelo</option>
                      <option value="starlight-glamour">Glamour de Estrellas</option>
                    </optgroup>
                    <optgroup label="Lote 6: Tendencias Modernas">
                      <option value="glassmorphism">Glassmorphism (Efecto Vidrio)</option>
                      <option value="retro-pop">Retro Pop (Años 80)</option>
                      <option value="zen-garden">Jardín Zen</option>
                      <option value="neon-cyber">Ciber Neón</option>
                      <option value="pure-pearl">Perla Pura (Blanco Total)</option>
                    </optgroup>
                  </>
                  )}
                  {mod.type === 'TIMELINE' && (<><option value="vertical-line">Línea Vertical</option><option value="alternating">Zig-Zag Alterno</option><option value="horizontal-scroll">Carrusel Horizontal</option></>)}
                  {mod.type === 'LOCATION' && (<><option value="classic-card">Tarjeta Clásica</option><option value="full-image">Imagen Completa</option></>)}
                  {mod.type === 'DRESSCODE' && (<><option value="icon-grid">Cuadrícula con Iconos</option><option value="elegant-text">Texto Elegante</option></>)}
                  {mod.type === 'SPONSORS' && (<><option value="grid">Cuadrícula</option><option value="elegant-list">Lista Minimalista</option></>)}
                  {mod.type === 'RSVP' && (<><option value="standard-form">Formulario Completo</option><option value="minimal-button">Botón Flotante</option></>)}
                  {mod.type === 'GIFTS' && (<><option value="classic-cards">Tarjetas Clásicas</option><option value="minimal-list">Lista Minimalista</option></>)}
                </select>
              </div>
            ))}
            
            {config.modules.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-8 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50">
                Tu invitación está vacía. Añade un módulo desde el menú superior.
              </p>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-slate-200 bg-slate-50">
          <button 
            onClick={handleSaveTemplate}
            disabled={saving || config.modules.length === 0}
            className="w-full bg-amber-600 text-white rounded-lg py-3 font-medium hover:bg-amber-700 transition-colors disabled:opacity-50"
          >
            {saving ? 'Guardando...' : 'Guardar Plantilla Universal'}
          </button>
        </div>
      </div>

      {/* COLUMNA DERECHA: Vista Previa */}
      <div className="w-1/2 md:w-7/12 bg-slate-800 flex justify-center items-center overflow-y-auto relative">
        <div className="w-full max-w-sm h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden border-[8px] border-slate-900 relative">
          <div className="h-full overflow-y-auto no-scrollbar pb-20">
            <InvitationRenderer config={config} />
          </div>
        </div>
      </div>

    </div>
  );
}