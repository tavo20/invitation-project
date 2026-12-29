import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EstadoCobro } from '../panel.models';
import { textoLimite } from '../limite-pago';
import { AdminService } from './admin.service';
import { AdminEvento } from './admin.models';
import { COBRO_LABEL, PLAN_LABEL, fechaCorta, mesClave, mesNombre, plata, porCercania, sumaPrecio } from './admin.util';

@Component({
  selector: 'app-admin-cobros',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrl: './admin.scss',
  template: `
    <h1>Cobros</h1>
    <div class="filtros">
      <select aria-label="Cliente" [ngModel]="cliente()" (ngModelChange)="cliente.set($event)">
        <option value="">Todos los clientes</option>
        <option *ngFor="let c of clientes()" [value]="c._id">{{ c.nombre }}</option>
      </select>
      <select aria-label="Mes" [ngModel]="mes()" (ngModelChange)="elegirMes($event)">
        <option value="">Todos los meses</option>
        <optgroup label="Mes del evento">
          <option *ngFor="let m of meses()" [value]="'e:' + m">{{ mesNombre(m) }}</option>
        </optgroup>
        <optgroup label="Mes en que pagaron" *ngIf="mesesPago().length">
          <option *ngFor="let m of mesesPago()" [value]="'p:' + m">Pagado en {{ mesNombre(m) | lowercase }}</option>
        </optgroup>
      </select>
    </div>

    <section class="stats tres">
      <div class="stat warn"><span>Por cobrar</span><b>{{ plata(total('pendiente')) }}</b><small>{{ de('pendiente').length }} eventos</small></div>
      <div class="stat ok"><span>Cobrado</span><b>{{ plata(total('pagado')) }}</b><small>{{ de('pagado').length }} eventos</small></div>
      <div class="stat"><span>Cortesías</span><b>{{ de('cortesia').length }}</b><small>sin cobro</small></div>
    </section>

    <section class="caja" *ngIf="deudores().length">
      <h2>Quién debe</h2>
      <ul class="lista">
        <li *ngFor="let d of deudores()">
          <button type="button" (click)="cliente.set(d.id); estado.set('pendiente')">
            <span class="t">{{ d.nombre }}<small>{{ d.n }} {{ d.n === 1 ? 'evento' : 'eventos' }}</small></span>
            <span class="debe">{{ plata(d.debe) }}</span>
          </button>
        </li>
      </ul>
    </section>

    <nav class="tabs" aria-label="Estado del cobro">
      <button type="button" *ngFor="let s of estados" [class.on]="estado() === s" [attr.aria-pressed]="estado() === s" (click)="estado.set(s)">
        {{ nombre[s] }} <span>{{ de(s).length }}</span>
      </button>
    </nav>
    <p class="err" *ngIf="error()" role="alert">{{ error() }}</p>
    <p class="hecho" *ngIf="hecho() as h" role="status">
      {{ h.e.nombre }}: {{ nombre[h.a] }}. <button type="button" (click)="cambiar(h.e, h.de, true)" [disabled]="!!guardando()">Deshacer</button>
    </p>

    <p class="vacio" *ngIf="!de(estado()).length">No hay cobros en esta lista.</p>
    <ul class="filas" *ngIf="de(estado()).length">
      <li class="fila cobro" *ngFor="let e of de(estado()); trackBy: id">
        <a class="t" [routerLink]="['/panel/admin/eventos', e._id]">{{ e.nombre }}<small>{{ e.cliente?.nombre }} · {{ fecha(e.fecha) }}</small></a>
        <span class="c">{{ plata(e.cobro.precio) }}<small>{{ plan[e.cobro.plan] }}<ng-container *ngIf="e.cobro.promocion"> · {{ e.cobro.promocion }}</ng-container></small></span>
        <span class="c nota"><ng-container *ngIf="e.cobro.pagadoEn">Pagado el {{ fecha(e.cobro.pagadoEn) }}</ng-container><ng-container *ngIf="e.limitePago">{{ limite(e.limitePago) }}</ng-container><small>{{ e.cobro.nota }}</small></span>
        <div class="seg" role="group" [attr.aria-label]="'Cobro de ' + e.nombre">
          <button type="button" *ngFor="let s of estados" [attr.data-e]="s" [class.on]="e.cobro.estado === s" [attr.aria-pressed]="e.cobro.estado === s"
                  [disabled]="!!guardando()" (click)="cambiar(e, s)">{{ nombre[s] }}</button>
        </div>
      </li>
    </ul>
  `,
})
export class AdminCobrosComponent {
  private readonly admin = inject(AdminService);
  readonly plata = plata;
  readonly fecha = fechaCorta;
  readonly limite = textoLimite;
  readonly mesNombre = mesNombre;
  readonly plan = PLAN_LABEL;
  readonly nombre = COBRO_LABEL;
  readonly estados: EstadoCobro[] = ['pendiente', 'pagado', 'cortesia'];
  readonly clientes = this.admin.clientes;

  readonly cliente = signal('');
  /** 'e:2027-01' = mes del evento · 'p:2026-12' = mes en que pagaron. */
  readonly mes = signal('');
  readonly estado = signal<EstadoCobro>('pendiente');
  readonly guardando = signal('');
  readonly error = signal('');
  readonly hecho = signal<{ e: AdminEvento; de: EstadoCobro; a: EstadoCobro } | null>(null);

  readonly meses = computed(() => [...new Set((this.admin.eventos() || []).map(e => mesClave(e.fecha)))].sort().reverse());
  readonly mesesPago = computed(() =>
    [...new Set((this.admin.eventos() || []).map(e => mesClave(e.cobro.pagadoEn)).filter(Boolean))].sort().reverse());
  private readonly enMes = computed(() => {
    const [tipo, m] = this.mes().split(':');
    const todos = this.admin.eventos() || [];
    return todos.filter(e => !tipo || mesClave(tipo === 'p' ? e.cobro.pagadoEn : e.fecha) === m).sort(porCercania);
  });
  private readonly base = computed(() => this.enMes().filter(e => !this.cliente() || e.cliente?._id === this.cliente()));

  /** Quién debe no depende del cliente elegido: sirve para saltar de uno a otro. */
  readonly deudores = computed(() => {
    const m = new Map<string, { id: string; nombre: string; n: number; debe: number }>();
    for (const e of this.enMes()) {
      if (e.cobro.estado !== 'pendiente' || !e.cliente) continue;
      const d = m.get(e.cliente._id) || { id: e.cliente._id, nombre: e.cliente.nombre, n: 0, debe: 0 };
      d.n += 1;
      d.debe += e.cobro.precio || 0;
      m.set(d.id, d);
    }
    return [...m.values()].sort((a, b) => b.debe - a.debe);
  });

  elegirMes(m: string): void {
    this.mes.set(m);
    if (m.startsWith('p:')) this.estado.set('pagado');
  }

  de(s: EstadoCobro): AdminEvento[] {
    return this.base().filter(e => e.cobro.estado === s);
  }
  total(s: EstadoCobro): number {
    return sumaPrecio(this.de(s));
  }

  async cambiar(e: AdminEvento, estado: EstadoCobro, deshacer = false): Promise<void> {
    if (this.guardando() || (!deshacer && e.cobro.estado === estado)) return;
    this.guardando.set(e._id);
    this.error.set('');
    this.hecho.set(null);
    try {
      await this.admin.guardarCobro(e._id, { estado });
      if (!deshacer) this.hecho.set({ e, de: e.cobro.estado, a: estado });
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.guardando.set('');
    }
  }
  id = (_: number, e: AdminEvento) => e._id;
}
