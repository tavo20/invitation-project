/** Confirmación hecha en este celular por el link general: así la invitación puede mostrarle su mesa. */
const KEY = (idInvitacion: string) => `invitapp_confirmacion_${idInvitacion}`;

export const recordarConfirmacion = (idInvitacion: string, idConfirmacion: string): void => {
  try { localStorage.setItem(KEY(idInvitacion), idConfirmacion); } catch { /* sin almacenamiento: no se recuerda */ }
};

export const confirmacionRecordada = (idInvitacion: string): string | null => {
  try { return localStorage.getItem(KEY(idInvitacion)); } catch { return null; }
};
