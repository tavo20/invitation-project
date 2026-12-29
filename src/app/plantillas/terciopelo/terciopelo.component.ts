import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';

export type TerciopeloIcono = 'copas' | 'anillos' | 'iglesia' | 'camara' | 'cena' | 'baile' | 'torta' | 'fiesta' | 'reloj';

export type TerciopeloTono = 'vinotinto' | 'esmeralda' | 'noche' | 'terracota' | 'ciruela';

export interface TerciopeloMomento {
  time: string;
  label: string;
  icon: TerciopeloIcono;
}

export interface TerciopeloData {
  palette: TerciopeloTono;
  names1: string;
  names2: string;
  heroText: string;
  /** De aquí salen la cuenta regresiva y la fecha escrita: no hay que mantener dos. */
  weddingDate: string;
  showIntro: boolean;
  introText: string;
  showMusic: boolean;
  audioSrc: string;
  audioName: string;
  showWelcome: boolean;
  welcomeTitle: string;
  welcomeText: string;
  showCountdown: boolean;
  countdownTitle: string;
  showParents: boolean;
  parentsTitle: string;
  parents1: string[];
  parents2: string[];
  showItinerary: boolean;
  itineraryTitle: string;
  itinerary: TerciopeloMomento[];
  showMesa: boolean;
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
  /** Vacío: la recepción sale sin imagen. */
  receptionImage: string;
  showGallery: boolean;
  galleryTitle: string;
  galleryImages: string[];
  showDressCode: boolean;
  dressTitle: string;
  dressText: string;
  dressColors: string[];
  dressImages: string[];
  showGift: boolean;
  giftTitle: string;
  giftText: string;
  confirmTitle: string;
  confirmText: string;
  confirmButton: string;
  confirmLink: string;
  showClosing: boolean;
  closingText: string;
  isProduction: boolean;
}

/** Ejemplo que se ve cuando la invitación no trae un campo (también lo usa el editor del cliente). */
export const TERCIOPELO_DEFAULT_DATA: TerciopeloData = {
  palette: 'vinotinto',
  names1: 'Antonia',
  names2: 'Martín',
  heroText: 'Los invitan a su boda',
  weddingDate: '2027-07-17T16:00:00',
  showIntro: true,
  introText: 'Toca el sello para abrir',
  showMusic: true,
  audioSrc: 'assets/songs/thinking_out.mp3',
  audioName: 'Thinking Out Loud',
  showWelcome: true,
  welcomeTitle: '¡Queridos invitados!',
  welcomeText: 'Nos hará muy felices compartir con ustedes un día tan especial: el día de nuestra boda.',
  showCountdown: true,
  countdownTitle: 'Faltan',
  showParents: true,
  parentsTitle: 'Con la bendición de nuestros padres',
  parents1: ['Lucía Restrepo', 'Andrés Salazar'],
  parents2: ['Marta Quintero', 'Jorge Botero'],
  showItinerary: true,
  itineraryTitle: 'Programa del día',
  itinerary: [
    { time: '3:30 p. m.', label: 'Llegada de invitados', icon: 'copas' },
    { time: '4:00 p. m.', label: 'Ceremonia', icon: 'anillos' },
    { time: '6:00 p. m.', label: 'Cena', icon: 'cena' },
    { time: '8:00 p. m.', label: 'Fiesta', icon: 'fiesta' },
  ],
  showMesa: true,
  showCeremony: true,
  ceremonyTitle: 'Ceremonia',
  ceremonyTime: '4:00 p. m.',
  ceremonyPlace: 'Parroquia San José',
  ceremonyAddress: 'Calle 5 # 3-20, La Calera',
  ceremonyMapLink: 'https://maps.google.com/?q=La+Calera+Cundinamarca',
  ceremonyImage: '',
  showReception: true,
  receptionTitle: 'Recepción',
  receptionTime: '6:00 p. m.',
  receptionPlace: 'Hacienda El Rosal',
  receptionAddress: 'Vereda San José, La Calera',
  receptionMapLink: 'https://maps.google.com/?q=La+Calera+Cundinamarca',
  receptionImage: 'assets/terciopelo/hacienda.webp',
  showGallery: true,
  galleryTitle: 'Nosotros',
  galleryImages: [1, 2, 3, 4].map(n => `assets/terciopelo/foto-${n}.webp`),
  showDressCode: true,
  dressTitle: 'Código de vestuario',
  dressText: 'Formal. Nos encantará verlos con los colores de nuestra boda.',
  // Vacío: salen los del tono elegido
  dressColors: [],
  dressImages: [],
  showGift: true,
  giftTitle: 'Lluvia de sobres',
  giftText: 'Su presencia es nuestro mejor regalo. Si quieren tener un detalle con nosotros, habrá un cofre para sobres.',
  confirmTitle: 'Confirma tu asistencia',
  confirmText: 'Cuéntanos si podrás acompañarnos.',
  confirmButton: 'Confirmar',
  confirmLink: '#',
  showClosing: true,
  closingText: '¡Los esperamos con todo el corazón!',
  isProduction: false,
};

/** Cada tono trae sus flores y su sello en assets/terciopelo/*-<tono>.webp; los dibujos a tinta toman el color. */
export const TERCIOPELO_TONOS: Record<TerciopeloTono, { nombre: string; vino: string; hondo: string; tinta: string; vestuario: string[] }> = {
  vinotinto: { nombre: 'Vinotinto', vino: '#682a34', hondo: '#54202a', tinta: '#5b2a31', vestuario: ['#682a34', '#a9606a', '#cdb196', '#efe3d3'] },
  esmeralda: { nombre: 'Esmeralda', vino: '#2a4739', hondo: '#20382d', tinta: '#294035', vestuario: ['#2a4739', '#5f806f', '#cdb196', '#efe3d3'] },
  noche: { nombre: 'Azul noche', vino: '#2b3b54', hondo: '#202e43', tinta: '#29354a', vestuario: ['#2b3b54', '#5f7291', '#cdb196', '#efe3d3'] },
  terracota: { nombre: 'Terracota', vino: '#824c3e', hondo: '#6e4035', tinta: '#754a3e', vestuario: ['#824c3e', '#c38574', '#cdb196', '#efe3d3'] },
  ciruela: { nombre: 'Ciruela', vino: '#4f364e', hondo: '#3f2a3f', tinta: '#473246', vestuario: ['#4f364e', '#8a6c89', '#cdb196', '#efe3d3'] },
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

@Component({
  selector: 'app-terciopelo',
  standalone: true,
  imports: [CommonModule, TuMesaComponent],
  templateUrl: './terciopelo.component.html',
  styleUrl: './terciopelo.component.scss',
})
export class TerciopeloComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() invitationData: Partial<TerciopeloData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audio') audio?: ElementRef<HTMLAudioElement>;
  @ViewChild('carrete') carrete?: ElementRef<HTMLElement>;
  @ViewChildren('aparece') partes!: QueryList<ElementRef<HTMLElement>>;

  intro: 'cerrada' | 'abriendo' | 'fuera' = 'cerrada';
  sonando = false;
  foto = 0;
  /** Tono probado con los botones de la muestra; no se guarda. */
  probado: TerciopeloTono | null = null;
  readonly tonos = TERCIOPELO_TONOS;
  readonly nombresTono = Object.keys(TERCIOPELO_TONOS) as TerciopeloTono[];
  readonly dibujoLugar = TERCIOPELO_DEFAULT_DATA.receptionImage;
  cuenta = { dias: 0, horas: 0, min: 0, seg: 0 };

  /** Trazos de 48×48 para los momentos del programa. */
  readonly iconos: Record<TerciopeloIcono, string> = {
    copas: 'M12 7l9 3-3 11a5.5 5.5 0 0 1-10.600-3zM36 7l-9 3 3 11a5.500 5.500 0 0 0 10.600-3zM12.500 23.500L9 36M5 35l8 2.200M35.500 23.500L39 36M43 35l-8 2.200M10 13.500l9 2.600M38 13.500l-9 2.600M24 3v4',
    anillos: 'M29 29a11 11 0 1 1-22 0 11 11 0 0 1 22 0zM41 29a11 11 0 1 1-22 0 11 11 0 0 1 22 0zM14 12l4 5 4-5-2-3h-4z',
    iglesia: 'M24 4v9M20.500 7h7M14 24l10-10 10 10M16 22v20M32 22v20M6 42V31l10-5M42 42V31l-10-5M4 42h40M20.500 42v-7a3.500 3.500 0 0 1 7 0v7M24 24v3',
    camara: 'M6 15h9l3-5h12l3 5h9v24H6zM32 26a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM37 20h1',
    cena: 'M6 33a18 17 0 0 1 36 0zM3 37h42M24 16v-3M26.500 11a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM13 28a11 10 0 0 1 7-7',
    baile: 'M18 36V11l20-4v25M18 18l20-4M18 36a5 4 0 1 1-10 0 5 4 0 0 1 10 0zM38 32a5 4 0 1 1-10 0 5 4 0 0 1 10 0z',
    torta: 'M8 41V30h32v11M13 30V20h22v10M18 20v-7h12v7M24 13V8M4 41h40M8 34c4 4 6-1 8 0s4 3 8 0 5 3 8 0 5 2 8 0',
    fiesta: 'M38 26a14 14 0 1 1-28 0 14 14 0 0 1 28 0zM24 4v8M10.500 22h27M10.500 30h27M24 12c-8 8-8 20 0 28M24 12c8 8 8 20 0 28M40 8v6M37 11h6M7 7v4M5 9h4',
    reloj: 'M42 24a18 18 0 1 1-36 0 18 18 0 0 1 36 0zM24 13v11l7 5',
  };

  private reloj?: ReturnType<typeof setInterval>;
  private pase?: ReturnType<typeof setInterval>;
  private espera?: ReturnType<typeof setTimeout>;
  private bloqueo = false;
  private readonly observer = new IntersectionObserver(
    entradas => entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      this.observer.unobserve(e.target);
    }),
    { threshold: 0.12 },
  );

  get data(): TerciopeloData {
    return { ...TERCIOPELO_DEFAULT_DATA, ...(this.invitationData ?? {}) };
  }

  get tono(): TerciopeloTono {
    const t = this.probado || this.data.palette;
    return this.tonos[t] ? t : 'vinotinto';
  }

  get colores(): Record<string, string> {
    const t = this.tonos[this.tono];
    return { '--vino': t.vino, '--vino-hondo': t.hondo, '--tinta': t.tinta };
  }

  get coloresVestuario(): string[] {
    return this.data.dressColors?.length ? this.data.dressColors : this.tonos[this.tono].vestuario;
  }

  pieza(nombre: 'esquina-peonias' | 'esquina-ramas' | 'sello'): string {
    return `assets/terciopelo/${nombre}${this.tono === 'vinotinto' ? '' : '-' + this.tono}.webp`;
  }

  get fecha(): string {
    const f = new Date(this.data.weddingDate);
    return isNaN(f.getTime()) ? '' : `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`;
  }

  /** Nombres largos en letra más pequeña, para que no se partan. */
  get largo(): number {
    return Math.max(this.data.names1?.length || 0, this.data.names2?.length || 0);
  }

  get fotosVestuario(): string[] {
    return (this.data.dressImages || []).filter(Boolean).slice(0, 3);
  }

  get fotos(): string[] {
    return (this.data.galleryImages || []).filter(Boolean);
  }

  get padres(): string[][] {
    return [this.data.parents1, this.data.parents2].map(l => (l || []).filter(Boolean)).filter(l => l.length);
  }

  ngOnInit(): void {
    if (!this.data.showIntro) this.intro = 'fuera';
    else this.bloquear(true);
    this.contar();
    this.reloj = setInterval(() => this.contar(), 1000);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.pase = setInterval(() => this.pasarSola(), 4500);
  }

  ngAfterViewInit(): void {
    const mirar = () => this.partes.forEach(p => this.observer.observe(p.nativeElement));
    mirar();
    // En el editor las secciones se prenden y apagan
    this.partes.changes.subscribe(mirar);
  }

  ngOnDestroy(): void {
    clearInterval(this.reloj);
    clearInterval(this.pase);
    clearTimeout(this.espera);
    this.observer.disconnect();
    this.bloquear(false);
  }

  abrir(): void {
    if (this.intro !== 'cerrada') return;
    this.intro = 'abriendo';
    this.bloquear(false);
    // El toque del invitado es lo que permite que el celular reproduzca la canción
    if (this.data.showMusic) this.audio?.nativeElement.play().catch(() => undefined);
    this.espera = setTimeout(() => (this.intro = 'fuera'), 1900);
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

  icono(m: TerciopeloMomento): string {
    return this.iconos[m.icon] || this.iconos.reloj;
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
