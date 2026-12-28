import { Routes } from '@angular/router';
import { adminGuard } from './admin.guard';

/** /panel/admin: solo para administrar InvitApp. */
export const adminRoutes: Routes = [
  {
    path: 'ingresar',
    title: 'Ingresar · Administrador',
    loadComponent: () => import('./admin-ingresar.component').then(m => m.AdminIngresarComponent),
  },
  {
    path: '',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin-shell.component').then(m => m.AdminShellComponent),
    children: [
      { path: '', pathMatch: 'full', title: 'Resumen · Administrador', loadComponent: () => import('./admin-resumen.component').then(m => m.AdminResumenComponent) },
      { path: 'eventos', title: 'Eventos · Administrador', loadComponent: () => import('./admin-eventos.component').then(m => m.AdminEventosComponent) },
      { path: 'eventos/:id', title: 'Evento · Administrador', loadComponent: () => import('./admin-evento.component').then(m => m.AdminEventoComponent) },
      { path: 'venta', title: 'Nueva venta · Administrador', loadComponent: () => import('./admin-venta.component').then(m => m.AdminVentaComponent) },
      { path: 'importar', title: 'Importar · Administrador', loadComponent: () => import('./admin-importar.component').then(m => m.AdminImportarComponent) },
      { path: 'clientes', title: 'Clientes · Administrador', loadComponent: () => import('./admin-clientes.component').then(m => m.AdminClientesComponent) },
      { path: 'clientes/:id', title: 'Cliente · Administrador', loadComponent: () => import('./admin-cliente.component').then(m => m.AdminClienteComponent) },
      { path: 'cobros', title: 'Cobros · Administrador', loadComponent: () => import('./admin-cobros.component').then(m => m.AdminCobrosComponent) },
    ],
  },
];
