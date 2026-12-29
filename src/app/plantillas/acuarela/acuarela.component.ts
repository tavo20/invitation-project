import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type AcuarelaTono = 'azul' | 'lila' | 'rosa';

export interface AcuarelaMomento {
  time: string;
  label: string;
  icon: IconoBoda;
}

export interface AcuarelaData {
  palette: AcuarelaTono;
  names1: string;
  names2: string;
  heroText: string;
  showIntro: boolean;
  introTitle: string;
  introText: string;
  /** De aquí salen la cuenta regresiva, la fecha, el día de la semana y la hora de inicio. */
  weddingDate: string;
  endTime: string;
  heroImage: string;
  showCountdown: boolean;
  showMusic: boolean;
  audioSrc: string;
  audioName: string;
  showCeremony: boolean;
  ceremonyPlace: string;
  ceremonyTime: string;
  ceremonyAddress: string;
  ceremonyMapLink: string;
  showPlace: boolean;
  placeName: string;
  placeAddress: string;
  placeMapLink: string;
  detailImage: string;
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  showReserved: boolean;
  reservedText: string;
  /** Vacío: sale el del tono elegido. */
  reservedColors: string[];
  showGift: boolean;
  giftTitle: string;
  giftText: string;
  giftData: string;
  showGallery: boolean;
  galleryTitle: string;
  galleryImages: string[];
  showItinerary: boolean;
  itineraryTitle: string;
  itinerary: AcuarelaMomento[];
  showMesa: boolean;
  photoImage: string;
  confirmTitle: string;
  confirmText: string;
  confirmButton: string;
  confirmLink: string;
  isProduction: boolean;
}

const MAPA = 'https://maps.google.com/?q=La+Calera+Cundinamarca';

/** Ejemplo que se ve cuando la invitación no trae un campo (también lo usa el editor del cliente). */
export const ACUARELA_DEFAULT_DATA: AcuarelaData = {
  palette: 'azul',
  names1: 'Valentina',
  names2: '',
  heroText: 'Mis 15 años',
  showIntro: true,
  introTitle: 'Tienes una invitación',
  introText: 'Toca el sello para abrir',
  weddingDate: '2027-08-14T19:00:00',
  endTime: '3:00 a. m.',
  heroImage: 'assets/acuarela/portada.webp',
  showCountdown: true,
  showMusic: true,
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  showCeremony: false,
  ceremonyPlace: 'Parroquia San José',
  ceremonyTime: '5:00 p. m.',
  ceremonyAddress: 'Calle 5 # 3-20, La Calera',
  ceremonyMapLink: MAPA,
  showPlace: true,
  placeName: 'Salón Los Jardines',
  placeAddress: 'Calle 12 # 3-45, La Calera',
  placeMapLink: MAPA,
  detailImage: 'assets/acuarela/detalle.webp',
  showDressCode: true,
  dressTitle: 'Código de vestuario',
  dressText: 'Elegante',
  showReserved: true,
  reservedText: 'Color reservado para la quinceañera',
  reservedColors: [],
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftData: '',
  showGallery: true,
  galleryTitle: 'Mis momentos',
  galleryImages: [1, 2, 3].map(n => `assets/acuarela/foto-${n}.webp`),
  showItinerary: true,
  itineraryTitle: 'Itinerario',
  itinerary: [
    { time: '7:00 p. m.', label: 'Recepción', icon: 'copas' },
    { time: '7:30 p. m.', label: 'Fotos', icon: 'camara' },
    { time: '8:00 p. m.', label: 'Cóctel', icon: 'coctel' },
    { time: '9:00 p. m.', label: 'Cena', icon: 'cena' },
    { time: '10:00 p. m.', label: 'Torta', icon: 'torta' },
    { time: '10:30 p. m.', label: 'Fiesta', icon: 'fiesta' },
  ],
  showMesa: true,
  photoImage: 'assets/acuarela/cierre.webp',
  confirmTitle: '¡Los espero!',
  confirmText: 'Por favor confirma tu asistencia',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  isProduction: false,
};

/** Cada tono trae sus flores en assets/acuarela/*-<tono>.webp; los colores van en los estilos (.tono-*). */
export const ACUARELA_TONOS: Record<AcuarelaTono, { nombre: string; base: string; reservado: string }> = {
  azul: { nombre: 'Azul', base: '#52749c', reservado: '#a9cdf0' },
  lila: { nombre: 'Lila', base: '#77639c', reservado: '#c9b3ea' },
  rosa: { nombre: 'Rosa', base: '#a45a75', reservado: '#f2b8cb' },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
/** Lo que tarda el sobre en abrirse; va con los tiempos de .ac-intro en los estilos. */
const MS_SOBRE = 3500;

@Component({
  selector: 'app-acuarela',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './acuarela.component.html',
  styleUrl: './acuarela.component.scss',
})
export class AcuarelaComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<AcuarelaData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChild('carrete') carrete?: ElementRef<HTMLElement>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('panel') panel!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = ACUARELA_TONOS;
  readonly nombresTono = Object.keys(ACUARELA_TONOS) as AcuarelaTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: AcuarelaTono | null = null;
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };
  sonando = false;
  foto = 0;
  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  /** Pétalos que caen mientras el sobre está cerrado: posición, demora, duración y tamaño. */
  readonly caen = [[6, 0, 11, 15], [18, 5, 13, 11], [31, 2.5, 10, 17], [44, 7, 14, 12], [57, 1, 12, 14], [69, 4, 10, 18], [81, 8, 13, 12], [93, 3, 11, 16]];
  /** Pétalos que saltan al abrirlo: hacia dónde, giro y tamaño. */
  readonly saltan = Array.from({ length: 22 }, (_, i) => {
    const a = (-165 + i * 7.2) * Math.PI / 180;
    const r = 38 + (i * 17) % 34;
    return [Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r * 1.15), (i % 2 ? 1 : -1) * (160 + i * 13), 11 + (i * 5) % 11];
  });
  /** Con el botón de la cuenta regresiva a la vista no hace falta el flotante. */
  panelVisible = true;

  private pase?: ReturnType<typeof setInterval>;
  private espera?: ReturnType<typeof setTimeout>;
  private reloj?: ReturnType<typeof setInterval>;
  private readonly observer = new IntersectionObserver(
    entradas => entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      this.observer.unobserve(e.target);
    }),
    { threshold: 0.12 },
  );
  private readonly vigia = new IntersectionObserver(e => (this.panelVisible = e[e.length - 1].isIntersecting));

  get data(): AcuarelaData {
    return { ...ACUARELA_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): AcuarelaTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'azul';
  }

  pieza(nombre: 'esquina' | 'ramo' | 'corona'): string {
    return `assets/acuarela/${nombre}${this.tono === 'azul' ? '' : '-' + this.tono}.webp`;
  }

  get nombre(): string {
    return [this.data.names1, this.data.names2].map(n => (n || '').trim()).filter(Boolean).join(' & ');
  }

  private get dia(): Date | null {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? null : f;
  }

  get fecha() {
    const f = this.dia;
    if (!f) return null;
    const h = f.getHours();
    const inicio = `${h % 12 || 12}:${this.dos(f.getMinutes())} ${h < 12 ? 'a. m.' : 'p. m.'}`;
    return {
      semana: DIAS[f.getDay()], mes: MESES[f.getMonth()], dia: f.getDate(), ano: f.getFullYear(),
      hora: this.data.endTime ? `${inicio} a ${this.data.endTime}` : inicio,
    };
  }

  get fotos(): string[] {
    return (this.data.galleryImages || []).filter(Boolean);
  }

  get reservados(): string[] {
    const c = (this.data.reservedColors || []).filter(Boolean);
    return c.length ? c : [this.tonos[this.tono].reservado];
  }

  get conPanel(): boolean {
    return this.data.showCountdown || (this.data.showMusic && !!this.data.audioSrc);
  }

  get inicial(): string {
    return (this.nombre[0] || '').toUpperCase();
  }

  ngOnInit(): void {
    if (!this.data.showIntro) this.intro = 'fuera';
    else document.body.style.overflow = 'hidden';
    this.contar();
    this.reloj = setInterval(() => this.contar(), 1000);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.pase = setInterval(() => this.pasarSola(), 4500);
  }

  ngAfterViewInit(): void {
    // En el editor las secciones se prenden y apagan
    const mirar = () => this.partes.forEach(p => this.observer.observe(p.nativeElement));
    mirar();
    this.partes.changes.subscribe(mirar);
    const vigilar = () => this.panel.forEach(r => this.vigia.observe(r.nativeElement));
    vigilar();
    this.panel.changes.subscribe(vigilar);
  }

  ngOnDestroy(): void {
    clearInterval(this.reloj);
    clearInterval(this.pase);
    clearTimeout(this.espera);
    document.body.style.overflow = '';
    this.observer.disconnect();
    this.vigia.disconnect();
  }

  abrir(): void {
    if (this.intro !== 'cerrada') return;
    this.intro = 'abriendo';
    // El toque del invitado es lo que permite que el celular reproduzca la canción
    if (this.data.showMusic) this.audio?.nativeElement.play().catch(() => undefined);
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.espera = setTimeout(() => {
      this.intro = 'fuera';
      document.body.style.overflow = '';
    }, quieto ? 300 : MS_SOBRE);
  }

  musica(): void {
    const a = this.audio?.nativeElement;
    if (!a) return;
    if (a.paused) a.play().catch(() => undefined);
    else a.pause();
  }

  /** El invitado tomó el control: las fotos dejan de pasar solas. */
  soltarFotos(): void {
    clearInterval(this.pase);
  }

  irAFoto(i: number): void {
    const c = this.carrete?.nativeElement;
    const f = c?.children[i] as HTMLElement | undefined;
    if (c && f) c.scrollTo({ left: f.offsetLeft - (c.clientWidth - f.offsetWidth) / 2, behavior: 'smooth' });
  }

  alDeslizar(): void {
    const c = this.carrete?.nativeElement;
    if (!c) return;
    const centro = c.scrollLeft + c.clientWidth / 2;
    const lejos = Array.from(c.children, h => Math.abs((h as HTMLElement).offsetLeft + (h as HTMLElement).offsetWidth / 2 - centro));
    this.foto = lejos.indexOf(Math.min(...lejos));
  }

  private pasarSola(): void {
    const r = this.carrete?.nativeElement.getBoundingClientRect();
    if (r && r.top < innerHeight && r.bottom > 0 && this.intro === 'fuera') this.irAFoto((this.foto + 1) % this.fotos.length);
  }

  dos(n: number): string {
    return String(n).padStart(2, '0');
  }

  icono(m: AcuarelaMomento): string {
    return this.iconos[m.icon] || this.iconos.reloj;
  }

  porIndice = (i: number) => i;

  private contar(): void {
    const t = Math.max(0, new Date(this.data.weddingDate).getTime() - Date.now()) || 0;
    this.cuenta = {
      dias: Math.floor(t / 864e5),
      horas: Math.floor(t / 36e5) % 24,
      min: Math.floor(t / 6e4) % 60,
      seg: Math.floor(t / 1000) % 60,
    };
  }
}
