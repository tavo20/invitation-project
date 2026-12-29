import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ENTRADAS, EntradaConfig } from './entrada.config';

/** Pantalla que tapa la invitación hasta que el invitado la toca. Cada plantilla tiene su escena. */
@Component({
  selector: 'app-entrada',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entrada.component.html',
  styleUrl: './entrada.component.scss',
})
export class EntradaComponent implements OnInit, OnDestroy {
  @Input() plantilla = '';
  @Input() datos: any = {};

  estado: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  config!: EntradaConfig;
  nombres: string[] = [];
  readonly tablillas = Array.from({ length: 15 }, (_, i) => i);
  /** Estrellas: x, y, radio y demora del parpadeo, en el lienzo de 390 × 844. */
  readonly estrellas = Array.from({ length: 90 }, (_, i) => [(i * 137.5 + 23) % 390, (i * i * 31 + i * 71) % 844, 0.5 + ((i * 7) % 10) / 9, (i * 13) % 40 / 10]);
  /** Constelación en forma de corazón alrededor de la luna. */
  private readonly curva = Array.from({ length: 72 }, (_, i) => {
    const t = (i / 72) * 2 * Math.PI;
    return [195 + 9.6 * 16 * Math.sin(t) ** 3, 300 - 9.6 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
  });
  readonly corazon = this.curva.filter((_, i) => i % 6 === 0);
  readonly trazo = 'M' + this.curva.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
  private espera?: ReturnType<typeof setTimeout>;

  get iniciales(): string[] {
    return this.nombres.map(n => (n[0] || '').toUpperCase()).filter(Boolean);
  }

  /** Con el nombre más largo los estilos calculan el tamaño de la letra. */
  get letras(): number {
    return Math.max(6, ...this.nombres.map(n => n.length));
  }

  ngOnInit(): void {
    this.config = ENTRADAS[this.plantilla];
    this.nombres = this.config.nombres(this.datos || {}).filter(Boolean);
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    clearTimeout(this.espera);
    document.body.style.overflow = '';
  }

  abrir(): void {
    if (this.estado !== 'cerrada') return;
    this.estado = 'abriendo';
    // El toque del invitado es lo que permite que el celular reproduzca la canción
    // (si la plantilla ya la puso a sonar con ese mismo toque, otro clic la apagaría)
    const sonando = Array.from(document.querySelectorAll('audio')).some(a => !a.paused);
    if (!sonando && document.querySelector('audio')) document.querySelector<HTMLElement>(this.config.musica)?.click();
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.espera = setTimeout(() => {
      this.estado = 'fuera';
      document.body.style.overflow = '';
    }, quieto ? 300 : this.config.ms);
  }
}
