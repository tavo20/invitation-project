import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EstadoCobro, PanelLinks, PanelPlantilla } from '../panel.models';
import { guardarLlave } from '../../shared/evento-access/evento-access';
import { CierresComponent } from '../../shared/cierres/cierres.component';
import { textoLimite } from '../limite-pago';
import { AdminService } from './admin.service';
import { AdminEventoDetalle, LinkRenovable } from './admin.models';
import { AdminMensajeComponent } from './admin-mensaje.component';
import { mensajeNovios } from './admin.mensajes';
import { COBRO_LABEL, PLAN_LABEL, PRECIOS_DIRECTOS, cuentaDias, fechaCorta, fechaHora, plantillaNombre, plata } from './admin.util';

interface FilaLink {
  key: keyof PanelLinks;
  titulo: string;
  /** Solo los privados se pueden renovar. */
  renovar?: LinkRenovable;
  /** Página privada para uso del admin: solo se abre, no se copia. */
  interno?: boolean;
}

const LINKS: FilaLink[] = [
  { key: 'invitacion', titulo: 'Invitación' },
  { key: 'novios', titulo: 'Link de los novios (delivery)', renovar: 'novios' },
  { key: 'listaConfirmaciones', titulo: 'Lista de confirmaciones', interno: true },
  { key: 'mesas', titulo: 'Mesas', interno: true },
  { key: 'editarInvitacion', titulo: 'Editor', renovar: 'editor' },
  { key: 'confirmacion', titulo: 'Confirmar asistencia' },
  { key: 'galeria', titulo: 'Álbum de fotos' },
  { key: 'galeriaAdmin', titulo: 'Administrar álbum', renovar: 'galeriaAdmin' },
  { key: 'musica', titulo: 'Pedir canciones' },
  { key: 'dj', titulo: 'DJ', renovar: 'dj' },
];
const EXTRAS = [
  { dias: 0, texto: 'Sin tiempo extra' }, { dias: 30, texto: '1 mes más' }, { dias: 90, texto: '3 meses más' },
  { dias: 180, texto: '6 meses más' }, { dias: 365, texto: '1 año más' }, { dias: 730, texto: '2 años más' },
];
const dos = (n: number) => String(n).padStart(2, '0');

type Zona = 'cobro' | 'datos' | 'direccion' | 'plan' | 'links' | 'cierres';

@Component({
  selector: 'app-admin-evento',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AdminMensajeComponent, CierresComponent],
  styleUrl: './admin.scss',
  templateUrl: './admin-evento.component.html',
})
export class AdminEventoComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') || '';
  /** Viene de Nueva venta: muestra primero el mensaje para enviar. */
  readonly nueva = !!history.state?.nueva;
  readonly plata = plata;
  readonly fecha = fechaCorta;
  readonly fechaHora = fechaHora;
  readonly limite = textoLimite;
  readonly dias = cuentaDias;
  readonly plantilla = plantillaNombre;
  readonly plan = PLAN_LABEL;
  readonly nombreCobro = COBRO_LABEL;
  readonly estados: EstadoCobro[] = ['pendiente', 'pagado', 'cortesia'];

  ev: AdminEventoDetalle | null = null;
  errorCarga = '';

  ocupado: Zona | '' = '';
  aviso: { zona: Zona; texto: string; mal: boolean } | null = null;

  fCobro = { estado: 'pendiente' as EstadoCobro, precio: 0 as number | null, promocion: '', nota: '' };
  fDatos = { nombre: '', fecha: '', hora: '', lugar: '' };
  fSlug = '';
  fExtra = 0;
  readonly extras = EXTRAS;
  fPlan = { precio: null as number | null, promocion: '', plantilla: '' };
  plantillas: PanelPlantilla[] = [];

  copiado = '';
  porRenovar: LinkRenovable | '' = '';

  ngOnInit(): void {
    this.cargar();
  }

  async cargar(): Promise<void> {
    this.errorCarga = '';
    try {
      this.poner(await this.admin.evento(this.id));
      void this.prepararPlan();
    } catch (e) {
      this.errorCarga = (e as Error).message;
    }
  }

  get links(): FilaLink[] {
    return LINKS.filter(l => this.ev!.links[l.key] !== undefined);
  }

  get mensaje(): string {
    return mensajeNovios(this.ev!);
  }

  corto(u: string): string {
    return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\?(token|k)=.*/, '?$1=•••');
  }

  /** Las páginas internas abren con la llave de los novios, que queda en este navegador y nunca va en el link. */
  darAcceso(l: FilaLink): void {
    const llave = l.interno && this.ev!.links.novios ? new URL(this.ev!.links.novios).searchParams.get('k') : null;
    if (llave) guardarLlave(this.ev!.id_invitacion, llave);
  }

  destino(l: FilaLink): string {
    const u = this.ev!.links[l.key] as string;
    // Mismo dominio donde se guardó la llave
    return l.interno ? new URL(u).pathname : u;
  }

  async copiar(l: FilaLink): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.ev!.links[l.key] as string);
      this.copiado = l.key;
      setTimeout(() => (this.copiado = ''), 1800);
    } catch {
      this.aviso = { zona: 'links', texto: 'El navegador no dejó copiar. Abre el link y cópialo desde la barra.', mal: true };
    }
  }

  guardarCobro(): void {
    const { estado, precio, promocion, nota } = this.fCobro;
    if (precio === null || precio < 0) return this.malo('cobro', 'Escribe un precio válido');
    this.hacer('cobro', 'Cobro guardado', async () => {
      Object.assign(this.ev!, await this.admin.guardarCobro(this.id, { estado, precio, promocion, nota }));
    });
  }

  guardarDatos(): void {
    const { nombre, fecha, hora, lugar } = this.fDatos;
    if (nombre.trim().length < 3) return this.malo('datos', 'Escribe el nombre del evento');
    this.hacer('datos', 'Datos guardados', async () => {
      const f = fecha ? new Date(`${fecha}T${hora || '12:00'}`).toISOString() : null;
      this.ponerDatos(await this.admin.guardarDatos(this.id, { nombre, lugar, fecha: f }));
    });
  }

  /** La invitación manda: su fecha pasa al panel. */
  usarFecha(fecha: string): void {
    this.hacer('datos', 'Fecha actualizada', async () => this.ponerDatos(await this.admin.guardarDatos(this.id, { fecha })));
  }

  /** El panel manda: su fecha pasa a la invitación. */
  igualarFecha(): void {
    this.hacer('datos', 'La invitación ya tiene la fecha del panel', async () =>
      this.ponerDatos(await this.admin.guardarDatos(this.id, { igualarFecha: true })));
  }

  archivar(si: boolean): void {
    this.hacer('datos', si ? 'Evento archivado' : 'Evento restaurado', async () => {
      this.ev!.estado = (await this.admin.guardarDatos(this.id, { estado: si ? 'archivado' : 'activo' })).estado;
    });
  }

  guardarExtra(): void {
    this.hacer('cierres', 'Cierres actualizados', async () => this.ponerDatos(await this.admin.guardarDatos(this.id, { diasExtra: +this.fExtra })));
  }

  guardarDireccion(): void {
    const slug = this.fSlug.trim().toLowerCase();
    this.hacer('direccion', 'Dirección cambiada', async () => {
      await this.admin.cambiarDireccion(this.ev!, slug);
      await this.recargar();
      this.fSlug = this.ev!.slug || '';
    });
  }

  get completo(): boolean {
    const m = this.ev!.modulos;
    return m.invitacion && m.galeria && m.musica;
  }

  /** Lo que faltaría por cobrar con el precio total escrito. */
  get faltaria(): number {
    return Math.max(0, (this.fPlan.precio || 0) - (this.ev!.cobro.abonado || 0));
  }

  /** Total sugerido: lo acordado más la diferencia entre los dos planes en los precios de ese cliente. */
  private async prepararPlan(): Promise<void> {
    const e = this.ev!;
    if (this.completo) return;
    try {
      const k = await this.admin.catalogo();
      const c = k.clientes.find(x => x._id === e.cliente?._id);
      const precios = c?.directa ? PRECIOS_DIRECTOS : c?.precios || k.precios;
      const actual = precios[e.cobro.plan];
      const base = e.cobro.estado === 'cortesia' ? 0 : e.cobro.precio;
      this.fPlan.precio = actual === null || precios.completa === null ? null : base + Math.max(0, precios.completa - actual);
      this.plantillas = k.plantillas;
      this.fPlan.plantilla = k.plantillas[0]?.key || '';
    } catch (err) {
      this.malo('plan', (err as Error).message);
    }
  }

  subirPlan(): void {
    const { precio, promocion, plantilla } = this.fPlan;
    if (precio === null || precio < 0) return this.malo('plan', 'Escribe el precio total del evento');
    const conInvitacion = this.ev!.modulos.invitacion;
    const [a = '', b = ''] = this.ev!.nombre.split('&').map(x => x.trim());
    this.hacer('plan', 'El evento ya está en plan Completa', async () => {
      this.poner(await this.admin.subirPlan(this.id, { precio, promocion, ...(conInvitacion ? {} : { plantilla, nombres: { a, b } }) }));
    });
  }

  renovar(l: FilaLink): void {
    this.hacer('links', `${l.titulo}: link nuevo listo. El anterior ya no funciona.`, async () => {
      this.ev!.links = { ...this.ev!.links, ...(await this.admin.renovarLink(this.ev!, l.renovar!)) };
      this.porRenovar = '';
    });
  }

  // ===== Utilidades =====

  private async recargar(): Promise<void> {
    this.ev = await this.admin.evento(this.id);
  }

  private poner(e: AdminEventoDetalle): void {
    this.ponerDatos(e);
    this.ponerCobro();
    this.fSlug = e.slug || '';
  }

  private ponerCobro(): void {
    const c = this.ev!.cobro;
    this.fCobro = { estado: c.estado, precio: c.precio, promocion: c.promocion || '', nota: c.nota || '' };
  }

  private ponerDatos(e: AdminEventoDetalle): void {
    this.ev = e;
    this.fExtra = e.diasExtra || 0;
    const d = e.fecha ? new Date(e.fecha) : null;
    this.fDatos = {
      nombre: e.nombre,
      lugar: e.lugar || '',
      fecha: d ? `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}` : '',
      hora: d ? `${dos(d.getHours())}:${dos(d.getMinutes())}` : '',
    };
  }

  private malo(zona: Zona, texto: string): void {
    this.aviso = { zona, texto, mal: true };
  }

  private async hacer(zona: Zona, listo: string, f: () => Promise<void>): Promise<void> {
    if (this.ocupado) return;
    this.ocupado = zona;
    this.aviso = null;
    try {
      await f();
      this.aviso = { zona, texto: listo, mal: false };
    } catch (e) {
      this.malo(zona, (e as Error).message);
    } finally {
      this.ocupado = '';
    }
  }
}
