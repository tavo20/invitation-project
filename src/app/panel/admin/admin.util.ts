import { AdminEvento } from './admin.models';

const DIA = 86400000;
const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const fechaFmt = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
const fechaHoraFmt = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
export const fechaHora = (f: string): string => fechaHoraFmt.format(new Date(f));
const mesFmt = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' });

export const PLAN_LABEL = { invitacion: 'Invitación', fiesta: 'Fiesta', completa: 'Completa' } as const;
export const COBRO_LABEL = { pendiente: 'Por pagar', pagado: 'Pagado', cortesia: 'Cortesía' } as const;
const PLANTILLA_LABEL: Record<string, string> = { neblina: 'Neblina', xyz: 'Flow', 'sobre-amanecer': 'Sobre Amanecer' };

export const plata = (n: number): string => cop.format(n || 0);
export const fechaCorta = (f?: string | null): string => (f ? fechaFmt.format(new Date(f)) : 'Sin fecha');
export const plantillaNombre = (k: string | null): string => (k ? PLANTILLA_LABEL[k] || k : '');

/** "2027-01": sirve para agrupar y ordenar por mes. */
export const mesClave = (f?: string | null): string => {
  if (!f) return '';
  const d = new Date(f);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};
export const mesNombre = (clave: string): string => {
  if (!clave) return 'Sin fecha';
  const [a, m] = clave.split('-').map(Number);
  const t = mesFmt.format(new Date(a, m - 1, 1));
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** Días de calendario que faltan (negativo si ya pasó). null si no tiene fecha. */
export const diasPara = (f?: string | null): number | null => {
  if (!f) return null;
  const d = new Date(f);
  const h = new Date();
  return Math.round(
    (new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(h.getFullYear(), h.getMonth(), h.getDate()).getTime()) / DIA,
  );
};
export const cuentaDias = (f?: string | null): string => {
  const n = diasPara(f);
  if (n === null) return 'Sin fecha';
  if (n === 0) return 'Es hoy';
  if (n === 1) return 'Mañana';
  if (n > 1) return `Faltan ${n} días`;
  return n === -1 ? 'Fue ayer' : `Hace ${-n} días`;
};

export const sumaPrecio = (l: AdminEvento[]): number => l.reduce((t, e) => t + (e.cobro.precio || 0), 0);

/** Próximos primero (el más cercano arriba), luego sin fecha, y al final los que ya pasaron. */
export const porCercania = (a: AdminEvento, b: AdminEvento): number => {
  const x = diasPara(a.fecha);
  const y = diasPara(b.fecha);
  const grupo = (n: number | null) => (n === null ? 1 : n < 0 ? 2 : 0);
  if (grupo(x) !== grupo(y)) return grupo(x) - grupo(y);
  if (x === null || y === null) return 0;
  return x < 0 ? y - x : x - y;
};

const plano = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const coincide = (e: AdminEvento, q: string): boolean => {
  const texto = plano([e.nombre, e.slug, e.id_invitacion, e.lugar, e.cliente?.nombre].filter(Boolean).join(' '));
  return plano(q).split(/\s+/).filter(Boolean).every(p => texto.includes(p));
};
