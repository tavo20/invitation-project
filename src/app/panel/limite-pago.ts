const DIA = 86400000;
const corta = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' });
const inicio = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** Días que faltan para el límite de pago (negativo si ya venció). null si no aplica. */
export const diasLimite = (limite?: string | null): number | null =>
  limite ? Math.round((inicio(new Date(limite)) - inicio(new Date())) / DIA) : null;

export const textoLimite = (limite?: string | null): string => {
  const n = diasLimite(limite);
  if (n === null) return '';
  const dia = corta.format(new Date(limite!));
  if (n < 0) return `El pago venció el ${dia}`;
  return n === 0 ? 'El pago vence hoy' : `Pago hasta el ${dia}`;
};
