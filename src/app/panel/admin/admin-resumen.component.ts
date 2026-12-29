import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { diasLimite } from '../limite-pago';
import { AdminService } from './admin.service';
import { AdminEvento } from './admin.models';
import { cuentaDias, diasPara, fechaCorta, mesClave, plata, porCercania, sumaPagos, sumaSaldo, PLAN_LABEL } from './admin.util';

interface Alerta {
  e: AdminEvento;
  texto: string;
  grave: boolean;
}

@Component({
  selector: 'app-admin-resumen',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './admin.scss',
  template: `
    <h1>Resumen</h1>

    <section class="stats">
      <a class="stat" routerLink="/panel/admin/eventos">
        <span>Eventos próximos</span><b>{{ proximos().length }}</b><small>{{ en30() }} en los próximos 30 días</small>
      </a>
      <a class="stat warn" routerLink="/panel/admin/cobros" [queryParams]="{ mes: 'todos' }">
        <span>Por cobrar</span><b>{{ plata(porCobrar()) }}</b>
        <small>{{ pendientes().length }} {{ pendientes().length === 1 ? 'evento' : 'eventos' }}</small>
      </a>
      <div class="stat ok">
        <span>Cobrado este mes</span><b>{{ plata(cobradoMes()) }}</b><small>{{ plata(cobrado()) }} en total</small>
      </div>
      <div class="stat">
        <span>Invitados confirmados</span><b>{{ confirmados() }}</b><small>en eventos próximos</small>
      </div>
    </section>

    <section class="dos">
      <div class="caja">
        <h2>Por revisar <em *ngIf="alertas().length">{{ alertas().length }}</em></h2>
        <p class="nada" *ngIf="!alertas().length">Todo al día.</p>
        <ul class="lista">
          <li *ngFor="let a of alertas()">
            <a [routerLink]="['/panel/admin/eventos', a.e._id]">
              <span class="t">{{ a.e.nombre }}<small>{{ a.e.cliente?.nombre }}</small></span>
              <span class="aviso" [class.grave]="a.grave">{{ a.texto }}</span>
            </a>
          </li>
        </ul>
      </div>
      <div class="caja">
        <h2>Próximos eventos</h2>
        <p class="nada" *ngIf="!conFecha().length">No hay eventos con fecha próxima.</p>
        <ul class="lista">
          <li *ngFor="let e of conFecha()">
            <a [routerLink]="['/panel/admin/eventos', e._id]">
              <span class="t">{{ e.nombre }}<small>{{ fecha(e.fecha) }} · {{ e.cliente?.nombre }}</small></span>
              <span class="cuando">{{ dias(e.fecha) }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  `,
})
export class AdminResumenComponent {
  private readonly admin = inject(AdminService);
  readonly plata = plata;
  readonly fecha = fechaCorta;
  readonly dias = cuentaDias;

  private readonly todos = computed(() => this.admin.eventos() || []);
  private readonly activos = computed(() => this.todos().filter(e => e.estado === 'activo'));
  readonly proximos = computed(() => this.activos().filter(e => (diasPara(e.fecha) ?? 0) >= 0).sort(porCercania));
  readonly conFecha = computed(() => this.proximos().filter(e => e.fecha).slice(0, 6));
  readonly en30 = computed(() => this.proximos().filter(e => e.fecha && diasPara(e.fecha)! <= 30).length);
  readonly pendientes = computed(() => this.todos().filter(e => e.cobro.estado === 'pendiente'));
  readonly porCobrar = computed(() => sumaSaldo(this.todos()));
  readonly cobrado = computed(() => sumaPagos(this.todos()));
  readonly cobradoMes = computed(() => sumaPagos(this.todos(), mesClave(new Date().toISOString())));
  readonly confirmados = computed(() => this.proximos().reduce((t, e) => t + (e.confirmaciones?.confirmados || 0), 0));

  readonly alertas = computed<Alerta[]>(() => {
    const out: Alerta[] = [];
    for (const e of [...this.todos()].sort(porCercania)) {
      const d = diasPara(e.fecha);
      if (e.cobro.estado === 'pendiente' && d !== null && d < 0) out.push({ e, texto: 'Ya pasó y no está pago', grave: true });
      else {
        const l = diasLimite(e.limitePago);
        if (l !== null && l < 0) out.push({ e, texto: `Pago vencido hace ${-l} ${l === -1 ? 'día' : 'días'}`, grave: true });
        else if (l !== null && l <= 15) out.push({ e, texto: l === 0 ? 'El pago vence hoy' : `El pago vence en ${l} ${l === 1 ? 'día' : 'días'}`, grave: l === 0 });
      }
      if (e.estado !== 'activo') continue;
      const hace = diasPara(e.fechaCambiadaEn);
      const subio = diasPara(e.planSubidoEn);
      if (subio !== null && subio >= -14 && e.planAnterior) out.push({ e, texto: `Subió de ${PLAN_LABEL[e.planAnterior]} a Completa`, grave: false });
      if (hace !== null && hace >= -14) out.push({ e, texto: `Cambió la fecha: era ${fechaCorta(e.fechaAnterior)}`, grave: false });
      if (d === null) out.push({ e, texto: 'Le falta la fecha: no se cierra sola', grave: false });
      else if (d >= 0 && d <= 21 && e.modulos.invitacion && !e.confirmaciones?.confirmados) {
        out.push({ e, texto: `${cuentaDias(e.fecha)} y nadie ha confirmado`, grave: false });
      }
    }
    return out.sort((a, b) => Number(b.grave) - Number(a.grave));
  });
}
