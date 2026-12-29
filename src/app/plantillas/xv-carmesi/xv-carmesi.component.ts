import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type CarmesiTono = 'carmesi' | 'negro' | 'rosa' | 'morado' | 'azul';

export interface CarmesiMomento {
  time: string;
  label: string;
  icon: IconoBoda | 'vals';
}

export interface CarmesiData {
  palette: CarmesiTono;
  names1: string;
  names2: string;
  heroText: string;
  showIntro: boolean;
  introTitle: string;
  introText: string;
  /** De aquí salen la fecha de la portada y la cuenta regresiva. */
  weddingDate: string;
  introPhrase: string;
  inviteText: string;
  showParents: boolean;
  parentsTitle: string;
  parents: string[];
  sponsorsTitle: string;
  sponsors: string[];
  /** La portada; también es la foto que sale del sobre. */
  heroImage: string;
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
  itinerary: CarmesiMomento[];
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  showReserved: boolean;
  reservedText: string;
  /** Vacío: sale el color del tono elegido. */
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
export const CARMESI_DEFAULT_DATA: CarmesiData = {
  palette: 'rosa',
  names1: 'Valentina',
  names2: '',
  heroText: 'Mis XV años',
  showIntro: true,
  introTitle: 'Tienes una invitación',
  introText: 'Toca el sello para abrir',
  weddingDate: '2027-10-16T19:00:00',
  introPhrase: 'Hoy celebro un sueño hecho realidad y quiero compartir contigo este día tan especial',
  inviteText: 'Acompáñame a celebrar',
  showParents: true,
  parentsTitle: 'Mis padres',
  parents: ['Carlos Jiménez', 'Emma Aguirre'],
  sponsorsTitle: 'Mis padrinos',
  sponsors: [],
  heroImage: 'assets/acuarela/foto-2.webp',
  portraitImage: 'assets/acuarela/foto-1.webp',
  showCeremony: true,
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
    { time: '5:00 p. m.', label: 'Ceremonia', icon: 'iglesia' },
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
  reservedText: 'Colores reservados para la quinceañera',
  reservedColors: [],
  showGallery: true,
  galleryTitle: 'Mis momentos',
  galleryImages: [3, 2, 1].map(n => `assets/acuarela/foto-${n}.webp`),
  showCountdown: true,
  countdownTitle: 'Faltan',
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftData: '',
  showMesa: true,
  confirmTitle: 'Confirma tu asistencia',
  confirmText: 'Solo me hace falta tu presencia para completar esta historia.',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  closingText: '¡Te espero!',
  showMusic: true,
  musicTitle: 'Mi canción',
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  isProduction: false,
};

/** Cada tono trae sus rosas y su terciopelo en assets/carmesi (carmesí sin sufijo); los colores van en los estilos (.tono-*). */
export const CARMESI_TONOS: Record<CarmesiTono, { nombre: string; base: string; paleta: string[] }> = {
  rosa: { nombre: 'Rosa', base: '#c9718a', paleta: ['#c9718a', '#6f3446', '#f3d9dd', '#c69a4c'] },
  carmesi: { nombre: 'Carmesí', base: '#8c1626', paleta: ['#8c1626', '#4a0a14', '#e9d5c0', '#c69a4c'] },
  negro: { nombre: 'Negro y rojo', base: '#221c1f', paleta: ['#1c181a', '#8c1626', '#e9d5c0', '#c69a4c'] },
  morado: { nombre: 'Morado', base: '#5d3a80', paleta: ['#5d3a80', '#2f1b45', '#dccfe8', '#c69a4c'] },
  azul: { nombre: 'Azul', base: '#264f92', paleta: ['#264f92', '#12284f', '#cfdcee', '#c69a4c'] },
};

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
/** Lo que tarda en abrirse el sobre; va con los tiempos de .cs-entrada en los estilos. */
const MS_ENTRADA = 3700;

@Component({
  selector: 'app-xv-carmesi',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './xv-carmesi.component.html',
  styleUrl: './xv-carmesi.component.scss',
})
export class XvCarmesiComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<CarmesiData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChild('carrete') carrete?: ElementRef<HTMLElement>;
  @ViewChildren('cancion') cancion!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = CARMESI_TONOS;
  readonly nombresTono = Object.keys(CARMESI_TONOS) as CarmesiTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: CarmesiTono | null = null;
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };
  sonando = false;
  posicion = 0;
  duracion = 0;
  /** Con la tarjeta de la canción a la vista no hace falta el botón flotante. */
  cancionVisible = true;
  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  /** Pétalos de la entrada: dibujo, x, demora y tamaño. */
  readonly petalos = Array.from({ length: 14 }, (_, i) => [1 + (i % 3), (i * 61 + 9) % 97, (i * i * 7 + i * 3) % 71 / 10, 16 + (i * 7) % 14]);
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

  get data(): CarmesiData {
    return { ...CARMESI_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): CarmesiTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'rosa';
  }

  /** Dibujo en el tono elegido. */
  img(nombre: string): string {
    // El negro lleva las rosas rojas; solo cambia el terciopelo
    if (this.tono === 'negro' && nombre !== 'terciopelo') return `assets/carmesi/${nombre}.webp`;
    return `assets/carmesi/${nombre}${this.tono === 'carmesi' ? '' : '-' + this.tono}.webp`;
  }

  get terciopelo(): string {
    return `url(/${this.img('terciopelo')})`;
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

  get fecha() {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? null : { semana: DIAS[f.getDay()], dia: f.getDate(), mes: MESES[f.getMonth()], ano: String(f.getFullYear()) };
  }

  get reservados(): string[] {
    const c = this.lista(this.data.reservedColors);
    return c.length ? c : this.tonos[this.tono].paleta.slice(0, 2);
  }

  /** Ceremonia y recepción se ven igual; cada una se prende por su lado. */
  get lugares() {
    const d = this.data;
    return [
      ...(d.showCeremony ? [{ clase: 'cs-ceremonia', dibujo: this.iconos.iglesia, titulo: d.ceremonyTitle, hora: d.ceremonyTime, lugar: d.ceremonyPlace, direccion: d.ceremonyAddress, mapa: d.ceremonyMapLink }] : []),
      ...(d.showPlace ? [{ clase: 'cs-recepcion', dibujo: this.iconos.copas, titulo: d.placeTitle, hora: d.placeTime, lugar: d.placeName, direccion: d.placeAddress, mapa: d.placeMapLink }] : []),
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

  trazo(m: CarmesiMomento): string {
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
