import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PlanEvento } from '../panel.models';
import { AdminService } from './admin.service';
import { AdminClienteDetalle } from './admin.models';
import { plata, sumaPrecio } from './admin.util';

export const ACCESO_LABEL = { sin: 'Sin acceso', temporal: 'No ha entrado', activo: 'Con acceso' } as const;

@Component({
  selector: 'app-admin-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './admin.scss',
  template: `
    <div class="titulo"><h1>Clientes</h1><a class="ghost" routerLink="/panel/admin/clientes/nuevo">Agregar cliente</a></div>
    <section class="vacio" *ngIf="error" role="alert"><p>{{ error }}</p><button type="button" class="btn" (click)="cargar()">Intentar de nuevo</button></section>
    <p class="vacio" *ngIf="!error && !clientes" aria-busy="true">Cargando…</p>
    <ul class="filas" *ngIf="clientes?.length">
      <li *ngFor="let c of clientes">
        <a class="fila cli" [routerLink]="['/panel/admin/clientes', c._id]">
          <span class="t">{{ c.marca || c.nombre }}<small>{{ c.email || 'Sin correo' }}</small></span>
          <span class="c">{{ c.eventos }} {{ c.eventos === 1 ? 'evento' : 'eventos' }}<small *ngIf="debe(c) as d">Debe {{ plata(d) }}</small></span>
          <span class="c">{{ c.active ? acceso[c.acceso] : 'Cuenta inactiva' }}<small *ngIf="c.marcaBlanca">Marca blanca</small></span>
          <span class="c">{{ especial(c) ? 'Precios especiales' : 'Precios generales' }}</span>
        </a>
      </li>
    </ul>
  `,
})
export class AdminClientesComponent implements OnInit {
  private readonly admin = inject(AdminService);
  readonly plata = plata;
  readonly acceso = ACCESO_LABEL;
  clientes: AdminClienteDetalle[] | null = null;
  error = '';

  ngOnInit(): void {
    this.cargar();
  }

  async cargar(): Promise<void> {
    this.error = '';
    try {
      this.clientes = (await this.admin.catalogo()).clientes;
    } catch (e) {
      this.error = (e as Error).message;
    }
  }

  debe(c: AdminClienteDetalle): number {
    return sumaPrecio((this.admin.eventos() || []).filter(e => e.cliente?._id === c._id && e.cobro.estado === 'pendiente'));
  }

  especial(c: AdminClienteDetalle): boolean {
    return (Object.keys(c.especiales) as PlanEvento[]).some(k => typeof c.especiales[k] === 'number');
  }
}
