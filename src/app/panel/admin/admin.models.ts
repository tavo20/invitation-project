import { EstadoCobro, PanelEventoCard, PanelLinks } from '../panel.models';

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
  cliente: AdminCliente | null;
};

export type AdminEventoDetalle = AdminEvento & { links: PanelLinks };

export interface CambioCobro {
  estado?: EstadoCobro;
  precio?: number;
  nota?: string;
  promocion?: string;
}

/** Links privados que se pueden renovar (el anterior deja de funcionar). */
export type LinkRenovable = 'novios' | 'editor' | 'galeriaAdmin' | 'dj';
