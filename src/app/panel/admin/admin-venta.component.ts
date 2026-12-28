import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EstadoCobro, PlanEvento, TipoEvento } from '../panel.models';
import { AdminService } from './admin.service';
import { AdminCatalogo } from './admin.models';
import { COBRO_LABEL, PLAN_LABEL } from './admin.util';

/** Precios de la landing para parejas. Fiesta no se vende ahí: el precio se escribe a mano. */
const PRECIOS_DIRECTOS: Record<PlanEvento, number | null> = { invitacion: 199000, fiesta: null, completa: 499000 };

const direccionDe = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/^-+|-+$/g, '');

@Component({
  selector: 'app-admin-venta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './admin.scss',
  template: `
    <h1>Nueva venta</h1>
    <section class="vacio" *ngIf="errorCarga" role="alert"><p>{{ errorCarga }}</p><button type="button" class="btn" (click)="cargar()">Intentar de nuevo</button></section>
    <p class="vacio" *ngIf="!k && !errorCarga" aria-busy="true">Cargando…</p>

    <form class="caja estrecho" *ngIf="k" (ngSubmit)="crear()" novalidate>
      <h2>El evento</h2>
      <div class="par">
        <div><label for="v-cliente">Vendido a</label>
          <select id="v-cliente" name="cliente" [(ngModel)]="v.clienteId" (ngModelChange)="sugerirPrecio()">
            <option *ngFor="let c of clientes" [value]="c._id">{{ c.directa ? 'Venta directa a los novios' : c.marca || c.nombre }}</option>
          </select></div>
        <div><label for="v-tipo">Tipo</label>
          <select id="v-tipo" name="tipo" [(ngModel)]="v.tipo" (ngModelChange)="armarNombre()">
            <option *ngFor="let t of tipos" [value]="t.k">{{ t.t }}</option>
          </select></div>
      </div>
      <div class="par">
        <div><label for="v-a">{{ v.tipo === 'boda' ? 'Nombre de uno' : 'Nombre' }}</label><input id="v-a" name="a" maxlength="40" [(ngModel)]="a" (ngModelChange)="armarNombre()"></div>
        <div *ngIf="v.tipo === 'boda'"><label for="v-b">Nombre del otro</label><input id="v-b" name="b" maxlength="40" [(ngModel)]="b" (ngModelChange)="armarNombre()"></div>
      </div>
      <label for="v-nombre">Nombre del evento</label>
      <input id="v-nombre" name="nombre" maxlength="80" [ngModel]="v.nombre" (ngModelChange)="ponerNombre($event)">
      <div class="tres-campos">
        <div><label for="v-fecha">Fecha</label><input id="v-fecha" name="fecha" type="date" [(ngModel)]="fecha"></div>
        <div><label for="v-hora">Hora</label><input id="v-hora" name="hora" type="time" [(ngModel)]="hora"></div>
        <div><label for="v-lugar">Lugar</label><input id="v-lugar" name="lugar" maxlength="120" [(ngModel)]="v.lugar"></div>
      </div>

      <label for="v-paquete">Paquete</label>
      <select id="v-paquete" name="paquete" [(ngModel)]="v.paquete" (ngModelChange)="sugerirPrecio()">
        <option value="invitacion">{{ plan.invitacion }}: invitación, confirmaciones y mesas</option>
        <option value="fiesta">{{ plan.fiesta }}: fotos y música</option>
        <option value="completa">{{ plan.completa }}: todo</option>
      </select>
      <ng-container *ngIf="v.paquete !== 'fiesta'">
        <label for="v-plantilla">Plantilla</label>
        <select id="v-plantilla" name="plantilla" [(ngModel)]="v.plantilla">
          <option value="" disabled>Elige una</option>
          <option *ngFor="let p of k.plantillas" [value]="p.key">{{ p.nombre }}</option>
        </select>
        <label for="v-dir">Dirección: invitapp.art/</label>
        <input id="v-dir" name="dir" maxlength="60" autocapitalize="none" spellcheck="false" [ngModel]="v.direccion" (ngModelChange)="v.direccion = $event; dirEditada = true">
      </ng-container>

      <div class="par">
        <div><label for="v-precio">Precio acordado (COP)</label><input id="v-precio" name="precio" type="number" min="0" step="1000" inputmode="numeric" [(ngModel)]="precio"></div>
        <div><label for="v-nota">Nota (opcional)</label><input id="v-nota" name="nota" maxlength="300" [(ngModel)]="v.nota"></div>
      </div>
      <div class="seg" role="group" aria-label="Estado del cobro">
        <button type="button" *ngFor="let s of estados" [attr.data-e]="s" [class.on]="v.estado === s" [attr.aria-pressed]="v.estado === s" (click)="v.estado = s">{{ cobro[s] }}</button>
      </div>

      <p class="err" *ngIf="error" role="alert">{{ error }}</p>
      <div><button type="submit" class="btn" [disabled]="creando">{{ creando ? 'Creando…' : 'Crear venta' }}</button></div>
    </form>
  `,
})
export class AdminVentaComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly router = inject(Router);
  readonly plan = PLAN_LABEL;
  readonly cobro = COBRO_LABEL;
  readonly estados: EstadoCobro[] = ['pendiente', 'pagado', 'cortesia'];
  readonly tipos: { k: TipoEvento; t: string }[] = [
    { k: 'boda', t: 'Boda' }, { k: 'xv', t: 'XV años' }, { k: 'cumpleanos', t: 'Cumpleaños' }, { k: 'bautizo', t: 'Bautizo' }, { k: 'otro', t: 'Otro' },
  ];

  k: AdminCatalogo | null = null;
  errorCarga = '';
  error = '';
  creando = false;

  v = {
    clienteId: '', tipo: 'boda' as TipoEvento, nombre: '', lugar: '', paquete: 'completa' as PlanEvento,
    plantilla: '', direccion: '', nota: '', estado: 'pendiente' as EstadoCobro,
  };
  a = '';
  b = '';
  fecha = '';
  hora = '';
  precio: number | null = null;
  dirEditada = false;
  private nombreEditado = false;

  ngOnInit(): void {
    this.cargar();
  }

  async cargar(): Promise<void> {
    this.errorCarga = '';
    try {
      const k = await this.admin.catalogo();
      this.k = k;
      this.v.clienteId = k.clientes.find(c => c.directa)?._id || '';
      this.sugerirPrecio();
    } catch (e) {
      this.errorCarga = (e as Error).message;
    }
  }

  get clientes() {
    return this.k!.clientes.filter(c => c.active).sort((x, y) => Number(y.directa) - Number(x.directa));
  }

  sugerirPrecio(): void {
    const c = this.k?.clientes.find(x => x._id === this.v.clienteId);
    this.precio = !c ? null : c.directa ? PRECIOS_DIRECTOS[this.v.paquete] : c.precios[this.v.paquete];
  }

  armarNombre(): void {
    if (this.nombreEditado) return;
    const [a, b] = [this.a.trim(), this.v.tipo === 'boda' ? this.b.trim() : ''];
    this.v.nombre = this.v.tipo === 'xv' && a ? `Mis XV · ${a}` : [a, b].filter(Boolean).join(' & ');
    this.armarDireccion();
  }

  ponerNombre(n: string): void {
    this.v.nombre = n;
    this.nombreEditado = !!n.trim();
    this.armarDireccion();
  }

  private armarDireccion(): void {
    if (!this.dirEditada) this.v.direccion = direccionDe(this.v.nombre);
  }

  async crear(): Promise<void> {
    if (this.creando) return;
    this.error = this.falta();
    if (this.error) return;
    this.creando = true;
    try {
      const e = await this.admin.crearVenta({
        ...this.v,
        nombres: { a: this.a.trim(), b: this.v.tipo === 'boda' ? this.b.trim() : '' },
        fecha: this.fecha ? new Date(`${this.fecha}T${this.hora || '12:00'}`).toISOString() : null,
        precio: this.precio!,
      });
      await this.router.navigate(['/panel/admin/eventos', e._id], { state: { nueva: true } });
    } catch (e) {
      this.error = (e as Error).message;
    } finally {
      this.creando = false;
    }
  }

  private falta(): string {
    if (!this.v.clienteId) return 'Elige a quién se le vendió';
    if (this.v.nombre.trim().length < 3) return 'Escribe los nombres o el nombre del evento';
    if (this.v.paquete !== 'fiesta' && !this.v.plantilla) return 'Elige una plantilla';
    if (this.precio === null || this.precio < 0) return 'Escribe el precio acordado';
    return '';
  }
}
