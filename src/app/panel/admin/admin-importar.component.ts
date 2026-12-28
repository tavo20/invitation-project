import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from './admin.service';
import { AdminImportable } from './admin.models';
import { fechaCorta, plantillaNombre } from './admin.util';

@Component({
  selector: 'app-admin-importar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './admin.scss',
  template: `
    <a class="volver" routerLink="/panel/admin/eventos">← Eventos</a>
    <h1>Importar anteriores</h1>
    <p class="nada estrecho">Invitaciones hechas antes del panel. Al importar una queda en Eventos como pagada, sin cobro nuevo, y su cliente también la ve en su panel. La invitación no cambia.</p>
    <p class="err" *ngIf="error" role="alert">{{ error }} <button type="button" class="quitar" *ngIf="!lista" (click)="cargar()">Intentar de nuevo</button></p>
    <p class="bien" *ngIf="hecho as h" role="status">{{ h.nombre }} ya está en Eventos. <a class="quitar" [routerLink]="['/panel/admin/eventos', h.id]">Abrir</a></p>
    <p class="vacio" *ngIf="!lista && !error" aria-busy="true">Cargando…</p>
    <p class="vacio" *ngIf="lista && !lista.length">No quedan invitaciones por importar.</p>
    <ul class="filas" *ngIf="lista?.length">
      <li class="fila imp" *ngFor="let i of lista">
        <span class="t">{{ i.nombre }}<small>{{ i.cliente || 'Sin cliente' }} · <a [href]="'/' + i.slug" target="_blank" rel="noopener">/{{ i.slug }} ↗</a></small></span>
        <span class="c">{{ i.fecha ? fecha(i.fecha) : 'Sin fecha' }}<small>Creada el {{ fecha(i.createdAt) }}</small></span>
        <span class="c">{{ plantilla(i.plantilla) }}<small>{{ i.activa ? i.respuestas + (i.respuestas === 1 ? ' grupo de invitados' : ' grupos de invitados') : 'Inactiva' }}</small></span>
        <button type="button" class="ghost" [disabled]="!!ocupado || !i.cliente" (click)="importar(i)" [attr.aria-label]="'Importar ' + i.nombre">{{ ocupado === i.id_invitacion ? 'Importando…' : 'Importar' }}</button>
      </li>
    </ul>
  `,
})
export class AdminImportarComponent implements OnInit {
  private readonly admin = inject(AdminService);
  readonly fecha = fechaCorta;
  readonly plantilla = plantillaNombre;
  lista: AdminImportable[] | null = null;
  error = '';
  ocupado = '';
  hecho: { id: string; nombre: string } | null = null;

  ngOnInit(): void {
    this.cargar();
  }

  async cargar(): Promise<void> {
    this.error = '';
    try {
      this.lista = await this.admin.importables();
    } catch (e) {
      this.error = (e as Error).message;
    }
  }

  async importar(i: AdminImportable): Promise<void> {
    if (this.ocupado) return;
    this.ocupado = i.id_invitacion;
    this.error = '';
    this.hecho = null;
    try {
      const e = await this.admin.importar(i.id_invitacion);
      this.hecho = { id: e._id, nombre: e.nombre };
      this.lista = this.lista!.filter(x => x !== i);
    } catch (err) {
      this.error = (err as Error).message;
    } finally {
      this.ocupado = '';
    }
  }
}
