import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

/**
 * "Tu mesa" dentro de la invitación. Lo muestra cada plantilla cuando el invitado confirmó y ya tiene mesa.
 * Cada plantilla le da su estilo con las variables --tm-* sobre <app-tu-mesa>.
 */
@Component({
  selector: 'app-tu-mesa',
  standalone: true,
  imports: [NgIf],
  template: `
    <section class="tu-mesa" aria-label="Tu mesa">
      <p class="tu-mesa__titulo">Tu mesa</p>
      <p class="tu-mesa__nombre">{{ nombre }}</p>
      <p class="tu-mesa__para" *ngIf="para">{{ para }}</p>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .tu-mesa { box-sizing: border-box; width: 100%; padding: 44px 24px; text-align: center; color: var(--tm-color, inherit); }
    p { margin: 0; overflow-wrap: anywhere; }
    .tu-mesa__titulo {
      font: var(--tm-titulo, 600 1.15rem/1.3 'Cormorant Garamond', serif);
      letter-spacing: var(--tm-espacio, .18em);
      text-transform: var(--tm-caja, uppercase);
    }
    .tu-mesa__nombre {
      width: fit-content; max-width: min(100%, 340px); box-sizing: border-box;
      margin: 16px auto 0; padding: 14px 32px;
      border: 1px solid var(--tm-linea, currentColor);
      background: var(--tm-fondo, transparent);
      font: 600 clamp(1.7rem, 7vw, 2.2rem)/1.15 var(--tm-letra, 'Cormorant Garamond', serif);
      font-variant-numeric: var(--tm-cifras, normal);
    }
    .tu-mesa__para { margin-top: 14px; font: 400 1.1rem/1.4 var(--tm-letra, 'Cormorant Garamond', serif); }
  `],
})
export class TuMesaComponent {
  nombre = '';
  /** Nombre de la mesa como lo escribieron los novios; si es solo un número se lee "Mesa 7". */
  @Input({ required: true }) set mesa(v: string) {
    const t = String(v ?? '').trim();
    this.nombre = /^\d+$/.test(t) ? `Mesa ${t}` : t;
  }
  /** A quién corresponde: quien confirma por varios grupos sabe de cuál es la mesa. */
  @Input() para = '';
}
