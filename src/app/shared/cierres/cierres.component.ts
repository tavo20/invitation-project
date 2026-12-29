import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type Cierre = 'confirmaciones' | 'musica' | 'fotos' | 'invitacion' | 'album';
/** Último día abierto de cada cosa. Lo calcula el back con la fecha del evento; null si nada se cierra. */
export type Cierres = Partial<Record<Cierre, { hasta: string; cerrado: boolean }>>;

const NOMBRES: [Cierre, string][] = [
  ['confirmaciones', 'Confirmar asistencia'],
  ['musica', 'Pedir canciones'],
  ['fotos', 'Subir fotos'],
  ['invitacion', 'Ver la invitación'],
  ['album', 'Ver y descargar el álbum'],
];
const dia = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' });
const corto = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Bogota' });
export const diaCierre = (f?: string | null): string => (f ? dia.format(new Date(f)) : '');

/** Lista de hasta cuándo está abierta cada cosa. Toma los colores y la letra de la pantalla donde se pone. */
@Component({
  selector: 'app-cierres',
  standalone: true,
  imports: [CommonModule],
  template: `
    <dl>
      <div *ngFor="let f of filas" [class.cerrado]="f.cerrado">
        <dt>{{ f.nombre }}</dt><dd>{{ f.cerrado ? 'Cerró el' : 'Hasta el' }} {{ f.hasta }}</dd>
      </div>
    </dl>
  `,
  styles: [`
    :host { display: block; }
    dl { margin: 0; }
    div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 16px; padding: 10px 0; border-top: 1px solid rgba(255, 255, 255, .09); font-size: 14px; line-height: 1.4; }
    div:first-child { border-top: 0; }
    dt, dd { margin: 0; }
    dd { font-variant-numeric: tabular-nums; }
    .cerrado { opacity: .62; }
  `],
})
export class CierresComponent {
  filas: { nombre: string; hasta: string; cerrado: boolean }[] = [];

  @Input({ required: true }) set cierres(c: Cierres) {
    this.filas = NOMBRES.filter(([k]) => c[k]).map(([k, nombre]) => ({ nombre, hasta: corto.format(new Date(c[k]!.hasta)).replace(/ de /g, ' '), cerrado: c[k]!.cerrado }));
  }
}
