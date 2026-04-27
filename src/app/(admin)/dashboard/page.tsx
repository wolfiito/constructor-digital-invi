// src/app/(admin)/dashboard/page.tsx
'use client';

import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '@/shared/config/firebase';
import { InvitationConfig, InvitationModule, ModuleType } from '@/shared/types/invitation';
import { InvitationRenderer } from '@/features/builder/renderer/InvitationRenderer';
import { ImageUploader } from '@/shared/components/admin/ImageUploader';
import { getSchemaForModule } from '@/shared/config/themeSchemas';

// --- FACTORY: Generador de datos por defecto para nuevos módulos ---
const getDefaultModuleData = (type: ModuleType) => {
  switch (type) {
    case 'HERO': return { title: 'Nombres', subtitle: '¡Nos casamos!', date: '00 . 00 . 0000', backgroundUrl: '', layoutVariant: 'centered' };
    case 'COUNTDOWN': return { targetDate: '2026-05-09T15:00:00', message: 'Solo faltan...', layoutVariant: 'classic' };
    case 'PARENTS': return { title: 'Con la bendición de nuestros padres', brideParents: 'Padres de la Novia', groomParents: 'Padres del Novio', message: 'Gracias por su amor y apoyo incondicional.', layoutVariant: 'ethereal-noir' };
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
    const uniqueModules = ['HERO', 'COUNTDOWN', 'RSVP', 'PARENTS'];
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

  const handleModuleDataChange = (moduleId: string, fieldKey: string, newValue: any) => {
    setConfig(prev => ({
      ...prev,
      modules: prev.modules.map(m => m.id === moduleId ? { ...m, data: { ...m.data, [fieldKey]: newValue } } as InvitationModule : m)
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
                <option value="PARENTS">Agradecimiento a Padres</option>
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
                      <option value="elegant-overlay">elegant-overlay</option>
                    </optgroup>
                    <optgroup label="Lote Premium Mágico">
                      <option value="ethereal-noir">Ethereal Noir (Cinematográfico)</option>
                    </optgroup>
                  </>
                  )}
                  {mod.type === 'COUNTDOWN' && (
                    <>
                    <optgroup label="Lote Premium Mágico">
                      <option value="ethereal-noir">Ethereal Noir</option>
                    </optgroup>
                  </>
                  )}
                  
                  {mod.type === 'TIMELINE' && (<><option value="vertical-line">Línea Vertical</option><option value="alternating">Zig-Zag Alterno</option><option value="horizontal-scroll">Carrusel Horizontal</option></>)}
                  {mod.type === 'LOCATION' && (<><option value="classic-card">Tarjeta Clásica</option><option value="full-image">Imagen Completa</option></>)}
                  {mod.type === 'DRESSCODE' && (<><option value="icon-grid">Cuadrícula con Iconos</option><option value="elegant-text">Texto Elegante</option></>)}
                  {mod.type === 'SPONSORS' && (
                    <>
                      <option value="grid">Cuadrícula</option>
                      <option value="elegant-list">Lista Minimalista</option>
                      <optgroup label="Lote Premium Mágico">
                        <option value="ethereal-noir">Ethereal Noir</option>
                      </optgroup>
                    </>
                  )}
                  {mod.type === 'RSVP' && (<><option value="standard-form">Formulario Completo</option><option value="minimal-button">Botón Flotante</option></>)}
                  {mod.type === 'GIFTS' && (<><option value="classic-cards">Tarjetas Clásicas</option><option value="minimal-list">Lista Minimalista</option></>)}
                  {mod.type === 'PARENTS' && (
                    <optgroup label="Lote Premium Mágico">
                      <option value="ethereal-noir">Ethereal Noir</option>
                    </optgroup>
                  )}
                </select>

                <div className="mt-4 p-4 border border-slate-200 rounded-md bg-white">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Contenido de la Sección</h3>
                  
                  <div className="space-y-4">
                    {getSchemaForModule(mod.type, mod.data.layoutVariant)?.fields.map(field => (
                      <div key={field.key}>
                        {field.type === 'text' && (
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">{field.label}</label>
                            <input 
                              type="text" 
                              value={(mod.data as any)[field.key] || ''}
                              onChange={(e) => handleModuleDataChange(mod.id, field.key, e.target.value)}
                              placeholder={field.placeholder}
                              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-amber-600"
                            />
                          </div>
                        )}
                        {field.type === 'textarea' && (
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">{field.label}</label>
                            <textarea 
                              rows={3}
                              value={(mod.data as any)[field.key] || ''}
                              onChange={(e) => handleModuleDataChange(mod.id, field.key, e.target.value)}
                              placeholder={field.placeholder}
                              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-amber-600 resize-y"
                            />
                          </div>
                        )}
                        {field.type === 'date' && (
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">{field.label}</label>
                            <input 
                              type="datetime-local" 
                              value={(mod.data as any)[field.key] || ''}
                              onChange={(e) => handleModuleDataChange(mod.id, field.key, e.target.value)}
                              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-amber-600"
                            />
                          </div>
                        )}
                        {field.type === 'image' && (
                          <div>
                            <ImageUploader 
                              ticketId={config.ticketId}
                              folder={`${mod.type.toLowerCase()}/${field.key}`}
                              currentImageUrl={(mod.data as any)[field.key]}
                              label={field.label}
                              onUploadSuccess={(url) => handleModuleDataChange(mod.id, field.key, url)}
                            />
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Empty state del Schema */}
                    {(!getSchemaForModule(mod.type, mod.data.layoutVariant) || getSchemaForModule(mod.type, mod.data.layoutVariant)?.fields.length === 0) && (
                      <p className="text-xs text-slate-400 italic">No hay campos avanzados editables para esta variante.</p>
                    )}
                  </div>
                </div>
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