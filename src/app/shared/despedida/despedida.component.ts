import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface Cerrada {
  nombre: string;
  tipo: string;
  fecha: string;
  /** El evento tiene álbum y todavía se puede ver. */
  album: boolean;
}

const fecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' });

/** Lo que ven los invitados cuando la invitación ya cerró. */
@Component({
  selector: 'app-despedida',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <main>
      <img class="rama arriba" src="assets/entradas/olivo.webp" alt="">
      <img class="rama abajo" src="assets/entradas/olivo.webp" alt="">
      <section>
        <p class="dia">{{ dia }}</p>
        <h1 [style.--letras]="letras">
          <ng-container *ngFor="let n of nombres; let i = index"><span class="y" *ngIf="i">&amp;</span><span>{{ n }}</span></ng-container>
        </h1>
        <i class="linea" aria-hidden="true"></i>
        <h2>{{ varios ? 'Gracias por acompañarnos' : 'Gracias por acompañarme' }}</h2>
        <p class="texto">{{ varios ? 'Nuestro' : 'Mi' }} día fue inolvidable porque estuviste ahí.</p>
        <a *ngIf="cerrada.album" [routerLink]="['/invitation/galeria', id]">Ver el álbum de fotos</a>
      </section>
    </main>
  `,
  styleUrl: './despedida.component.scss',
})
export class DespedidaComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) cerrada!: Cerrada;

  get dia(): string {
    return fecha.format(new Date(this.cerrada.fecha));
  }

  get nombres(): string[] {
    return this.cerrada.nombre.split('&').map(n => n.trim()).filter(Boolean);
  }

  get varios(): boolean {
    return this.cerrada.tipo === 'boda' || this.nombres.length > 1;
  }

  /** Con el nombre más largo se calcula el tamaño de la letra. */
  get letras(): number {
    return Math.max(6, ...this.nombres.map(n => n.length));
  }
}
