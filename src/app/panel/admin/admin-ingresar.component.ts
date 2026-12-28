import { Component, inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ensurePanelFonts } from '../panel-fonts';
import { AdminService } from './admin.service';

const MIN = 10;

@Component({
  selector: 'app-admin-ingresar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: '../ingresar/ingresar.component.scss',
  template: `
    <main class="pi">
      <div class="pi-bg" aria-hidden="true"></div>
      <section class="pi-card">
        <header class="pi-head">
          <span class="brand">Invit<i>App</i></span>
          <span class="tag">Administrador</span>
        </header>

        <form *ngIf="!cambiar" (ngSubmit)="ingresar()" novalidate>
          <h1>Administra <i>InvitApp.</i></h1>
          <p class="lede">Eventos, cobros y links de todos tus clientes.</p>
          <label for="ad-email">Correo</label>
          <input id="ad-email" name="email" type="email" autocomplete="username" [(ngModel)]="email" [disabled]="cargando">
          <label for="ad-pass">Contraseña</label>
          <input id="ad-pass" name="password" type="password" autocomplete="current-password" [(ngModel)]="password" [disabled]="cargando">
          <p class="err" *ngIf="error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" [disabled]="cargando">{{ cargando ? 'Ingresando…' : 'Ingresar' }}</button>
        </form>

        <form *ngIf="cambiar" (ngSubmit)="guardarClave()" novalidate>
          <h1>Crea <i>tu contraseña.</i></h1>
          <p class="lede">Entraste con una temporal. La nueva debe tener al menos ${MIN} caracteres.</p>
          <label for="ad-temp">Contraseña temporal</label>
          <input id="ad-temp" name="temp" type="password" autocomplete="current-password" [(ngModel)]="password" [disabled]="cargando">
          <label for="ad-new">Nueva contraseña</label>
          <input id="ad-new" name="nueva" type="password" autocomplete="new-password" [(ngModel)]="nueva" [disabled]="cargando">
          <label for="ad-rep">Repite la nueva contraseña</label>
          <input id="ad-rep" name="repetir" type="password" autocomplete="new-password" [(ngModel)]="repetir" [disabled]="cargando">
          <p class="err" *ngIf="error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" [disabled]="cargando">{{ cargando ? 'Guardando…' : 'Guardar y entrar' }}</button>
          <button class="link" type="button" (click)="otraCuenta()">Usar otra cuenta</button>
        </form>
      </section>
    </main>
  `,
})
export class AdminIngresarComponent {
  private readonly admin = inject(AdminService);
  private readonly router = inject(Router);

  cambiar = false;
  cargando = false;
  error = '';
  email = '';
  password = '';
  nueva = '';
  repetir = '';

  constructor() {
    ensurePanelFonts(inject(DOCUMENT));
    if (!this.admin.conSesion) return;
    if (this.admin.cuenta()?.mustChangePassword) this.cambiar = true;
    else this.router.navigate(['/panel/admin']);
  }

  ingresar(): Promise<void> {
    if (!this.email.trim() || !this.password) return this.fallo('Escribe tu correo y tu contraseña');
    return this.intentar(async () => {
      if ((await this.admin.ingresar(this.email, this.password)).mustChangePassword) this.cambiar = true;
      else await this.router.navigate(['/panel/admin']);
    });
  }

  guardarClave(): Promise<void> {
    if (this.nueva.length < MIN) return this.fallo(`La nueva contraseña debe tener al menos ${MIN} caracteres`);
    if (this.nueva !== this.repetir) return this.fallo('Las contraseñas no coinciden');
    return this.intentar(async () => {
      await this.admin.cambiarClave(this.password, this.nueva);
      await this.router.navigate(['/panel/admin']);
    });
  }

  otraCuenta(): void {
    this.admin.salir();
    this.cambiar = false;
    this.password = this.nueva = this.repetir = this.error = '';
  }

  private async fallo(m: string): Promise<void> {
    this.error = m;
  }

  private async intentar(f: () => Promise<void>): Promise<void> {
    if (this.cargando) return;
    this.cargando = true;
    this.error = '';
    try {
      await f();
    } catch (e) {
      this.error = (e as Error).message;
    } finally {
      this.cargando = false;
    }
  }
}
