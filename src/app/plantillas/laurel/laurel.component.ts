import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ICONOS_BODA, IconoBoda } from '../../shared/iconos-boda';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type LaurelTono = 'esmeralda' | 'noche' | 'vinotinto' | 'terracota' | 'negro';

export interface LaurelMomento {
  time: string;
  label: string;
  icon: IconoBoda;
}

export interface LaurelData {
  palette: LaurelTono;
  names1: string;
  names2: string;
  heroText: string;
  /** De aquí salen la cuenta regresiva, la fecha escrita y el día de la semana. */
  weddingDate: string;
  showIntro: boolean;
  introText: string;
  heroImage: string;
  showMusic: boolean;
  musicTitle: string;
  audioSrc: string;
  audioName: string;
  showWelcome: boolean;
  welcomeTitle: string;
  welcomeText: string;
  /** Foto en arco debajo del mensaje; vacío: no sale. */
  welcomeImage: string;
  showVerse: boolean;
  verseText: string;
  verseRef: string;
  showCountdown: boolean;
  countdownTitle: string;
  showParents: boolean;
  parentsTitle: string;
  parents1: string[];
  parents2: string[];
  dayTitle: string;
  showCeremony: boolean;
  ceremonyTitle: string;
  ceremonyTime: string;
  ceremonyPlace: string;
  ceremonyAddress: string;
  ceremonyMapLink: string;
  ceremonyImage: string;
  showReception: boolean;
  receptionTitle: string;
  receptionTime: string;
  receptionPlace: string;
  receptionAddress: string;
  receptionMapLink: string;
  receptionImage: string;
  showItinerary: boolean;
  itineraryTitle: string;
  itinerary: LaurelMomento[];
  showMesa: boolean;
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  dressColors: string[];
  showGallery: boolean;
  galleryTitle: string;
  galleryImages: string[];
  showGift: boolean;
  giftTitle: string;
  /** Vacío: solo sale el título. */
  giftText: string;
  /** QR o imagen para regalar; vacío: no sale. */
  giftImage: string;
  confirmTitle: string;
  confirmText: string;
  confirmButton: string;
  confirmLink: string;
  showQuote: boolean;
  quoteText: string;
  showClosing: boolean;
  closingTitle: string;
  closingText: string;
  closingImage: string;
  /** Logo del salón al final (claro, sin fondo); vacío: no sale. No está en el editor: es para los salones aliados. */
  venueLogo: string;
  venueName: string;
  isProduction: boolean;
}

const MAPA = 'https://maps.google.com/?q=La+Calera+Cundinamarca';

/** Ejemplo que se ve cuando la invitación no trae un campo (también lo usa el editor del cliente). */
export const LAUREL_DEFAULT_DATA: LaurelData = {
  palette: 'esmeralda',
  names1: 'Elena',
  names2: 'Tomás',
  heroText: 'Nos casamos',
  weddingDate: '2027-09-18T16:00:00',
  showIntro: true,
  introText: 'Toca el sello para abrir',
  heroImage: 'assets/laurel/portada.webp',
  showMusic: true,
  musicTitle: 'Nuestra canción',
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  showWelcome: true,
  welcomeTitle: 'Están invitados',
  welcomeText: 'Queremos celebrar con las personas que más queremos el día en que empieza nuestra vida juntos.',
  welcomeImage: '',
  showVerse: true,
  verseText: 'Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos.',
  verseRef: 'Cantares 8:7',
  showCountdown: true,
  countdownTitle: 'Falta muy poco',
  showParents: true,
  parentsTitle: 'Con la bendición de nuestros padres',
  parents1: ['Clara Mejía', 'Rodrigo Arango'],
  parents2: ['Beatriz Luna', 'Ernesto Vélez'],
  dayTitle: 'El gran día',
  showCeremony: true,
  ceremonyTitle: 'Ceremonia',
  ceremonyTime: '4:00 p. m.',
  ceremonyPlace: 'Capilla Santa María',
  ceremonyAddress: 'Calle 8 # 4-15, La Calera',
  ceremonyMapLink: MAPA,
  ceremonyImage: '',
  showReception: true,
  receptionTitle: 'Recepción',
  receptionTime: '6:00 p. m.',
  receptionPlace: 'Jardín Los Olivos',
  receptionAddress: 'Vereda El Salitre, La Calera',
  receptionMapLink: MAPA,
  receptionImage: '',
  showItinerary: true,
  itineraryTitle: 'Itinerario',
  itinerary: [
    { time: '4:00 p. m.', label: 'Ceremonia', icon: 'anillos' },
    { time: '5:00 p. m.', label: 'Fotos y cóctel', icon: 'camara' },
    { time: '6:30 p. m.', label: 'Cena', icon: 'cena' },
    { time: '8:00 p. m.', label: 'Baile y fiesta', icon: 'fiesta' },
  ],
  showMesa: true,
  showDressCode: true,
  dressTitle: 'Código de vestuario',
  dressText: 'Formal. Les sugerimos estos colores.',
  // Vacío: salen los del tono elegido
  dressColors: [],
  showGallery: true,
  galleryTitle: 'Nuestra historia',
  galleryImages: [],
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: '',
  giftImage: '',
  confirmTitle: '¿Nos acompañas?',
  confirmText: 'Cuéntanos si podrás acompañarnos.',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  showQuote: true,
  quoteText: 'De todos los lugares del mundo, nuestro favorito es juntos.',
  showClosing: true,
  closingTitle: '¡Gracias!',
  closingText: 'Con todo nuestro amor',
  closingImage: 'assets/laurel/cierre.webp',
  venueLogo: '',
  venueName: '',
  isProduction: false,
};

/** Cada tono trae su textura en assets/laurel/fondo*.webp; el dorado es el mismo en todos. */
export const LAUREL_TONOS: Record<LaurelTono, { nombre: string; fondo: string; base: string; hondo: string; claro: string; vestuario: string[] }> = {
  esmeralda: { nombre: 'Esmeralda', fondo: 'fondo', base: '#12302a', hondo: '#0c211d', claro: '#21493f', vestuario: ['#12302a', '#4f6b5c', '#c4a262', '#d9d3c4', '#2b2b2b'] },
  noche: { nombre: 'Azul noche', fondo: 'fondo-noche', base: '#172a45', hondo: '#0f1d31', claro: '#294468', vestuario: ['#172a45', '#5c7391', '#c4a262', '#d9d3c4', '#2b2b2b'] },
  vinotinto: { nombre: 'Vinotinto', fondo: 'fondo-vinotinto', base: '#4a1822', hondo: '#330f17', claro: '#6e2a37', vestuario: ['#4a1822', '#9a5a64', '#c4a262', '#d9d3c4', '#2b2b2b'] },
  terracota: { nombre: 'Terracota', fondo: 'fondo-terracota', base: '#7d452b', hondo: '#552d1b', claro: '#a0623f', vestuario: ['#7d452b', '#b98560', '#c4a262', '#e0dacb', '#56613f'] },
  negro: { nombre: 'Negro', fondo: 'fondo-negro', base: '#1f1f1f', hondo: '#141414', claro: '#3a3a3a', vestuario: ['#1f1f1f', '#6b6b6b', '#c4a262', '#d9d3c4', '#f4efe4'] },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

@Component({
  selector: 'app-laurel',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './laurel.component.html',
  styleUrl: './laurel.component.scss',
})
export class LaurelComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<LaurelData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('reproductor') reproductor!: QueryList<ElementRef<HTMLElement>>;

  readonly iconos = ICONOS_BODA;
  readonly tonos = LAUREL_TONOS;
  readonly nombresTono = Object.keys(LAUREL_TONOS) as LaurelTono[];
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: LaurelTono | null = null;
  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };
  sonando = false;
  posicion = 0;
  duracion = 0;
  /** Con el reproductor de la portada a la vista no hace falta el botón flotante. */
  reproductorVisible = true;

  private espera?: ReturnType<typeof setTimeout>;
  private bloqueo = false;
  private reloj?: ReturnType<typeof setInterval>;
  private readonly observer = new IntersectionObserver(
    entradas => entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      this.observer.unobserve(e.target);
    }),
    { threshold: 0.12 },
  );
  private readonly vigia = new IntersectionObserver(e => (this.reproductorVisible = e[e.length - 1].isIntersecting));

  get data(): LaurelData {
    return { ...LAUREL_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): LaurelTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'esmeralda';
  }

  get colores(): Record<string, string> {
    const t = this.tonos[this.tono];
    return { '--base': t.base, '--hondo': t.hondo, '--claro': t.claro, '--textura': `url(/assets/laurel/${t.fondo}.webp)` };
  }

  get coloresVestuario(): string[] {
    return this.data.dressColors?.length ? this.data.dressColors : this.tonos[this.tono].vestuario;
  }

  private get dia(): Date | null {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? null : f;
  }

  get fecha(): string {
    const f = this.dia;
    return f ? `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}` : '';
  }

  get diaSemana(): string {
    return this.dia ? DIAS[this.dia.getDay()] : '';
  }

  get iniciales(): string[] {
    return [this.data.names1, this.data.names2].map(n => Array.from((n || '').trim())[0]?.toUpperCase() || '');
  }

  /** Nombres largos en letra más pequeña, para que no se partan. */
  get largo(): number {
    return Math.max(this.data.names1?.length || 0, this.data.names2?.length || 0);
  }

  get fotos(): string[] {
    return (this.data.galleryImages || []).filter(Boolean);
  }

  get padres(): string[][] {
    return [this.data.parents1, this.data.parents2].map(l => (l || []).filter(Boolean)).filter(l => l.length);
  }

  /** Ceremonia y recepción: cada una se prende por separado. */
  get lugares() {
    const d = this.data;
    return [
      { clase: 'lr-ceremonia', ver: d.showCeremony, icono: d.venueLogo ? ICONOS_BODA.anillos : ICONOS_BODA.iglesia, titulo: d.ceremonyTitle, hora: d.ceremonyTime, sitio: d.ceremonyPlace, direccion: d.ceremonyAddress, mapa: d.ceremonyMapLink, foto: d.ceremonyImage },
      { clase: 'lr-recepcion', ver: d.showReception, icono: ICONOS_BODA.copas, titulo: d.receptionTitle, hora: d.receptionTime, sitio: d.receptionPlace, direccion: d.receptionAddress, mapa: d.receptionMapLink, foto: d.receptionImage },
    ].filter(l => l.ver);
  }

  ngOnInit(): void {
    if (!this.data.showIntro) this.intro = 'fuera';
    else this.bloquear(true);
    this.contar();
    this.reloj = setInterval(() => this.contar(), 1000);
  }

  ngAfterViewInit(): void {
    // En el editor las secciones se prenden y apagan
    const mirar = () => this.partes.forEach(p => this.observer.observe(p.nativeElement));
    mirar();
    this.partes.changes.subscribe(mirar);
    const vigilar = () => this.reproductor.forEach(r => this.vigia.observe(r.nativeElement));
    vigilar();
    this.reproductor.changes.subscribe(vigilar);
  }

  ngOnDestroy(): void {
    clearInterval(this.reloj);
    clearTimeout(this.espera);
    this.bloquear(false);
    this.observer.disconnect();
    this.vigia.disconnect();
  }

  abrir(): void {
    if (this.intro !== 'cerrada') return;
    this.intro = 'abriendo';
    this.bloquear(false);
    // El toque del invitado es lo que permite que el celular reproduzca la canción
    if (this.data.showMusic) this.audio?.nativeElement.play().catch(() => undefined);
    this.espera = setTimeout(() => (this.intro = 'fuera'), 2700);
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

  dos(n: number): string {
    return String(n).padStart(2, '0');
  }

  icono(nombre: IconoBoda): string {
    return this.iconos[nombre] || this.iconos.reloj;
  }

  porIndice = (i: number) => i;

  private bloquear(si: boolean): void {
    if (si === this.bloqueo) return;
    this.bloqueo = si;
    document.body.style.overflow = si ? 'hidden' : '';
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
