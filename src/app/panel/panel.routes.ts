import { Routes } from '@angular/router';
import { panelGuard } from './panel.guard';

/** Rutas del panel de clientes: se cargan solo al entrar a /panel. */
export const panelRoutes: Routes = [
    {
        // Administrador de InvitApp: sesión propia, aparte de la de los clientes
        path: 'admin',
        loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes),
    },
    {
        path: 'ingresar',
        loadComponent: () => import('./ingresar/ingresar.component').then(m => m.IngresarComponent),
    },
    {
        // Ingreso con la marca del planner: /panel/ingresar/hilo-rojo
        path: 'ingresar/:marca',
        loadComponent: () => import('./ingresar/ingresar.component').then(m => m.IngresarComponent),
    },
    {
        // Demo pública: entra sin contraseña al panel de "Gustavo Wedding Planner"
        path: 'demo',
        loadComponent: () => import('./demo/panel-demo.component').then(m => m.PanelDemoComponent),
    },
    {
        path: 'eventos/nuevo',
        canActivate: [panelGuard],
        loadComponent: () => import('./nuevo/nuevo-evento.component').then(m => m.NuevoEventoComponent),
    },
    {
        path: 'eventos/:id',
        canActivate: [panelGuard],
        loadComponent: () => import('./detalle/evento-detalle.component').then(m => m.EventoDetalleComponent),
    },
    {
        path: '',
        pathMatch: 'full',
        canActivate: [panelGuard],
        loadComponent: () => import('./inicio/panel-inicio.component').then(m => m.PanelInicioComponent),
    },
];
