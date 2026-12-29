import { EstadoCobro, NuevoEvento, PanelEventoCard, PanelLinks, PanelPlantilla, PlanEvento } from '../panel.models';

export interface AdminCuenta {
  _id: string;
  nombre: string;
  email: string;
  mustChangePassword: boolean;
}

export interface AdminSesion {
  token: string;
  admin: AdminCuenta;
}

export interface AdminCliente {
  _id: string;
  nombre: string;
  email: string;
  telefono: string;
}

export type AdminEvento = Omit<PanelEventoCard, 'cobro'> & {
  cobro: PanelEventoCard['cobro'] & { nota?: string };
  slug: string | null;
  importado: boolean;
  /** Días de más para la invitación, subir fotos y el álbum. */
  diasExtra: number;
  /** Último cambio de fecha hecho por el cliente. */
  fechaAnterior: string | null;
  fechaCambiadaEn: string | null;
  /** Última subida de plan hecha por el cliente. */
  planAnterior: PlanEvento | null;
  planSubidoEn: string | null;
  cliente: AdminCliente | null;
};

export type AdminEventoDetalle = AdminEvento & {
  links: PanelLinks;
  /** Fecha que ven los invitados; solo viene si no coincide con la del evento. */
  fechaInvitacion?: string | null;
};

export interface CambioCobro {
  estado?: EstadoCobro;
  precio?: number;
  nota?: string;
  promocion?: string;
}

export interface SubirPlan {
  /** Total del evento, no la diferencia. */
  precio: number;
  promocion: string;
  plantilla?: string;
  nombres?: { a: string; b: string };
}

/** Links privados que se pueden renovar (el anterior deja de funcionar). */
export type LinkRenovable = 'novios' | 'editor' | 'galeriaAdmin' | 'dj';

/** Cliente completo, para la pantalla Clientes. */
export interface AdminClienteDetalle {
  _id: string;
  nombre: string;
  marca: string;
  email: string;
  telefono: string;
  slug: string;
  img: string;
  active: boolean;
  /** Cliente de las ventas directas a los novios (InvitApp). */
  directa: boolean;
  marcaBlanca: boolean;
  acceso: 'sin' | 'temporal' | 'activo';
  /** null = usa el precio general. */
  especiales: Record<PlanEvento, number | null>;
  precios: Record<PlanEvento, number>;
  eventos: number;
}

export interface AdminCatalogo {
  clientes: AdminClienteDetalle[];
  plantillas: PanelPlantilla[];
  precios: Record<PlanEvento, number>;
}

export type DatosCliente = Partial<Pick<AdminClienteDetalle, 'nombre' | 'marca' | 'telefono' | 'slug' | 'img' | 'active'>>;

export type NuevaVenta = NuevoEvento & {
  clienteId: string;
  precio: number;
  estado: EstadoCobro;
  nota: string;
  direccion: string;
};

/** Invitación hecha antes del panel que todavía no es un evento. */
export interface AdminImportable {
  id_invitacion: string;
  nombre: string;
  slug: string;
  plantilla: string;
  activa: boolean;
  cliente: string | null;
  fecha: string | null;
  respuestas: number;
  createdAt: string;
}
