import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminService } from './admin.service';

/** Sin sesión de administrador, o con la contraseña temporal, vuelve a /panel/admin/ingresar. */
export const adminGuard: CanActivateFn = () => {
  const admin = inject(AdminService);
  return admin.conSesion && !admin.cuenta()?.mustChangePassword
    ? true
    : inject(Router).createUrlTree(['/panel/admin/ingresar']);
};
