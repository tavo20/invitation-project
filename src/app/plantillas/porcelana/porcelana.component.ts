import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type PorcelanaTono = 'azul' | 'lila' | 'rosa' | 'verde' | 'champana';

export interface PorcelanaMomento {
  time: string;
  label: string;
  icon: IconoBoda | 'vals';
}

export interface PorcelanaData {
  palette: PorcelanaTono;
  names1: string;
  names2: string;
  heroText: string;
  showIntro: boolean;
  introTitle: string;
  introText: string;
  /** De aquí salen la fecha de la portada y la cuenta regresiva. */
  weddingDate: string;
  showParents: boolean;
  parentsTitle: string;
  parents: string[];
  sponsorsTitle: string;
  sponsors: string[];
  portraitImage: string;
  dayTitle: string;
  showCeremony: boolean;
  ceremonyTitle: string;
  ceremonyPlace: string;
  ceremonyTime: string;
  ceremonyAddress: string;
  ceremonyMapLink: string;
  showPlace: boolean;
  placeTitle: string;
  placeName: string;
  placeTime: string;
  placeAddress: string;
  placeMapLink: string;
  showItinerary: boolean;
  itineraryTitle: string;
  itinerary: PorcelanaMomento[];
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  showReserved: boolean;
  reservedText: string;
  /** Vacío: sale el del tono elegido. */
  reservedColors: string[];
  showGallery: boolean;
  galleryTitle: string;
  galleryImages: string[];
  showCountdown: boolean;
  countdownTitle: string;
  showGift: boolean;
  giftTitle: string;
  giftText: string;
  giftData: string;
  showMesa: boolean;
  confirmTitle: string;
  confirmText: string;
  confirmButton: string;
  confirmLink: string;
  closingText: string;
  showMusic: boolean;
  musicTitle: string;
  audioSrc: string;
  audioName: string;
  isProduction: boolean;
}

const MAPA = 'https://maps.google.com/?q=La+Calera+Cundinamarca';

/** Ejemplo que se ve cuando la invitación no trae un campo (también lo usa el editor del cliente). */
export const PORCELANA_DEFAULT_DATA: PorcelanaData = {
  palette: 'azul',
  names1: 'Melany',
  names2: '',
  heroText: 'Mis XV años',
  showIntro: true,
  introTitle: 'Tienes una invitación',
  introText: 'Toca para abrir',
  weddingDate: '2027-10-16T19:00:00',
  showParents: true,
  parentsTitle: 'Mis padres',
  parents: ['Carlos Jiménez', 'Emma Aguirre'],
  sponsorsTitle: 'Mis padrinos',
  sponsors: [],
  portraitImage: 'assets/acuarela/foto-1.webp',
  dayTitle: 'El gran día',
  showCeremony: false,
  ceremonyTitle: 'Ceremonia',
  ceremonyPlace: 'Parroquia San José',
  ceremonyTime: '5:00 p. m.',
  ceremonyAddress: 'Calle 5 # 3-20, La Calera',
  ceremonyMapLink: MAPA,
  showPlace: true,
  placeTitle: 'Recepción',
  placeName: 'Salón Los Jardines',
  placeTime: '7:00 p. m.',
  placeAddress: 'Calle 12 # 3-45, La Calera',
  placeMapLink: MAPA,
  showItinerary: true,
  itineraryTitle: 'Itinerario',
  itinerary: [
    { time: '7:00 p. m.', label: 'Recepción', icon: 'copas' },
    { time: '8:00 p. m.', label: 'Cena', icon: 'cena' },
    { time: '9:00 p. m.', label: 'Vals', icon: 'vals' },
    { time: '10:00 p. m.', label: 'Torta', icon: 'torta' },
    { time: '10:30 p. m.', label: 'Fiesta', icon: 'fiesta' },
  ],
  showDressCode: true,
  dressTitle: 'Código de vestuario',
  dressText: 'Formal',
  showReserved: true,
  reservedText: 'Estos colores están reservados para la quinceañera',
  reservedColors: [],
  showGallery: true,
  galleryTitle: 'Mis momentos',
  galleryImages: [3, 2, 1].map(n => `assets/acuarela/foto-${n}.webp`),
  showCountdown: true,
  countdownTitle: 'Falta',
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftData: '',
  showMesa: true,
  confirmTitle: 'Confirma tu asistencia',
  confirmText: 'Tu compañía es lo más importante.',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  closingText: 'Te espero',
  showMusic: true,
  musicTitle: 'Mi canción',
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  isProduction: false,
};

/** Cada tono trae sus dibujos en assets/porcelana (azul sin sufijo); los colores van en los estilos (.tono-*). */
export const PORCELANA_TONOS: Record<PorcelanaTono, { nombre: string; base: string }> = {
  azul: { nombre: 'Azul', base: '#2f5597' },
  lila: { nombre: 'Lila', base: '#6a559c' },
  rosa: { nombre: 'Rosa', base: '#a04d63' },
  verde: { nombre: 'Verde salvia', base: '#3f6b58' },
  champana: { nombre: 'Champaña', base: '#85602c' },
};

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
/** Lo que tarda el papel en rasgarse; va con los tiempos de .po-entrada en los estilos. */
const MS_ENTRADA = 2600;

@Component({
  selector: 'app-porcelana',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './porcelana.component.html',
  styleUrl: './porcelana.component.scss',
})
export class PorcelanaComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<PorcelanaData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChild('carrete') carrete?: ElementRef<HTMLElement>;
  @ViewChildren('cancion') cancion!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = PORCELANA_TONOS;
  readonly nombresTono = Object.keys(PORCELANA_TONOS) as PorcelanaTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: PorcelanaTono | null = null;
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };
  sonando = false;
  posicion = 0;
  duracion = 0;
  /** Con la tarjeta de la canción a la vista no hace falta el botón flotante. */
  cancionVisible = true;
  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  /** Marco de las tarjetas: relleno, línea y puntos. */
  readonly marco = [
    'M50 1C55 1 58 4 64 4C71 4 73 2.5 79 3C86 3.5 87 9 90 10.5C96 11.5 97.5 14 97.5 20C97.5 26 95 29 95.5 35C96 42 99 44 99 50C99 56 96 58 95.5 65C95 71 97.5 74 97.5 80C97.5 86 96 88.5 90 89.5C87 91 86 96.5 79 97C73 97.5 71 96 64 96C58 96 55 99 50 99C45 99 42 96 36 96C29 96 27 97.5 21 97C14 96.5 13 91 10 89.5C4 88.5 2.5 86 2.5 80C2.5 74 5 71 4.5 65C4 58 1 56 1 50C1 44 4 42 4.5 35C5 29 2.5 26 2.5 20C2.5 14 4 11.5 10 10.5C13 9 14 3.5 21 3C27 2.5 29 4 36 4C42 4 45 1 50 1z',
    'M50 3.45C54.75 3.45 57.6 6.3 63.3 6.3C69.95 6.3 71.85 4.88 77.55 5.35C84.2 5.83 85.15 11.05 88 12.48C93.7 13.43 95.12 15.8 95.12 21.5C95.12 27.2 92.75 30.05 93.22 35.75C93.7 42.4 96.55 44.3 96.55 50C96.55 55.7 93.7 57.6 93.22 64.25C92.75 69.95 95.12 72.8 95.12 78.5C95.12 84.2 93.7 86.57 88 87.53C85.15 88.95 84.2 94.17 77.55 94.65C71.85 95.12 69.95 93.7 63.3 93.7C57.6 93.7 54.75 96.55 50 96.55C45.25 96.55 42.4 93.7 36.7 93.7C30.05 93.7 28.15 95.12 22.45 94.65C15.8 94.17 14.85 88.95 12 87.53C6.3 86.57 4.88 84.2 4.88 78.5C4.88 72.8 7.25 69.95 6.77 64.25C6.3 57.6 3.45 55.7 3.45 50C3.45 44.3 6.3 42.4 6.77 35.75C7.25 30.05 4.88 27.2 4.88 21.5C4.88 15.8 6.3 13.43 12 12.48C14.85 11.05 15.8 5.83 22.45 5.35C28.15 4.88 30.05 6.3 36.7 6.3C42.4 6.3 45.25 3.45 50 3.45z',
    'M50 5.16C54.58 5.16 57.32 7.91 62.81 7.91C69.22 7.91 71.05 6.54 76.53 6.99C82.94 7.45 83.86 12.48 86.6 13.86C92.09 14.77 93.46 17.06 93.46 22.55C93.46 28.04 91.18 30.79 91.63 36.27C92.09 42.68 94.84 44.51 94.84 50C94.84 55.49 92.09 57.32 91.63 63.73C91.18 69.22 93.46 71.96 93.46 77.45C93.46 82.94 92.09 85.23 86.6 86.14C83.86 87.52 82.94 92.55 76.53 93C71.05 93.46 69.22 92.09 62.81 92.09C57.32 92.09 54.58 94.84 50 94.84C45.42 94.84 42.68 92.09 37.19 92.09C30.79 92.09 28.95 93.46 23.46 93C17.06 92.55 16.14 87.52 13.4 86.14C7.91 85.23 6.54 82.94 6.54 77.45C6.54 71.96 8.82 69.22 8.37 63.73C7.91 57.32 5.16 55.49 5.16 50C5.16 44.51 7.91 42.68 8.37 36.27C8.82 30.79 6.54 28.04 6.54 22.55C6.54 17.06 7.91 14.77 13.4 13.86C16.14 12.48 17.06 7.45 23.46 6.99C28.95 6.54 30.79 7.91 37.19 7.91C42.68 7.91 45.42 5.16 50 5.16z',
  ];
  /** Barras de la canción. */
  readonly onda = Array.from({ length: 34 }, (_, i) => 22 + Math.round(78 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37))));
  foto = 0;

  private espera?: ReturnType<typeof setTimeout>;
  private reloj?: ReturnType<typeof setInterval>;
  private pase?: ReturnType<typeof setInterval>;
  private readonly observer = new IntersectionObserver(
    entradas => entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      this.observer.unobserve(e.target);
    }),
    { threshold: 0.12 },
  );

  private readonly vigia = new IntersectionObserver(e => (this.cancionVisible = e[e.length - 1].isIntersecting));

  get data(): PorcelanaData {
    return { ...PORCELANA_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): PorcelanaTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'azul';
  }

  /** Dibujo en el tono elegido. */
  img(nombre: string): string {
    return `assets/porcelana/${nombre}${this.tono === 'azul' ? '' : '-' + this.tono}.webp`;
  }

  get fotos(): string[] {
    return this.lista(this.data.galleryImages);
  }

  get nombre(): string {
    return [this.data.names1, this.data.names2].map(n => (n || '').trim()).filter(Boolean).join(' & ');
  }

  /** Con el largo del nombre los estilos calculan el tamaño de la letra. */
  get letras(): number {
    return Math.max(this.nombre.length, 1);
  }

  get palabra(): number {
    return Math.max(1, ...this.nombre.split(' ').map(p => p.length));
  }

  get inicial(): string {
    return (this.nombre[0] || '').toUpperCase();
  }

  get fecha(): string {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? '' : `${f.getDate()} · ${MESES[f.getMonth()]} · ${f.getFullYear()}`;
  }

  get reservados(): string[] {
    const c = this.lista(this.data.reservedColors);
    return c.length ? c : [this.tonos[this.tono].base];
  }

  /** Ceremonia y recepción se ven igual; cada una se prende por su lado. */
  get lugares() {
    const d = this.data;
    return [
      ...(d.showCeremony ? [{ clase: 'po-ceremonia', dibujo: this.iconos.iglesia, titulo: d.ceremonyTitle, hora: d.ceremonyTime, lugar: d.ceremonyPlace, direccion: d.ceremonyAddress, mapa: d.ceremonyMapLink }] : []),
      ...(d.showPlace ? [{ clase: 'po-recepcion', dibujo: this.iconos.copas, titulo: d.placeTitle, hora: d.placeTime, lugar: d.placeName, direccion: d.placeAddress, mapa: d.placeMapLink }] : []),
    ];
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
    const vigilar = () => this.cancion.forEach(c => this.vigia.observe(c.nativeElement));
    vigilar();
    this.cancion.changes.subscribe(vigilar);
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
    }, quieto ? 300 : MS_ENTRADA);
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

  alSonar(): void {
    const a = this.audio?.nativeElement;
    if (!a) return;
    this.posicion = a.currentTime;
    this.duracion = isFinite(a.duration) ? a.duration : 0;
  }

  mover(e: Event): void {
    const a = this.audio?.nativeElement;
    if (a) a.currentTime = this.posicion = Number((e.target as HTMLInputElement).value);
  }

  minutos(s: number): string {
    return `${Math.floor(s / 60)}:${this.dos(Math.floor(s % 60))}`;
  }

  lista(l: string[] | null | undefined): string[] {
    return (l || []).filter(Boolean);
  }

  trazo(m: PorcelanaMomento): string {
    return this.iconos[m.icon === 'vals' ? 'baile' : m.icon] || this.iconos.reloj;
  }

  dos(n: number): string {
    return String(n).padStart(2, '0');
  }

  porIndice = (i: number) => i;

  private pasarSola(): void {
    const r = this.carrete?.nativeElement.getBoundingClientRect();
    if (r && r.top < innerHeight && r.bottom > 0 && this.intro === 'fuera') this.irAFoto((this.foto + 1) % this.fotos.length);
  }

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
