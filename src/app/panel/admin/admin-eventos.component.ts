import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminService } from './admin.service';
import { AdminEvento } from './admin.models';
import { COBRO_LABEL, PLAN_LABEL, coincide, cuentaDias, diasPara, fechaCorta, plantillaNombre, plata, porCercania } from './admin.util';

type Filtro = 'proximos' | 'pasados' | 'archivados' | 'todos';

const enFiltro = (e: AdminEvento, f: Filtro): boolean => {
  if (f === 'todos') return true;
  if (f === 'archivados') return e.estado === 'archivado';
  if (e.estado === 'archivado') return false;
  const paso = (diasPara(e.fecha) ?? 0) < 0;
  return f === 'pasados' ? paso : !paso;
};

@Component({
  selector: 'app-admin-eventos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrl: './admin.scss',
  template: `
    <div class="titulo"><h1>Eventos</h1><a class="ghost" routerLink="/panel/admin/importar">Importar anteriores</a></div>
    <div class="filtros">
      <input type="search" aria-label="Buscar evento" placeholder="Buscar por nombre, dirección o cliente"
             [ngModel]="q()" (ngModelChange)="q.set($event)">
      <select aria-label="Cliente" [ngModel]="cliente()" (ngModelChange)="cliente.set($event)">
        <option value="">Todos los clientes</option>
        <option *ngFor="let c of clientes()" [value]="c._id">{{ c.nombre }}</option>
      </select>
    </div>
    <nav class="tabs" aria-label="Filtrar eventos">
      <button type="button" *ngFor="let f of filtros" [class.on]="filtro() === f.k" [attr.aria-pressed]="filtro() === f.k" (click)="filtro.set(f.k)">
        {{ f.t }} <span>{{ cuantos(f.k) }}</span>
      </button>
    </nav>

    <p class="vacio" *ngIf="!visibles().length">No hay eventos con esos filtros.</p>
    <ul class="filas" *ngIf="visibles().length">
      <li *ngFor="let e of visibles(); trackBy: id">
        <a class="fila" [routerLink]="['/panel/admin/eventos', e._id]">
          <span class="t">{{ e.nombre }}<small>{{ e.cliente?.nombre || 'Sin cliente' }}<ng-container *ngIf="e.slug"> · /{{ e.slug }}</ng-container></small></span>
          <span class="c">{{ fecha(e.fecha) }}<small *ngIf="e.fecha">{{ dias(e.fecha) }}</small></span>
          <span class="c">{{ plan[e.cobro.plan] }}<small>{{ plantilla(e.plantilla) }}</small></span>
          <span class="c">
            <ng-container *ngIf="e.modulos.invitacion; else sinInv">{{ e.confirmaciones?.confirmados || 0 }} confirmados<small>{{ e.confirmaciones?.pendientes || 0 }} por confirmar</small></ng-container>
            <ng-template #sinInv>Sin invitación</ng-template>
          </span>
          <span class="c der"><i class="pago" [attr.data-e]="e.cobro.estado">{{ cobro[e.cobro.estado] }}</i><small>{{ plata(e.cobro.estado === 'pendiente' ? e.cobro.saldo : e.cobro.precio) }}</small></span>
        </a>
      </li>
    </ul>
  `,
})
export class AdminEventosComponent {
  private readonly admin = inject(AdminService);
  readonly plata = plata;
  readonly fecha = fechaCorta;
  readonly dias = cuentaDias;
  readonly plantilla = plantillaNombre;
  readonly plan = PLAN_LABEL;
  readonly cobro = COBRO_LABEL;
  readonly filtros: { k: Filtro; t: string }[] = [
    { k: 'proximos', t: 'Próximos' }, { k: 'pasados', t: 'Pasados' }, { k: 'archivados', t: 'Archivados' }, { k: 'todos', t: 'Todos' },
  ];

  readonly q = signal('');
  readonly cliente = signal('');
  readonly filtro = signal<Filtro>('proximos');

  readonly clientes = this.admin.clientes;
  private readonly encontrados = computed(() =>
    (this.admin.eventos() || []).filter(e => (!this.cliente() || e.cliente?._id === this.cliente()) && coincide(e, this.q())),
  );
  readonly visibles = computed(() => this.encontrados().filter(e => enFiltro(e, this.filtro())).sort(porCercania));

  cuantos(f: Filtro): number {
    return this.encontrados().filter(e => enFiltro(e, f)).length;
  }
  id = (_: number, e: AdminEvento) => e._id;
}
