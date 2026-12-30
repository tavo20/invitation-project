import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { enComputador, enComputadorConNombre } from './shared/marco-movil/en-computador';

/** En computador, las invitaciones se ven en una columna tipo celular. Cada ruta de invitación va antes con este marco. */
const marcoMovil = () => import('./shared/marco-movil/marco-movil.component').then(m => m.MarcoMovilComponent);

export const routes: Routes = [
    { path: '', pathMatch: 'full', canMatch: [enComputadorConNombre], loadComponent: marcoMovil },
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'showcase/:cliente',
        loadComponent: () =>
            import('./showcase/showcase.component')
                .then(m => m.ShowcaseComponent)
    },
    {
        path: 'invitation/confirmation/:id/:confirmationId',
        loadComponent: () =>
            import('./confirmation/confirmation.component')
                .then(m => m.ConfirmationComponent)
    },
    {
        path: 'invitation/confirmation/:id',
        loadComponent: () =>
            import('./confirmation/confirmation.component')
                .then(m => m.ConfirmationComponent)
    },
    {
        path: 'invitation/mesas/:id',
        loadComponent: () =>
            import('./confirmation/mesas/mesas.component')
                .then(m => m.MesasComponent)
    },
    {
        path: 'invitation/confirmations/list/:id',
        loadComponent: () =>
            import('./confirmation/confirmations-list/confirmations-list.component')
                .then(m => m.ConfirmationsListComponent)
    },
    {
        path: 'invitation/delivery/:id',
        loadComponent: () =>
            import('./invitation-delivery/invitation-delivery.component')
                .then(m => m.InvitationDeliveryComponent)
    },
    {
        path: 'invitation/ticket/:id/:confirmationId',
        loadComponent: () =>
            import('./ticket/ticket.component')
                .then(m => m.TicketComponent)
    },
    // ===== Editor de la invitación para el cliente (link con token) =====
    {
        path: 'invitation/editar/:id',
        loadComponent: () =>
            import('./editor/invitation-editor.component')
                .then(m => m.InvitationEditorComponent)
    },
    {
        path: 'invitation/vista-previa',
        loadComponent: () =>
            import('./editor/preview-frame.component')
                .then(m => m.PreviewFrameComponent)
    },
    // ===== Galería de fotos y videos del evento =====
    {
        path: 'invitation/galeria/:id/admin',
        loadComponent: () =>
            import('./galeria/admin/galeria-admin.component')
                .then(m => m.GaleriaAdminComponent)
    },
    {
        path: 'invitation/galeria/:id',
        loadComponent: () =>
            import('./galeria/guest/galeria-guest.component')
                .then(m => m.GaleriaGuestComponent)
    },
    // ===== Music / Party Queue =====
    {
        path: 'dj',
        loadChildren: () =>
            import('./music/music.routes').then(m => m.musicRoutes)
    },
    {
        path: 'fiesta/:code',
        loadComponent: () =>
            import('./music/guest/guest-view/guest-view.component')
                .then(m => m.GuestViewComponent)
    },
    // ===== Fin Music =====
    { path: 'baby', canMatch: [enComputador], loadComponent: marcoMovil },
    {
        path: 'baby',
        loadComponent: () =>
            import('./plantillas/baby/baby.component')
                .then(m => m.BabyComponent)
    },
    { path: 'verde-oliva', canMatch: [enComputador], loadComponent: marcoMovil },
    {
        path: 'verde-oliva',
        loadComponent: () =>
            import('./plantillas/verde-oliva/verde-oliva.component')
                .then(m => m.VerdeOlivaComponent)
    },
    // ===== Panel de clientes (rutas en panel/panel.routes.ts) =====
    {
        path: 'panel',
        loadChildren: () => import('./panel/panel.routes').then(m => m.panelRoutes)
    },
    // ===== Landing de InvitApp (en revisión antes de pasarla a la raíz) =====
    {
        path: 'landing',
        loadComponent: () =>
            import('./landing/landing.component')
                .then(m => m.LandingComponent)
    },
    { path: ':slug', canMatch: [enComputador], loadComponent: marcoMovil },
    {
        path: ':slug',
        component: HomeComponent
    },
    { path: ':slug/:confirmationId', canMatch: [enComputador], loadComponent: marcoMovil },
    {
        path: ':slug/:confirmationId',
        component: HomeComponent
    },
    {
        path: 'Gustavo-Gissel',
        loadComponent: () =>
            import('./plantillas/gustavo-gissel/gustavo-gissel.component')
                .then(m => m.GustavoGisselComponent)
    },
    {
        path: 'Laura-Juan',
        loadComponent: () =>
            import('./plantillas/laura-juan/laura-juan.component')
                .then(m => m.LauraJuanComponent)
    },
    {
        path: 'Azul-Gris-Colores',
        loadComponent: () =>
            import('./plantillas/azul-gris-colores/azul-gris-colores.component')
                .then(m => m.AzulGrisColoresComponent)
    },
    {
        path: 'Mis-XV',
        loadComponent: () =>
            import('./plantillas/xv-elegante/xv-elegante.component')
                .then(m => m.XvEleganteComponent)
    },
    {
        path: 'Mis-XV-Carmesi',
        loadComponent: () =>
            import('./plantillas/xv-carmesi/xv-carmesi.component')
                .then(m => m.XvCarmesiComponent)
    },
    {
        path: 'Mis-XV-Deluxe-Black',
        loadComponent: () =>
            import('./plantillas/xv-deluxe-black/xv-deluxe-black.component')
                .then(m => m.XvDeluxeBlackComponent)
    },
    {
        path: 'Aquarelle ',
        loadComponent: () =>
            import('./plantillas/aquarelle/aquarelle.component')
                .then(m => m.AquarelleComponent)
    },
    {
        path: 'Sobre-Amanecer',
        loadComponent: () =>
            import('./plantillas/sobre-amanecer/sobre-amanecer.component')
                .then(m => m.SobreAmanecerComponent)
    },
    {
        path: 'Mis-XV-Lila',
        loadComponent: () =>
            import('./plantillas/xv-lila/xv-lila.component')
                .then(m => m.XvLilaComponent)
    }

];
