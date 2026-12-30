import { Component, ElementRef, HostListener, OnDestroy, ViewChild, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { direccionParaElMarco } from './en-computador';

/**
 * Computador: muestra la invitación en una columna con medidas de celular. Va en un iframe para que las medidas de
 * pantalla (vw, svh, position: fixed, media queries) de cualquier plantilla y de su entrada sean las de la columna.
 */
@Component({
  selector: 'app-marco-movil',
  standalone: true,
  template: `<iframe #marco [src]="src" title="Invitación" allow="autoplay; fullscreen; clipboard-write; web-share" (load)="cargo()"></iframe>`,
  styles: [`
    :host { display: block; height: 100vh; height: 100dvh; overflow: hidden; background: #e6e5e5; transition: background-color .9s ease; }
    iframe { display: block; width: min(100%, 480px); height: 100%; margin: 0 auto; border: 0; box-shadow: 0 0 60px rgba(0, 0, 0, .22); }
  `],
})
export class MarcoMovilComponent implements OnDestroy {
  @ViewChild('marco') marco!: ElementRef<HTMLIFrameElement>;
  readonly src = inject(DomSanitizer).bypassSecurityTrustResourceUrl(direccionParaElMarco());
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private reloj?: ReturnType<typeof setInterval>;

  cargo(): void {
    this.marco.nativeElement.contentWindow?.focus(); // para bajar con el teclado sin tener que hacer clic
    clearInterval(this.reloj);
    this.reloj = setInterval(() => this.pintarLados(), 500);
  }

  ngOnDestroy(): void {
    clearInterval(this.reloj);
  }

  /** La rueda del mouse sobre los lados también mueve la invitación. */
  @HostListener('wheel', ['$event'])
  alRodar(e: WheelEvent): void {
    const w = this.marco.nativeElement.contentWindow;
    if (!w || e.ctrlKey || w.document.body?.style.overflow === 'hidden') return;
    w.scrollBy({ top: e.deltaY * (e.deltaMode ? 32 : 1), behavior: 'instant' });
  }

  /** Los lados toman el color de fondo de lo que se ve arriba (la entrada, la portada o el tono), un poco más oscuro y cálido. */
  private pintarLados(): void {
    const w = this.marco.nativeElement.contentWindow;
    if (!w || w.scrollY > 0) return;
    for (const el of w.document.elementsFromPoint(3, w.innerHeight / 2)) {
      if (el === w.document.body || el === w.document.documentElement) return;
      const color = w.getComputedStyle(el).backgroundColor;
      if (/^rgb\(/.test(color)) {
        this.host.style.backgroundColor = `color-mix(in srgb, ${color} 88%, #2a1c10)`;
        return;
      }
    }
  }
}
