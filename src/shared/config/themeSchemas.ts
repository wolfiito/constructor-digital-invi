import { ModuleType } from '../types/invitation';

export type FieldType = 'text' | 'textarea' | 'date' | 'image' | 'image-array';

export interface SchemaField {
  key: string;
  type: FieldType;
  label: string;
  placeholder?: string;
}

export interface ThemeSchema {
  fields: SchemaField[];
}

/**
 * Diccionario Universal de Esquemas:
 * Define exactamente qué campos de texto o imágenes requiere cada variante de diseño.
 * Si un variante no está listada explícitamente, puede usar un 'default' de su módulo.
 */
export const ThemeSchemas: Record<string, Record<string, ThemeSchema>> = {
  HERO: {
    'default': {
      fields: [
        { key: 'title', type: 'text', label: 'Nombres o Título Principal' },
        { key: 'subTitle', type: 'text', label: 'Subtítulo (Opcional)' },
        { key: 'date', type: 'text', label: 'Fecha a Mostrar' },
        { key: 'location', type: 'text', label: 'Ciudad o Lugar Breve' },
        { key: 'imageUrl', type: 'image', label: 'Foto de Fondo Principal' },
      ]
    },
    'elegant-overlay': {
      fields: [
        { key: 'title', type: 'text', label: 'Nombres' },
        { key: 'subTitle', type: 'text', label: 'Subtítulo' },
        { key: 'date', type: 'text', label: 'Fecha' },
        { key: 'location', type: 'text', label: 'Locación' },
        { key: 'imageUrl', type: 'image', label: 'Foto de Fondo' },
        { key: 'featuredImage', type: 'image', label: 'Foto de Retrato Círculo' },
      ]
    },
    'ethereal-noir': {
      fields: [
        { key: 'title', type: 'text', label: 'Nombres (Ej: Ana & Marcos)' },
        { key: 'subTitle', type: 'text', label: 'Encabezado (Estás invitado a...)' },
        { key: 'date', type: 'text', label: 'Fecha' },
        { key: 'location', type: 'text', label: 'Lugar Breve' },
        { key: 'welcomeMessage', type: 'textarea', label: 'Poema o Mensaje Corto' },
        { key: 'imageUrl', type: 'image', label: 'Fondo de Cine (Se animará)' }
      ]
    }
  },
  COUNTDOWN: {
    'default': {
      fields: [
        { key: 'message', type: 'text', label: 'Mensaje Sobre Reloj' },
        { key: 'targetDate', type: 'date', label: 'Fecha Meta (YYYY-MM-DDTHH:mm)' },
        { key: 'imageUrl', type: 'image', label: 'Imagen de Fondo (Si el tema la usa)' }
      ]
    },
    'ethereal-noir': {
      fields: [
        { key: 'message', type: 'text', label: 'Mensaje Sobre Reloj' },
        { key: 'targetDate', type: 'date', label: 'Fecha Meta (YYYY-MM-DDTHH:mm)' },
        { key: 'imageUrl', type: 'image', label: 'Imagen de Fondo (Si el tema la usa)' }
      ]
    }
  },
  TIMELINE: {
    'default': {
      // Eventos requiere una matriz, temporalmente el dashboard los inicializa enteros
      fields: [
        { key: 'imageUrl', type: 'image', label: 'Fondo del Itinerario' }
      ]
    }
  },
  LOCATION: {
    'default': {
      fields: [
        { key: 'venueName', type: 'text', label: 'Nombre de la Locación' },
        { key: 'address', type: 'textarea', label: 'Dirección Completa' },
        { key: 'googleMapsUrl', type: 'text', label: 'URL de Google Maps' },
        { key: 'wazeUrl', type: 'text', label: 'URL de Waze (Opcional)' },
        { key: 'imageUrl', type: 'image', label: 'Fotografía del Lugar' }
      ]
    }
  },
  DRESSCODE: {
    'default': {
      fields: [
        { key: 'style', type: 'text', label: 'Código (Ej: Formal)' },
        { key: 'description', type: 'textarea', label: 'Sugerencias de Estilo' }
      ]
    }
  },
  SPONSORS: {
    'default': {
      fields: [
        { key: 'title', type: 'text', label: 'Título' }
      ]
    },
    'ethereal-noir': {
      fields: [
        { key: 'title', type: 'text', label: 'Título' },
        { key: 'imageUrl', type: 'image', label: 'Fotografía Cinemática (Fondo)' }
      ]
    }
  },
  GIFTS: {
    'default': {
      fields: [
        { key: 'title', type: 'text', label: 'Título de Regalos' },
        { key: 'message', type: 'textarea', label: 'Mensaje de Regalos' },
        { key: 'cashInstructions', type: 'text', label: 'Instrucciones Cash' },
        { key: 'imageUrl', type: 'image', label: 'Fondo de Sección' }
      ]
    }
  },
  PARENTS: { // <-- NUEVO BLOQUE
    'default': {
      fields: [
        { key: 'title', type: 'text', label: 'Título (Ej: Con la bendición de nuestros padres)' },
        { key: 'brideParents', type: 'textarea', label: 'Nombres: Padres de la Novia' },
        { key: 'groomParents', type: 'textarea', label: 'Nombres: Padres del Novio' },
        { key: 'message', type: 'textarea', label: 'Mensaje Emotivo' }
      ]
    },
    'ethereal-noir': {
      fields: [
        { key: 'title', type: 'text', label: 'Título Superior' },
        { key: 'brideParents', type: 'textarea', label: 'Padres de la Novia' },
        { key: 'groomParents', type: 'textarea', label: 'Padres del Novio' },
        { key: 'message', type: 'textarea', label: 'Mensaje Emotivo Corto' }
        ]
      }
      },
  RSVP: {
    'default': {
      fields: [
        { key: 'title', type: 'text', label: 'Título Formulario' },
        { key: 'deadline', type: 'date', label: 'Fecha Límite' },
        { key: 'successMessage', type: 'textarea', label: 'Mensaje de Éxito' },
        { key: 'imageUrl', type: 'image', label: 'Fondo Formulario' }
      ]
    }
  }
};

export const getSchemaForModule = (type: ModuleType, variant: string): ThemeSchema | null => {
  const moduleSchemas = ThemeSchemas[type];
  if (!moduleSchemas) return null;

  return moduleSchemas[variant] || moduleSchemas['default'] || null;
};
