import { Component, HostListener, OnDestroy, OnInit, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EDITABLE_TEMPLATES } from './template-schemas';

export const PREVIEW_MESSAGE = 'invitation-editor-preview';
export const PREVIEW_READY = 'invitation-editor-preview-ready';
export const PREVIEW_SCROLL = 'invitation-editor-preview-scroll';

/**
 * Vista previa del editor: /invitation/vista-previa, cargada dentro de un iframe.
 * Así la plantilla mide sus vw/vh y sus elementos fijos contra el "teléfono" y no contra la ventana.
 * Solo acepta mensajes de la misma app.
 */
@Component({
  selector: 'app-preview-frame',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="component"
      [ngComponentOutlet]="component"
      [ngComponentOutletInputs]="{ invitationData: data, confirmation: ejemplo }"
    ></ng-container>
  `,
})
export class PreviewFrameComponent implements OnInit, OnDestroy {
  component: Type<unknown> | null = null;
  data: Record<string, unknown> = {};
  /** Para que los novios vean cómo queda el bloque "Tu mesa". */
  readonly ejemplo = { mesa: { name: 'Mesa 7' }, para: 'Nombre del invitado' };

  private ajuste?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    // al llegar al final de la invitación, el scroll no pasa a la página del editor
    document.documentElement.style.overscrollBehavior = 'contain';
    window.parent?.postMessage({ type: PREVIEW_READY }, window.location.origin);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    if (event.origin !== window.location.origin) return;
    if (event.data?.type === PREVIEW_MESSAGE) {
      this.component = EDITABLE_TEMPLATES[event.data.template]?.component ?? null;
      this.data = event.data.data ?? {};
    } else if (event.data?.type === PREVIEW_SCROLL && typeof event.data.selector === 'string') {
      // después del render, por si la sección acaba de aparecer (toggle encendido)
      clearTimeout(this.ajuste);
      this.ajuste = setTimeout(() => this.irA(event.data.selector), 50);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.ajuste);
  }

  /** Si la persona mueve la vista previa, no se le corrige la posición. */
  @HostListener('window:wheel')
  @HostListener('window:touchstart')
  soltar(): void {
    clearTimeout(this.ajuste);
  }

  /** Con scrollTo y no con scrollIntoView, que también movería la página del editor. */
  private irA(selector: string, correcciones = 2): void {
    const el = document.querySelector(selector);
    if (!el) return;
    const falta = el.getBoundingClientRect().top;
    if (Math.abs(falta) > 2) window.scrollTo({ top: window.scrollY + falta, behavior: 'smooth' });
    // las fotos que cargan en el camino y las animaciones de entrada corren la sección
    if (correcciones) this.ajuste = setTimeout(() => this.irA(selector, correcciones - 1), 900);
  }
}
