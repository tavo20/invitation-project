import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

/** La invitación que va dentro de la columna lleva esta marca en su dirección. */
const MARCA = 'movil';
/** Pantallas anchas y altas: un celular acostado no entra aquí. */
export const PANTALLA_ANCHA = '(min-width: 600px) and (min-height: 500px)';

export const dentroDelMarco = (): boolean => window.self !== window.top && new URLSearchParams(location.search).has(MARCA);

/** En computador la invitación se abre dentro de una columna tipo celular. */
export const enComputador: CanMatchFn = () => window.self === window.top && matchMedia(PANTALLA_ANCHA).matches;

/** Links viejos: invitapp.art/?n=<invitación>. */
export const enComputadorConNombre: CanMatchFn = (ruta, partes) =>
  !!inject(Router).getCurrentNavigation()?.extractedUrl.queryParamMap.get('n') && enComputador(ruta, partes) === true;

export const direccionParaElMarco = (): string => {
  const u = new URL(location.href);
  u.searchParams.set(MARCA, '1');
  return u.href;
};

/** Dentro de la columna: los links se abren en la página completa y no se ve la barra de desplazamiento. */
export const prepararMarco = (): void => {
  if (!dentroDelMarco()) return;
  document.documentElement.classList.add('en-marco');
  const base = document.querySelector('base');
  if (base) base.target = '_top';
};
