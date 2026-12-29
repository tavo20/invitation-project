import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ActualizarEvento, PanelApiResponse, PanelLinks, PlanEvento } from '../panel.models';
import { AdminCatalogo, AdminCliente, AdminClienteDetalle, AdminCuenta, AdminEvento, AdminEventoDetalle, AdminImportable, AdminSesion, CambioCobro, DatosCliente, LinkRenovable, NuevaVenta } from './admin.models';

const STORAGE_KEY = 'invitapp_admin_session';

/** Sesión y datos de /panel/admin. Es una sesión distinta a la de los clientes del panel. */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly PANEL = `${environment.apiUrl}api/panel`;
  private readonly API = `${this.PANEL}/admin`;
  private sesion: AdminSesion | null = this.leer();

  readonly cuenta = signal<AdminCuenta | null>(this.sesion?.admin || null);
  /** Todos los eventos: las tres pantallas trabajan sobre esta lista. */
  readonly eventos = signal<AdminEvento[] | null>(null);
  readonly error = signal('');
  /** Clientes que tienen al menos un evento, para los filtros. */
  readonly clientes = computed<AdminCliente[]>(() => {
    const m = new Map<string, AdminCliente>();
    (this.eventos() || []).forEach(e => e.cliente && m.set(e.cliente._id, e.cliente));
    return [...m.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  });

  // ===== Sesión =====

  get conSesion(): boolean {
    return !!this.sesion?.token;
  }

  async ingresar(email: string, password: string): Promise<AdminCuenta> {
    return this.guardar(await this.pedir<AdminSesion>('POST', '/auth/login', { email: email.trim(), password }));
  }

  async cambiarClave(currentPassword: string, newPassword: string): Promise<AdminCuenta> {
    return this.guardar(await this.pedir<AdminSesion>('PUT', '/auth/password', { currentPassword, newPassword }));
  }

  salir(): void {
    this.sesion = null;
    this.cuenta.set(null);
    this.eventos.set(null);
    this.error.set('');
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* nada */ }
    this.router.navigate(['/panel/admin/ingresar']);
  }

  // ===== Eventos =====

  async cargar(): Promise<void> {
    this.error.set('');
    try {
      this.eventos.set((await this.pedir<{ eventos: AdminEvento[] }>('GET', '/eventos')).eventos);
    } catch (e) {
      this.error.set((e as Error).message);
    }
  }

  async evento(id: string): Promise<AdminEventoDetalle> {
    return this.pedir<AdminEventoDetalle>('GET', `/eventos/${encodeURIComponent(id)}`);
  }

  async guardarDatos(id: string, body: ActualizarEvento & { igualarFecha?: boolean }): Promise<AdminEventoDetalle> {
    const e = await this.pedir<AdminEventoDetalle>('PUT', `/eventos/${encodeURIComponent(id)}`, body);
    this.refrescar(id, e);
    return e;
  }

  async guardarCobro(id: string, body: CambioCobro): Promise<Pick<AdminEvento, 'cobro' | 'limitePago'>> {
    const { cobro, limitePago } = await this.pedir<AdminEvento>('PUT', `/eventos/${encodeURIComponent(id)}/cobro`, body);
    this.refrescar(id, { cobro, limitePago });
    return { cobro, limitePago };
  }

  async cambiarDireccion(e: AdminEvento, slug: string): Promise<void> {
    await this.pedir('PUT', `/eventos/${encodeURIComponent(e.id_invitacion)}/direccion`, { slug });
    this.refrescar(e._id, { slug });
  }

  async activarFotosMusica(e: AdminEvento, body: CambioCobro): Promise<void> {
    const r = await this.pedir<AdminEvento>('POST', `/eventos/${encodeURIComponent(e.id_invitacion)}/experiencia`, body);
    this.refrescar(e._id, { modulos: r.modulos, cobro: r.cobro, limitePago: r.limitePago });
  }

  async renovarLink(e: AdminEvento, tipo: LinkRenovable): Promise<Partial<PanelLinks>> {
    if (tipo === 'novios') {
      const r = await this.pedir<{ link: string }>('POST', `/novios/${encodeURIComponent(e.id_invitacion)}/link`, {});
      return { novios: r.link };
    }
    return (await this.pedir<{ links: PanelLinks }>('POST', `/eventos/${encodeURIComponent(e._id)}/links/${tipo}/renovar`, {})).links;
  }

  async crearVenta(body: NuevaVenta): Promise<AdminEventoDetalle> {
    const e = await this.pedir<AdminEventoDetalle>('POST', '/eventos', body);
    this.eventos.update(l => l && [e, ...l]);
    return e;
  }

  importables(): Promise<AdminImportable[]> {
    return this.pedir<AdminImportable[]>('GET', '/importables');
  }

  async importar(idInvitacion: string): Promise<AdminEvento> {
    const e = await this.pedir<AdminEvento>('POST', `/importar/${encodeURIComponent(idInvitacion)}`, {});
    this.eventos.update(l => l && [e, ...l]);
    return e;
  }

  // ===== Clientes =====

  /** Clientes, plantillas y precios generales. */
  catalogo(): Promise<AdminCatalogo> {
    return this.pedir<AdminCatalogo>('GET', '/clientes');
  }

  guardarCliente(id: string | null, body: DatosCliente): Promise<AdminClienteDetalle> {
    return id
      ? this.pedir('PUT', `/clientes/${encodeURIComponent(id)}`, body)
      : this.pedir('POST', '/clientes', body);
  }

  /** Sube el logo tal cual (sin comprimir, para no perder la transparencia) y devuelve su link. */
  async subirLogo(file: File): Promise<string> {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('El logo debe ser PNG, JPG o WebP');
    if (file.size > 2 * 1024 * 1024) throw new Error('El logo debe pesar máximo 2 MB');
    const u = await this.pedir<{ uploadUrl: string; publicUrl: string }>('POST', '/clientes/logo-url', { contentType: file.type, size: file.size });
    try {
      await lastValueFrom(this.http.put(u.uploadUrl, file, { headers: { 'Content-Type': file.type } }));
    } catch {
      throw new Error('No pudimos subir el logo. Intenta de nuevo');
    }
    return u.publicUrl;
  }

  async guardarPrecios(id: string, body: Record<PlanEvento, number | null>): Promise<void> {
    await this.pedir('PUT', `/clientes/${encodeURIComponent(id)}/precios`, body);
  }

  async marcaBlanca(id: string, activa: boolean): Promise<void> {
    await this.pedir('PUT', `/clientes/${encodeURIComponent(id)}/marca-blanca`, { activa });
  }

  /** Crea o reinicia el acceso del cliente a su panel. La contraseña es temporal: la cambia al entrar. */
  async darAcceso(id: string, email: string, password: string): Promise<void> {
    await this.pedir('POST', `/auth/credentials/${encodeURIComponent(id)}`, { email, password }, this.PANEL);
  }

  // ===== Utilidades =====

  private refrescar(id: string, cambio: Partial<AdminEvento>): void {
    this.eventos.update(l => l && l.map(e => (e._id === id ? { ...e, ...cambio } : e)));
  }

  private async pedir<T>(metodo: string, ruta: string, body?: unknown, base = this.API): Promise<T> {
    const token = this.sesion?.token;
    try {
      const res = await lastValueFrom(
        this.http.request<PanelApiResponse<T>>(metodo, base + ruta, {
          body,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }),
      );
      if (!res?.success) throw new Error(res?.message || 'Algo salió mal, intenta de nuevo');
      return res.data;
    } catch (err) {
      if (!(err instanceof HttpErrorResponse)) throw err;
      if (err.status === 401 && token) this.salir();
      if (err.status === 0) throw new Error('No hay conexión. Revisa tu internet e intenta de nuevo');
      if (err.status === 429) throw new Error('Demasiados intentos. Espera unos minutos e intenta de nuevo');
      throw new Error(err.error?.message || 'Algo salió mal, intenta de nuevo');
    }
  }

  private guardar(s: AdminSesion): AdminCuenta {
    this.sesion = s;
    this.cuenta.set(s.admin);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* la sesión dura lo que la pestaña */ }
    return s.admin;
  }

  private leer(): AdminSesion | null {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
  }
}
