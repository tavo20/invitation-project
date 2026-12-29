import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type GalaTono = 'esmeralda' | 'vinotinto' | 'azul' | 'lila';

export interface GalaMomento {
  time: string;
  label: string;
  icon: IconoBoda | 'vals';
}

export interface GalaData {
  palette: GalaTono;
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
  itinerary: GalaMomento[];
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  showReserved: boolean;
  reservedText: string;
  /** Vacío: salen el del tono elegido, dorado y crema. */
  reservedColors: string[];
  photoImage: string;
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
export const GALA_DEFAULT_DATA: GalaData = {
  palette: 'esmeralda',
  names1: 'Valeria',
  names2: '',
  heroText: 'Mis XV',
  showIntro: true,
  introTitle: 'Tienes una invitación',
  introText: 'Toca para abrir',
  weddingDate: '2027-10-16T19:00:00',
  showParents: true,
  parentsTitle: 'Agradezco profundamente a mis padres',
  parents: ['Carlos Jiménez', 'Emma Aguirre'],
  sponsorsTitle: 'Y a mis padrinos',
  sponsors: [],
  portraitImage: 'assets/gala/retrato.webp',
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
  photoImage: 'assets/gala/foto.webp',
  showCountdown: true,
  countdownTitle: 'Cada vez falta menos',
  showGift: false,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftData: '',
  showMesa: true,
  confirmTitle: 'Confirma tu asistencia',
  confirmText: 'Será un honor compartir esta noche contigo.',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  closingText: 'Te espero',
  showMusic: true,
  musicTitle: 'Mi canción',
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  isProduction: false,
};

/** Cada tono trae su vestido y sus flores en assets/gala (esmeralda sin sufijo); los colores van en los estilos (.tono-*). */
export const GALA_TONOS: Record<GalaTono, { nombre: string; base: string }> = {
  esmeralda: { nombre: 'Esmeralda', base: '#1f6b4f' },
  vinotinto: { nombre: 'Vinotinto', base: '#7c2a35' },
  azul: { nombre: 'Azul', base: '#2f4f8f' },
  lila: { nombre: 'Lila', base: '#7a5a9c' },
};

/** Lo que tardan las puertas en abrirse; va con los tiempos de .gl-entrada en los estilos. */
const MS_ENTRADA = 2600;

@Component({
  selector: 'app-gala',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './gala.component.html',
  styleUrl: './gala.component.scss',
})
export class GalaComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<GalaData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChildren('cancion') cancion!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = GALA_TONOS;
  readonly nombresTono = Object.keys(GALA_TONOS) as GalaTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: GalaTono | null = null;
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };
  sonando = false;
  posicion = 0;
  duracion = 0;
  /** Con la tarjeta de la canción a la vista no hace falta el botón flotante. */
  cancionVisible = true;
  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  /** Polvo dorado que cae al abrir: x, y, tamaño y demora. */
  readonly brillos = Array.from({ length: 26 }, (_, i) => [(i * 37 + 5) % 100, (i * 61 + 9) % 100, 2 + (i * 7) % 4, (i * 13) % 9 / 10]);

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

  private readonly vigia = new IntersectionObserver(e => (this.cancionVisible = e[e.length - 1].isIntersecting));

  get data(): GalaData {
    return { ...GALA_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): GalaTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'esmeralda';
  }

  img(nombre: string): string {
    return `assets/gala/${nombre}${this.tono === 'esmeralda' ? '' : '-' + this.tono}.webp`;
  }

  get nombre(): string {
    return [this.data.names1, this.data.names2].map(n => (n || '').trim()).filter(Boolean).join(' & ');
  }

  get inicial(): string {
    return (this.nombre[0] || '').toUpperCase();
  }

  get fecha(): string[] {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? [] : [this.dos(f.getDate()), this.dos(f.getMonth() + 1), this.dos(f.getFullYear() % 100)];
  }

  get reservados(): string[] {
    const c = this.lista(this.data.reservedColors);
    return c.length ? c : [this.tonos[this.tono].base, '#9a7f3f', '#ecdcc0'];
  }

  /** Ceremonia y recepción se ven igual; cada una se prende por su lado. */
  get lugares() {
    const d = this.data;
    return [
      ...(d.showCeremony ? [{ clase: 'gl-ceremonia', dibujo: this.iconos.iglesia, titulo: d.ceremonyTitle, hora: d.ceremonyTime, lugar: d.ceremonyPlace, direccion: d.ceremonyAddress, mapa: d.ceremonyMapLink }] : []),
      ...(d.showPlace ? [{ clase: 'gl-recepcion', dibujo: this.iconos.copas, titulo: d.placeTitle, hora: d.placeTime, lugar: d.placeName, direccion: d.placeAddress, mapa: d.placeMapLink }] : []),
    ];
  }

  ngOnInit(): void {
    if (!this.data.showIntro) this.intro = 'fuera';
    else document.body.style.overflow = 'hidden';
    this.contar();
    this.reloj = setInterval(() => this.contar(), 1000);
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

  trazo(m: GalaMomento): string {
    return this.iconos[m.icon === 'vals' ? 'baile' : m.icon] || this.iconos.reloj;
  }

  dos(n: number): string {
    return String(n).padStart(2, '0');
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
