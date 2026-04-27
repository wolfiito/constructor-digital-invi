// src/shared/types/invitation.ts

// 1. Tipos de Módulos Disponibles
export type ModuleType = 
  | 'HERO' 
  | 'COUNTDOWN' 
  | 'TIMELINE' 
  | 'LOCATION' 
  | 'DRESSCODE' 
  | 'SPONSORS' 
  | 'RSVP'
  | 'GIFTS'
  | 'PARENTS';

export interface BaseModule {
  id: string;
  type: ModuleType;
  order: number;
  isVisible: boolean;
}

// --- MÓDULOS DE CONFIGURACIÓN VISUAL (Plantillas) ---
export interface HeroModule {
  id: string;
  type: 'HERO';
  order: number;
  isVisible: boolean;
  data: {
    title: string;
    subTitle?: string;
    date: string;
    location?: string;
    welcomeMessage?: string;
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'default' | 'elegant-overlay';
  };
}

export interface ParentsModule extends BaseModule {
  type: 'PARENTS';
  data: {
    title?: string;
    brideParents: string;
    groomParents: string;
    message?: string;
    layoutVariant: 'ethereal-noir' | 'classic'; 
  };
}

export interface CountdownModule extends BaseModule {
  type: 'COUNTDOWN';
  data: {
    targetDate: string; // Fecha ISO: '2026-05-09T15:00:00'
    message: string;
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'classic' | 'modern-cards' | 'minimal-text';
  };
}

export interface TimelineModule extends BaseModule {
  type: 'TIMELINE';
  data: {
    // Solo guardamos los datos, el renderizador pondrá los iconos bonitos
    events: { time: string; title: string; icon: string; description?: string }[];
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'vertical-line' | 'alternating' | 'horizontal-scroll';
  };
}

export interface LocationModule extends BaseModule {
  type: 'LOCATION';
  data: {
    venueName: string;
    address: string;
    googleMapsUrl: string;
    wazeUrl?: string;
    imageUrl?: string; // Para la foto de la Finca/Hacienda
    featuredImage?: string;
    layoutVariant: 'classic-card' | 'minimal-text' | 'full-image';
  };
}

export interface DresscodeModule extends BaseModule {
  type: 'DRESSCODE';
  data: {
    style: string; // Ej: "Formal / Riguroso"
    description: string;
    forbiddenColors?: string[]; // Ej: ["Blanco", "Beige"]
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'icon-grid' | 'elegant-text';
  };
}

export interface SponsorsModule extends BaseModule {
  type: 'SPONSORS';
  data: {
    title: string; // Ej: "Con la bendición de nuestros padrinos"
    list: { role: string; names: string }[]; // Ej: { role: "Velación", names: "Juan y Ana" }
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'grid' | 'elegant-list' | 'ethereal-noir';
  };
}

export interface GiftsModule extends BaseModule {
  type: 'GIFTS';
  data: {
    title: string;       // Ej: "Mesa de Regalos"
    message: string;     // Ej: "Su presencia es nuestro mejor regalo, pero si desean..."
    bankAccount?: {
      bankName: string;
      clabe: string;
      holder: string;
    };
    registries?: {
      id: string;
      store: string;
      url: string;
    }[];
    cashInstructions?: string; // Ej: "Lluvia de sobres"
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'classic-cards' | 'minimal-list';
  };
}

export interface RsvpConfigModule extends BaseModule {
  type: 'RSVP';
  data: {
    deadline: string; // Fecha límite para confirmar
    title: string;
    successMessage: string;
    imageUrl?: string;
    featuredImage?: string;
    layoutVariant: 'standard-form' | 'minimal-button';
  };
}

// Unimos todos los posibles módulos
export type InvitationModule = 
  | HeroModule 
  | CountdownModule 
  | TimelineModule 
  | LocationModule 
  | DresscodeModule 
  | SponsorsModule 
  | RsvpConfigModule
  | GiftsModule
  | ParentsModule;

// --- CONFIGURACIÓN PRINCIPAL (Colección: templates) ---
export interface InvitationConfig {
  ticketId: string;
  coupleNames: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamilyTitle: string;
    fontFamilyBody: string;
  };
  modules: InvitationModule[];
}

// --- RESPUESTA DEL INVITADO (Colección: rsvp) ---
// Este es el "paquete" de datos limpios que se guardará cuando el invitado presione "Confirmar"
export interface RsvpSubmission {
  ticketId: string;           // Para saber quién confirmó
  isAttending: boolean;       // ¿Va o no va?
  confirmedGuests: string[];  // Nombres de los que sí van (Ej: ["Juan", "Ana"])
  specialMessage: string;     // Felicitaciones, alergias, etc.
  submittedAt: string;        // Fecha y hora exactas en que confirmaron
}