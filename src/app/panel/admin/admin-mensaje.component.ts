import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/** Mensaje listo para copiar o enviar por WhatsApp. */
@Component({
  selector: 'app-admin-mensaje',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './admin.scss',
  template: `
    <details class="caja" [open]="abierto">
      <summary>{{ titulo }}</summary>
      <p class="texto">{{ texto }}</p>
      <div class="acc">
        <button type="button" class="btn" (click)="copiar()">{{ copiado ? 'Copiado' : 'Copiar mensaje' }}</button>
        <a class="ghost" [href]="whatsapp" target="_blank" rel="noopener">Enviar por WhatsApp ↗</a>
      </div>
      <p class="err" *ngIf="fallo" role="alert">El navegador no dejó copiar. Selecciona el texto y cópialo.</p>
    </details>
  `,
})
export class AdminMensajeComponent {
  @Input({ required: true }) titulo = '';
  @Input({ required: true }) texto = '';
  @Input() abierto = false;
  copiado = false;
  fallo = false;

  get whatsapp(): string {
    return `https://wa.me/?text=${encodeURIComponent(this.texto)}`;
  }

  async copiar(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.texto);
      this.copiado = true;
      setTimeout(() => (this.copiado = false), 1800);
    } catch {
      this.fallo = true;
    }
  }
}
