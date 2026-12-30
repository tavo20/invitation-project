import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type PrincesaTono = 'rosa' | 'lila' | 'azul' | 'champana';

export interface PrincesaMomento {
  time: string;
  label: string;
  icon: IconoBoda | 'vals';
}

export interface PrincesaData {
  palette: PrincesaTono;
  names1: string;
  names2: string;
  heroText: string;
  heroText2: string;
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
  itinerary: PrincesaMomento[];
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  showReserved: boolean;
  reservedText: string;
  /** Vacío: sale el color del tono elegido. */
  reservedColors: string[];
  closingImage: string;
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
export const PRINCESA_DEFAULT_DATA: PrincesaData = {
  palette: 'rosa',
  names1: 'Mariana',
  names2: '',
  heroText: 'Mis',
  heroText2: 'años',
  showIntro: true,
  introTitle: 'Tienes una invitación',
  introText: 'Toca para abrir',
  weddingDate: '2027-09-18T19:00:00',
  introPhrase: 'Todo cuento tiene un capítulo que se sueña desde niña. El mío empieza esta noche, y quiero escribirlo contigo.',
  inviteText: 'Te espero el',
  showParents: false,
  parentsTitle: 'Mis padres',
  parents: ['Carlos Jiménez', 'Emma Aguirre'],
  sponsorsTitle: 'Mis padrinos',
  sponsors: [],
  portraitImage: 'assets/acuarela/foto-1.webp',
  showCeremony: true,
  ceremonyTitle: 'Misa de agradecimiento',
  ceremonyPlace: 'Parroquia San José',
  ceremonyTime: '5:00 p. m.',
  ceremonyAddress: 'Calle 5 # 3-20, La Calera',
  ceremonyMapLink: MAPA,
  showPlace: true,
  placeTitle: 'Recepción',
  placeName: 'Hacienda El Encanto',
  placeTime: '7:00 p. m.',
  placeAddress: 'Calle 12 # 3-45, La Calera',
  placeMapLink: MAPA,
  showItinerary: true,
  itineraryTitle: 'Itinerario',
  itinerary: [
    { time: '5:00 p. m.', label: 'Misa', icon: 'iglesia' },
    { time: '7:00 p. m.', label: 'Recepción', icon: 'copas' },
    { time: '8:00 p. m.', label: 'Cena', icon: 'cena' },
    { time: '9:00 p. m.', label: 'Vals', icon: 'vals' },
    { time: '10:00 p. m.', label: 'Torta', icon: 'torta' },
    { time: '10:30 p. m.', label: 'Fiesta', icon: 'fiesta' },
  ],
  showDressCode: true,
  dressTitle: 'Vestuario',
  dressText: 'Formal',
  showReserved: true,
  reservedText: 'Color reservado para la quinceañera',
  reservedColors: [],
  closingImage: 'assets/acuarela/foto-2.webp',
  showGallery: true,
  galleryTitle: 'Mis momentos',
  galleryImages: [3, 2, 1].map(n => `assets/acuarela/foto-${n}.webp`),
  showCountdown: true,
  countdownTitle: 'Falta muy poco',
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftData: '',
  showMesa: true,
  confirmTitle: '¡Cuento contigo!',
  confirmText: 'Confirma tu asistencia para guardarte un lugar en mi noche.',
  confirmButton: 'Confirmar asistencia',
  confirmLink: '#',
  closingText: '¡Te espero!',
  showMusic: true,
  musicTitle: 'Mi canción',
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  isProduction: false,
};

/** Cada tono trae sus flores en assets/princesa (rosa sin sufijo); los colores van en los estilos (.tono-*). */
export const PRINCESA_TONOS: Record<PrincesaTono, { nombre: string; flor: string; reservado: string[] }> = {
  rosa: { nombre: 'Rosa', flor: '#f0a3b5', reservado: ['#f0a3b5'] },
  lila: { nombre: 'Lila', flor: '#b99ae6', reservado: ['#b99ae6'] },
  azul: { nombre: 'Azul', flor: '#8db9ec', reservado: ['#8db9ec'] },
  champana: { nombre: 'Champaña', flor: '#d3b27c', reservado: ['#d3b27c'] },
};

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
/** Lo que tarda en abrirse la reja; va con los tiempos de .pr-entrada en los estilos. */
const MS_ENTRADA = 3600;

@Component({
  selector: 'app-princesa',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './princesa.component.html',
  styleUrl: './princesa.component.scss',
})
export class PrincesaComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<PrincesaData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChild('carrete') carrete?: ElementRef<HTMLElement>;
  @ViewChildren('cancion') cancion!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = PRINCESA_TONOS;
  readonly nombresTono = Object.keys(PRINCESA_TONOS) as PrincesaTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: PrincesaTono | null = null;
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

  get data(): PrincesaData {
    return { ...PRINCESA_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): PrincesaTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'rosa';
  }

  /** Dibujo en el tono elegido. */
  img(nombre: string): string {
    return `assets/princesa/${nombre}${this.tono === 'rosa' ? '' : '-' + this.tono}.webp`;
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

  get inicial(): string {
    return (this.nombre[0] || '').toUpperCase();
  }

  get fecha() {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? null : { semana: DIAS[f.getDay()], dia: f.getDate(), mes: MESES[f.getMonth()], ano: String(f.getFullYear()) };
  }

  get reservados(): string[] {
    const c = this.lista(this.data.reservedColors);
    return c.length ? c : this.tonos[this.tono].reservado;
  }

  /** Ceremonia y recepción se ven igual; cada una se prende por su lado. */
  get lugares() {
    const d = this.data;
    return [
      ...(d.showCeremony ? [{ clase: 'pr-ceremonia', iglesia: true, titulo: d.ceremonyTitle, hora: d.ceremonyTime, lugar: d.ceremonyPlace, direccion: d.ceremonyAddress, mapa: d.ceremonyMapLink }] : []),
      ...(d.showPlace ? [{ clase: 'pr-recepcion', iglesia: false, titulo: d.placeTitle, hora: d.placeTime, lugar: d.placeName, direccion: d.placeAddress, mapa: d.placeMapLink }] : []),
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

  trazo(m: PrincesaMomento): string {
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
