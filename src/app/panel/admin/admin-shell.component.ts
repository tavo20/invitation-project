import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ensurePanelFonts } from '../panel-fonts';
import { AdminService } from './admin.service';

/** Encabezado y menú del administrador. Carga los eventos una vez para todas las pantallas. */
@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  styleUrl: './admin.scss',
  host: { class: 'shell' },
  template: `
    <div class="wrap">
      <header class="top">
        <a class="brand" routerLink="/panel/admin">Invit<i>App</i><span>Admin</span></a>
        <nav aria-label="Administrador">
          <a routerLink="/panel/admin" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">Resumen</a>
          <a routerLink="/panel/admin/eventos" routerLinkActive="on" ariaCurrentWhenActive="page">Eventos</a>
          <a routerLink="/panel/admin/cobros" routerLinkActive="on" ariaCurrentWhenActive="page">Cobros</a>
          <a routerLink="/panel/admin/clientes" routerLinkActive="on" ariaCurrentWhenActive="page">Clientes</a>
        </nav>
        <a class="btn" routerLink="/panel/admin/venta">Nueva venta</a>
        <button type="button" class="ghost" (click)="admin.salir()">Salir</button>
      </header>
      <main>
        <section class="vacio" *ngIf="admin.error() as e" role="alert">
          <h2>No pudimos cargar los eventos</h2>
          <p>{{ e }}</p>
          <button type="button" class="btn" (click)="admin.cargar()">Intentar de nuevo</button>
        </section>
        <p class="vacio" *ngIf="!admin.error() && !admin.eventos()" aria-busy="true">Cargando…</p>
        <router-outlet *ngIf="admin.eventos()"></router-outlet>
      </main>
    </div>
  `,
})
export class AdminShellComponent implements OnInit {
  readonly admin = inject(AdminService);

  constructor() {
    ensurePanelFonts(inject(DOCUMENT));
  }

  ngOnInit(): void {
    this.admin.cargar();
  }
}
