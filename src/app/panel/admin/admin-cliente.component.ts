import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PlanEvento } from '../panel.models';
import { AdminService } from './admin.service';
import { AdminClienteDetalle } from './admin.models';
import { AdminMensajeComponent } from './admin-mensaje.component';
import { claveTemporal, mensajeAcceso } from './admin.mensajes';
import { PLAN_LABEL, plata } from './admin.util';

type Zona = 'datos' | 'precios' | 'marca' | 'acceso';

@Component({
  selector: 'app-admin-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AdminMensajeComponent],
  styleUrl: './admin.scss',
  template: `
    <a class="volver" routerLink="/panel/admin/clientes">← Clientes</a>
    <section class="vacio" *ngIf="errorCarga" role="alert"><p>{{ errorCarga }}</p><button type="button" class="btn" (click)="cargar()">Intentar de nuevo</button></section>
    <p class="vacio" *ngIf="cargando" aria-busy="true">Cargando…</p>

    <ng-template #av let-zona>
      <p *ngIf="aviso?.zona === zona" [class.err]="aviso!.mal" [class.bien]="!aviso!.mal" [attr.role]="aviso!.mal ? 'alert' : 'status'">{{ aviso!.texto }}</p>
    </ng-template>

    <ng-container *ngIf="!cargando && !errorCarga">
      <h1>{{ c ? c.marca || c.nombre : 'Agregar cliente' }}</h1>
      <section class="dos">
        <form class="caja" (ngSubmit)="guardarDatos()" novalidate>
          <h2>Datos</h2>
          <label for="cl-nombre">Nombre</label>
          <input id="cl-nombre" name="nombre" maxlength="80" [(ngModel)]="f.nombre">
          <label for="cl-marca">Marca (como la ven sus clientes)</label>
          <input id="cl-marca" name="marca" maxlength="80" [(ngModel)]="f.marca">
          <label for="cl-tel">WhatsApp</label>
          <input id="cl-tel" name="tel" type="tel" maxlength="30" [(ngModel)]="f.telefono">
          <label for="cl-slug">Dirección de su ingreso: invitapp.art/panel/ingresar/</label>
          <input id="cl-slug" name="slug" maxlength="60" autocapitalize="none" spellcheck="false" [(ngModel)]="f.slug">
          <label for="cl-img">Logo (PNG, JPG o WebP, máximo 2 MB)</label>
          <img class="logo" *ngIf="f.img" [src]="f.img" alt="Logo actual">
          <input id="cl-img" type="file" accept="image/png,image/jpeg,image/webp" [disabled]="!!ocupado" (change)="subirLogo($event)">
          <button type="button" class="quitar" *ngIf="f.img" [disabled]="!!ocupado" (click)="ponerLogo('')">Quitar logo</button>
          <label class="check" *ngIf="c"><input type="checkbox" name="active" [(ngModel)]="f.active"> Cuenta activa</label>
          <ng-container *ngTemplateOutlet="av; context: { $implicit: 'datos' }"></ng-container>
          <button type="submit" class="btn" [disabled]="!!ocupado">{{ ocupado === 'datos' ? 'Guardando…' : c ? 'Guardar datos' : 'Agregar cliente' }}</button>
        </form>

        <div *ngIf="c">
          <form class="caja" (ngSubmit)="guardarPrecios()" novalidate>
            <h2>Precios</h2>
            <p class="nada">Déjalo vacío para usar el precio general. Aplica a sus eventos nuevos; los ya creados no cambian.</p>
            <ng-container *ngFor="let p of planes">
              <label [for]="'cl-' + p">{{ plan[p] }} (general: {{ plata(generales[p]) }})</label>
              <input [id]="'cl-' + p" [name]="p" type="number" min="0" step="1000" inputmode="numeric" [(ngModel)]="fp[p]">
            </ng-container>
            <ng-container *ngTemplateOutlet="av; context: { $implicit: 'precios' }"></ng-container>
            <button type="submit" class="btn" [disabled]="!!ocupado">{{ ocupado === 'precios' ? 'Guardando…' : 'Guardar precios' }}</button>
          </form>

          <section class="caja">
            <h2>Marca blanca</h2>
            <p class="nada">{{ c.marcaBlanca ? 'Activa: su panel y sus novios ven su marca, no InvitApp.' : 'Apagada: su panel y sus novios ven InvitApp.' }}</p>
            <p class="nada" *ngIf="!c.img">No tiene logo, así que se mostraría solo el nombre.</p>
            <ng-container *ngTemplateOutlet="av; context: { $implicit: 'marca' }"></ng-container>
            <div class="acc sube"><button type="button" class="ghost" (click)="cambiarMarca()" [disabled]="!!ocupado">{{ c.marcaBlanca ? 'Apagar marca blanca' : 'Activar marca blanca' }}</button></div>
          </section>

          <form class="caja" (ngSubmit)="darAcceso()" novalidate>
            <h2>Acceso a su panel</h2>
            <p class="nada">{{ textoAcceso }}</p>
            <label for="cl-email">Correo para ingresar</label>
            <input id="cl-email" name="email" type="email" autocomplete="off" [(ngModel)]="email">
            <ng-container *ngTemplateOutlet="av; context: { $implicit: 'acceso' }"></ng-container>
            <button type="submit" class="btn" *ngIf="!confirma" [disabled]="!!ocupado">{{ c.acceso === 'sin' ? 'Crear acceso' : 'Nueva contraseña temporal' }}</button>
            <div class="acc" *ngIf="confirma">
              <span class="seguro">Su contraseña actual dejará de funcionar y se cerrará su sesión.</span>
              <button type="button" class="ghost" (click)="confirma = false" [disabled]="!!ocupado">Cancelar</button>
              <button type="submit" class="btn" [disabled]="!!ocupado">{{ ocupado === 'acceso' ? 'Creando…' : 'Sí, cambiar' }}</button>
            </div>
          </form>
          <app-admin-mensaje *ngIf="mensaje" titulo="Mensaje con su acceso (solo se muestra ahora)" [texto]="mensaje" [abierto]="true"></app-admin-mensaje>
        </div>
      </section>
    </ng-container>
  `,
})
export class AdminClienteComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly router = inject(Router);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') || '';
  readonly plata = plata;
  readonly plan = PLAN_LABEL;
  readonly planes: PlanEvento[] = ['invitacion', 'fiesta', 'completa'];

  c: AdminClienteDetalle | null = null;
  generales = {} as Record<PlanEvento, number>;
  cargando = false;
  errorCarga = '';
  ocupado: Zona | '' = '';
  aviso: { zona: Zona; texto: string; mal: boolean } | null = null;

  f = { nombre: '', marca: '', telefono: '', slug: '', img: '', active: true };
  fp: Record<PlanEvento, number | null> = { invitacion: null, fiesta: null, completa: null };
  email = '';
  confirma = false;
  mensaje = '';

  ngOnInit(): void {
    if (this.id !== 'nuevo') this.cargar();
  }

  async cargar(): Promise<void> {
    this.cargando = true;
    this.errorCarga = '';
    try {
      const k = await this.admin.catalogo();
      const c = k.clientes.find(x => x._id === this.id);
      if (!c) throw new Error('No encontramos este cliente');
      this.generales = k.precios;
      this.poner(c);
      this.fp = { ...c.especiales };
      this.email = c.email;
    } catch (e) {
      this.errorCarga = (e as Error).message;
    } finally {
      this.cargando = false;
    }
  }

  get textoAcceso(): string {
    if (this.c!.acceso === 'activo') return 'Ya entra a su panel con su propia contraseña.';
    if (this.c!.acceso === 'temporal') return 'Tiene una contraseña temporal y aún no la ha cambiado.';
    return 'No tiene acceso. En ventas directas no hace falta: los novios usan su link.';
  }

  guardarDatos(): void {
    this.hacer('datos', 'Datos guardados', async () => {
      const c = await this.admin.guardarCliente(this.c?._id || null, this.f);
      if (!this.c) {
        await this.router.navigate(['/panel/admin/clientes']);
        await this.router.navigate(['/panel/admin/clientes', c._id]);
        return;
      }
      this.poner(c);
    });
  }

  subirLogo(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.hacer('datos', this.c ? 'Logo guardado' : 'Logo listo. Falta agregar el cliente.', async () => {
      input.value = '';
      await this.fijarLogo(await this.admin.subirLogo(file));
    });
  }

  ponerLogo(img: string): void {
    this.hacer('datos', 'Logo quitado', () => this.fijarLogo(img));
  }

  /** Guarda solo el logo: lo demás que esté escribiendo en el formulario no se toca. */
  private async fijarLogo(img: string): Promise<void> {
    if (this.c) this.c.img = (await this.admin.guardarCliente(this.c._id, { img })).img;
    this.f.img = img;
  }

  guardarPrecios(): void {
    if (this.planes.some(p => this.fp[p] !== null && this.fp[p]! < 0)) {
      this.aviso = { zona: 'precios', texto: 'Los precios no pueden ser negativos', mal: true };
      return;
    }
    this.hacer('precios', 'Precios guardados', () => this.admin.guardarPrecios(this.c!._id, this.fp));
  }

  cambiarMarca(): void {
    const activa = !this.c!.marcaBlanca;
    this.hacer('marca', activa ? 'Marca blanca activada' : 'Marca blanca apagada', async () => {
      await this.admin.marcaBlanca(this.c!._id, activa);
      this.c!.marcaBlanca = activa;
    });
  }

  darAcceso(): void {
    if (this.c!.acceso !== 'sin' && !this.confirma) {
      this.confirma = true;
      return;
    }
    this.hacer('acceso', 'Acceso listo. Envíale el mensaje de abajo.', async () => {
      const clave = claveTemporal();
      const email = this.email.trim().toLowerCase();
      await this.admin.darAcceso(this.c!._id, email, clave);
      this.c = { ...this.c!, email, acceso: 'temporal' };
      this.mensaje = mensajeAcceso(this.c, email, clave);
      this.confirma = false;
    });
  }

  private poner(c: AdminClienteDetalle): void {
    this.c = c;
    this.f = { nombre: c.nombre, marca: c.marca, telefono: c.telefono, slug: c.slug, img: c.img, active: c.active };
  }

  private async hacer(zona: Zona, listo: string, f: () => Promise<void>): Promise<void> {
    if (this.ocupado) return;
    this.ocupado = zona;
    this.aviso = null;
    try {
      await f();
      this.aviso = { zona, texto: listo, mal: false };
    } catch (e) {
      this.aviso = { zona, texto: (e as Error).message, mal: true };
    } finally {
      this.ocupado = '';
    }
  }
}
