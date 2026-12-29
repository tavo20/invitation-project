import { Type } from '@angular/core';

// ============================================================
// Esquema de una plantilla: qué campos puede editar el cliente
// ============================================================

interface BaseField {
  /** Misma key que usa la plantilla en `invitationData`. */
  key: string;
  label: string;
  hint?: string;
}

export interface TextField extends BaseField {
  type: 'text' | 'textarea' | 'url';
  max?: number;
  placeholder?: string;
  /** La plantilla muestra el texto como HTML: los saltos de línea se guardan como <br>. */
  lineBreaks?: boolean;
}

/** Fecha y hora; se guarda como "2027-06-12T16:30:00" (hora local). */
export interface DateTimeField extends BaseField {
  type: 'datetime';
}

export interface ToggleField extends BaseField {
  type: 'toggle';
  /** Si está apagado, el editor esconde los campos que vienen después en la sección. */
  controlsSection?: boolean;
}

export interface SelectField extends BaseField {
  type: 'select';
  options: { value: string; label: string }[];
}

export interface ImageField extends BaseField {
  type: 'image';
  /** Proporción sugerida para la vista previa del campo, ej. '3/4'. */
  aspect?: string;
  /** La plantilla se ve bien sin ella: el editor deja quitarla y volver a la original. */
  optional?: boolean;
}

/** Canción de la invitación: MP3 o M4A, se sube tal cual. */
export interface AudioField extends BaseField {
  type: 'audio';
  /** Key donde se guarda el nombre del archivo, para mostrarlo en el editor. */
  nameKey: string;
}

export interface ImagesField extends BaseField {
  type: 'images';
  maxItems: number;
}

export interface ColorsField extends BaseField {
  type: 'colors';
  maxItems: number;
}

/** Lista de textos sueltos, ej. los nombres de los padres. */
export interface TextListField extends BaseField {
  type: 'textList';
  itemLabel: string;
  max?: number;
  maxItems: number;
  addLabel: string;
}

/** Lista de objetos con campos de texto, ej. el itinerario. */
export interface ListField extends BaseField {
  type: 'list';
  /** Con `options` se elige de una lista en vez de escribir, ej. el ícono de cada momento. */
  itemFields: { key: string; label: string; max?: number; options?: { value: string; label: string }[] }[];
  maxItems: number;
  addLabel: string;
}

export type EditorField =
  | TextField
  | DateTimeField
  | ToggleField
  | SelectField
  | ImageField
  | AudioField
  | ImagesField
  | ColorsField
  | TextListField
  | ListField;

export interface EditorSection {
  title: string;
  /** Selector CSS de esa parte en la plantilla; la vista previa baja hasta ahí al abrir la sección. */
  preview?: string;
  fields: EditorField[];
}

export interface TemplateSchema {
  sections: EditorSection[];
}

/** Lo que el editor necesita de cada plantilla editable. */
export interface EditableTemplate {
  component: Type<unknown>;
  schema: TemplateSchema;
  /** Valores con los que arranca un campo que la invitación todavía no tiene. */
  defaults: Record<string, unknown>;
  /** Se aplican solo a la vista previa, ej. saltar la pantalla de entrada para poder ver la invitación. */
  previewOverrides?: Record<string, unknown>;
}

// ============================================================
// API del editor (header X-Edit-Token)
// ============================================================

export interface EditorInvitation {
  id_invitation: string;
  slug: string;
  template: string;
  data: Record<string, unknown>;
  hasDraft: boolean;
  /** Ya falta poco para el evento: la fecha solo la cambia el administrador. */
  fechaBloqueada?: boolean;
  published_at: string | null;
  updatedAt?: string;
}

export interface EditorUploadTarget {
  key: string;
  uploadUrl: string;
  publicUrl: string;
}
