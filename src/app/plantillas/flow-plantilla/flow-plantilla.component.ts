import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';
import { Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountDownComponent } from '../../shared/components/count-down/count-down.component';

export type FlowPaletteName = 'forest' | 'terracotta' | 'sage';

export interface FlowPalette {
  primary: string;       // Color principal (verde, azul, etc)
  primaryLight: string;  // Versión más clara
  accent: string;        // Dorado/bronce/plata
  accentAlt: string;     // Alternativo del acento
  bg: string;            // Fondo principal (crema)
  bgAlt: string;         // Fondo alternativo
  text: string;          // Texto oscuro
  textMuted: string;     // Texto secundario
}

export interface FlowItineraryItem {
  time: string;
  label: string;
}

export interface FlowPlantillaData {
  names1?: string;
  names2?: string;
  invitationText1?: string;
  invitationText2?: string;
  dayOfWeek?: string;
  month?: string;
  dayNumber?: string;
  year?: string;
  hourLabel?: string;
  weddingDate?: string;
  musicImage?: string;
  songTitle?: string;
  songArtist?: string;
  audioSrc?: string;
  parentsTitle?: string;
  brideLabel?: string;
  brideParents?: string[];
  groomLabel?: string;
  groomParents?: string[];
  padrinosLabel?: string;
  padrinos?: string[];
  showPadrinos?: boolean;
  countdownTitle?: string;
  countdownText?: string;
  image2?: string;
  eventTitle?: string;
  eventVenue?: string;
  eventAddress?: string;
  eventHour?: string;
  eventMapLink?: string;
  eventButtonText?: string;
  // Recepción (segundo lugar)
  showReception?: boolean;
  receptionTitle?: string;
  receptionVenue?: string;
  receptionAddress?: string;
  receptionHour?: string;
  receptionMapLink?: string;
  dressTitle?: string;
  dressType?: string;
  dressColors?: string[];
  showDressColors?: boolean;
  dressNote?: string;
  showDressCodeButton?: boolean;
  dressCodeButtonText?: string;
  dressCodeButtonUrl?: string;
  quoteImage?: string;
  quote?: string;
  itineraryTitle?: string;
  itinerary?: FlowItineraryItem[];
  confirmTitle?: string;
  confirmText?: string;
  confirmButtonText?: string;
  confirmLink?: string;
  sobresTitle?: string;
  // Cuenta bancaria
  showBankAccount?: boolean;
  bankAccountTitle?: string;
  bankName?: string;
  bankAccountType?: string;
  bankAccountNumber?: string;
  bankAccountHolder?: string;
  bankAccountId?: string;
  showBankButton?: boolean;
  bankButtonText?: string;
  bankButtonUrl?: string;
  // Toggles por sección (por defecto true)
  showMusic?: boolean;
  showCountdown?: boolean;
  showImage2?: boolean;
  showEvent?: boolean;
  showDressCode?: boolean;
  showQuote?: boolean;
  showItinerary?: boolean;
  /** La mesa de cada invitado, cuando ya confirmó y tiene una. */
  showMesa?: boolean;
  showRsvp?: boolean;
  showSobres?: boolean;
  galleryImages?: string[];
  showGallery?: boolean;
  showParents?: boolean;
  closingHighlight?: string;
  closingNames?: string;
  instragramCliente?: string;
  palette?: FlowPaletteName;
  isProduction?: boolean;
  showIntroScreen?: boolean;
  showEnvelopeIntro?: boolean;
  introText?: string;
  autoPlayMusic?: boolean;
}

/** Ejemplo que se ve cuando la invitación no trae un campo (también lo usa el editor del cliente). */
export const FLOW_DEFAULT_DATA: Required<FlowPlantillaData> = {
  names1: 'Mariana',
  names2: 'Javier',
  invitationText1: 'ES UN HONOR INVITARTE A LA CELEBRACIÓN',
  invitationText2: 'DE NUESTRA BODA',
  dayOfWeek: 'SÁBADO',
  month: 'NOV',
  dayNumber: '26',
  year: '2030',
  hourLabel: '20:00 HRS.',
  weddingDate: 'November 26, 2030 20:00:00',
  musicImage: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_02.jpg',
  songTitle: 'Perfect',
  songArtist: 'Ed Sheeran',
  audioSrc: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Songs/Ed%20Sheeran%20-%20Perfect.mp3',
  parentsTitle: 'Con la bendición de nuestros padres',
  brideLabel: 'Novia',
  brideParents: ['Laura Mendoza', 'Carlos Mendoza'],
  groomLabel: 'Novio',
  groomParents: ['Marta Ríos', 'Jorge Ríos'],
  padrinosLabel: 'Padrinos',
  padrinos: ['Ana Salazar', 'Pedro Castillo'],
  showPadrinos: true,
  countdownTitle: 'Faltan pocos días',
  countdownText: 'Acompáñanos a contar los días para celebrar este momento tan especial.',
  image2: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_01.jpg',
  eventTitle: 'Ceremonia',
  eventVenue: 'Parroquia San José',
  eventAddress: 'Chía, Cundinamarca',
  eventHour: '3:00 PM',
  eventMapLink: '#',
  eventButtonText: 'Ver ubicación',
  showReception: false,
  receptionTitle: 'Recepción',
  receptionVenue: 'Hacienda Los Faroles',
  receptionAddress: 'Chía, Cundinamarca',
  receptionHour: '6:00 PM',
  receptionMapLink: '#',
  dressTitle: 'Dress Code',
  dressType: 'Semi Formal',
  dressColors: ['#2c4a2e', '#8e9d70', '#d4c4a8', '#f3efe8'],
  showDressColors: true,
  dressNote: 'Por favor, evita vestir de color verde claro, está reservado para la novia.',
  showDressCodeButton: false,
  dressCodeButtonText: 'Ver dress code',
  dressCodeButtonUrl: '#',
  quoteImage: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_01.jpg',
  quote: 'Bajo un mismo cielo escribimos nuestra historia, y esta noche queremos compartir contigo el comienzo del capítulo más hermoso.',
  itineraryTitle: 'Itinerario',
  itinerary: [
    { time: '4:00 PM', label: 'Ceremonia' },
    { time: '5:30 PM', label: 'Cóctel de bienvenida' },
    { time: '7:00 PM', label: 'Recepción' },
    { time: '9:00 PM', label: 'Fiesta' }
  ],
  confirmTitle: 'Confirma tu asistencia',
  confirmText: 'Tu respuesta nos ayudará a organizar este día con mucho cariño.',
  confirmButtonText: 'Confirmar aquí',
  confirmLink: '#',
  sobresTitle: 'Lluvia de sobres',
  showBankAccount: false,
  bankAccountTitle: 'Cuenta Bancaria',
  bankName: 'Bancolombia',
  bankAccountType: 'Ahorros',
  bankAccountNumber: '',
  bankAccountHolder: '',
  bankAccountId: '',
  showBankButton: false,
  bankButtonText: 'Ver más',
  bankButtonUrl: '#',
  showMusic: true,
  showCountdown: true,
  showImage2: true,
  showEvent: true,
  showDressCode: true,
  showQuote: true,
  showItinerary: true,
  showMesa: true,
  showRsvp: true,
  showSobres: true,
  galleryImages: [
    'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_02.jpg',
    'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_01.jpg'
  ],
  closingHighlight: 'Tenemos la luna, la música y cada detalle preparado… <br> Solo falta lo más importante: tú.',
  closingNames: 'Mariana & Javier',
  showGallery: false,
  showParents: true,
  instragramCliente: '',
  palette: 'forest',
  isProduction: false,
  showIntroScreen: false,
  showEnvelopeIntro: false,
  introText: 'Toca para entrar',
  autoPlayMusic: false,
};

@Component({
  selector: 'app-flow-plantilla',
  standalone: true,
  imports: [CommonModule, CountDownComponent, TuMesaComponent],
  templateUrl: './flow-plantilla.component.html',
  styleUrl: './flow-plantilla.component.scss'
})
export class FlowPlantillaComponent implements OnInit, OnChanges, OnDestroy {
  @Input() invitationData: Partial<FlowPlantillaData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audioPlayer') audioPlayerRef!: ElementRef<HTMLAudioElement>;

  isPlaying = false;
  isRepeat = false;
  isShuffle = false;
  progress = 0;
  currentTime = 0;
  duration = 0;
  carouselIndex = 0;
  names_invitados = '';
  private carouselInterval?: ReturnType<typeof setInterval>;
  private touchStartX = 0;

  // Sistema de paletas
  selectedPalette: FlowPaletteName = 'forest';
  isProduction = false;

  readonly paletteOptions: { key: FlowPaletteName; label: string }[] = [
    { key: 'forest', label: 'Bosque' },
    { key: 'terracotta', label: 'Terracota' },
    { key: 'sage', label: 'Salvia' }
  ];

  readonly palettes: Record<FlowPaletteName, FlowPalette> = {
    forest: {
      primary: '#2d4a3e',
      primaryLight: '#3d5f50',
      accent: '#d4af37',
      accentAlt: '#c9a227',
      bg: '#faf8f5',
      bgAlt: '#f3efe8',
      text: '#2a2a2a',
      textMuted: '#555555'
    },
    terracotta: {
      primary: '#6b3528',
      primaryLight: '#8b4a3a',
      accent: '#c9a227',
      accentAlt: '#b8860b',
      bg: '#faf8f5',
      bgAlt: '#f5efe8',
      text: '#3d2a22',
      textMuted: '#6b5248'
    },
    sage: {
      primary: '#6b7c5e',
      primaryLight: '#8a9d7a',
      accent: '#b8860b',
      accentAlt: '#a67c00',
      bg: '#faf8f5',
      bgAlt: '#f5f3ed',
      text: '#3d3d3d',
      textMuted: '#6b6b6b'
    }
  };

  get colors(): FlowPalette {
    return this.palettes[this.selectedPalette] ?? this.palettes.forest;
  }

  get paletteVars(): Record<string, string> {
    const c = this.colors;
    return {
      '--flow-primary': c.primary,
      '--flow-primary-light': c.primaryLight,
      '--flow-accent': c.accent,
      '--flow-accent-alt': c.accentAlt,
      '--flow-bg': c.bg,
      '--flow-bg-alt': c.bgAlt,
      '--flow-text': c.text,
      '--flow-text-muted': c.textMuted
    };
  }

  private readonly defaultData = FLOW_DEFAULT_DATA;

  // Estado de la pantalla de intro
  introVisible = true;
  // Estado para animar fade-out antes de ocultar la intro
  introFading = false;

  // Estado de la pantalla de intro tipo sobre
  showEnvelopeIntro = false;
  envelopeOpen = false;
  envelopeFading = false;

  get data(): Required<FlowPlantillaData> {
    const incoming = this.invitationData ?? {};
    const merged = { ...this.defaultData, ...incoming };
    return {
      ...merged,
      brideParents: incoming.brideParents?.length ? incoming.brideParents : this.defaultData.brideParents,
      groomParents: incoming.groomParents?.length ? incoming.groomParents : this.defaultData.groomParents,
      padrinos: incoming.padrinos?.length ? incoming.padrinos : this.defaultData.padrinos,
      dressColors: incoming.dressColors?.length ? incoming.dressColors : this.defaultData.dressColors,
      itinerary: incoming.itinerary?.length ? incoming.itinerary : this.defaultData.itinerary,
      galleryImages: incoming.galleryImages?.length ? incoming.galleryImages : this.defaultData.galleryImages,
      closingNames: incoming.closingNames || `${merged.names1} & ${merged.names2}`,
      showGallery: incoming.showGallery ?? this.defaultData.showGallery,
      showParents: incoming.showParents ?? this.defaultData.showParents,
      showPadrinos: incoming.showPadrinos ?? this.defaultData.showPadrinos,
    };
  }

  get weddingDate(): string {
    return this.data.weddingDate;
  }

  get songTitle(): string {
    return this.data.songTitle;
  }

  get songArtist(): string {
    return this.data.songArtist;
  }

  get audioSrc(): string {
    return this.data.audioSrc;
  }

  get galleryPhotos(): string[] {
    return this.data.galleryImages.filter(Boolean);
  }

  get showGuestInvite(): boolean {
    return Boolean(this.names_invitados);
  }

  ngOnInit(): void {
    this.showEnvelopeIntro = this.data.showEnvelopeIntro ?? false;
    this.applyConfirmation();
    this.applyPalette();
    this.startCarousel();
  }

  private tryAutoPlayMusic(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (audio) {
      void audio.play().then(() => {
        this.isPlaying = true;
      }).catch(() => {
        // Navegador bloqueó autoplay, no hacer nada
      });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['confirmation']) {
      this.applyConfirmation();
    }
    if (changes['invitationData']) {
      this.applyPalette();
      this.carouselIndex = 0;
      this.startCarousel();
    }
  }

  private applyPalette(): void {
    const palette = this.invitationData?.palette;
    if (palette && this.palettes[palette]) {
      this.selectedPalette = palette;
    }
    this.isProduction = this.invitationData?.isProduction ?? false;
  }

  setPalette(palette: FlowPaletteName): void {
    this.selectedPalette = palette;
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  nextGalleryPhoto(): void {
    if (this.galleryPhotos.length < 2) return;
    this.carouselIndex = (this.carouselIndex + 1) % this.galleryPhotos.length;
    this.startCarousel();
  }

  prevGalleryPhoto(): void {
    if (this.galleryPhotos.length < 2) return;
    this.carouselIndex =
      (this.carouselIndex - 1 + this.galleryPhotos.length) % this.galleryPhotos.length;
    this.startCarousel();
  }

  goToGalleryPhoto(index: number): void {
    if (index < 0 || index >= this.galleryPhotos.length) return;
    this.carouselIndex = index;
    this.startCarousel();
  }

  onGalleryTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? 0;
  }

  onGalleryTouchEnd(event: TouchEvent): void {
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const delta = endX - this.touchStartX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) this.nextGalleryPhoto();
    else this.prevGalleryPhoto();
  }

  private applyConfirmation(): void {
    this.names_invitados = String(this.confirmation?.names ?? '').trim();
  }

  private startCarousel(): void {
    this.stopCarousel();
    if (!this.data.showGallery || this.galleryPhotos.length < 2) return;
    this.carouselInterval = setInterval(() => {
      this.carouselIndex = (this.carouselIndex + 1) % this.galleryPhotos.length;
    }, 5000);
  }

  private stopCarousel(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  togglePlayPause(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio) return;

    // isPlaying se actualiza con los eventos play/pause del <audio> (también si cambia la canción)
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  }

  enterInvitation(): void {
    if (this.data.autoPlayMusic && this.data.showIntroScreen) {
      this.tryAutoPlayMusic();
    }
    // Iniciar animación de salida y ocultar después
    this.introFading = true;
    setTimeout(() => {
      this.introVisible = false;
      this.introFading = false;
    }, 360);
  }

  enterEnvelope(): void {
    if (this.data.autoPlayMusic) {
      this.tryAutoPlayMusic();
    }
    this.envelopeOpen = true;
    setTimeout(() => {
      this.envelopeFading = true;
      setTimeout(() => {
        this.showEnvelopeIntro = false;
        this.envelopeFading = false;
      }, 500);
    }, 800);
  }

  toggleRepeat(): void {
    this.isRepeat = !this.isRepeat;
    const audio = this.audioPlayerRef?.nativeElement;
    if (audio) {
      audio.loop = this.isRepeat;
    }
  }

  skip(seconds: number): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio || !audio.duration) return;
    audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + seconds));
    this.onTimeUpdate();
  }

  onTimeUpdate(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio?.duration) {
      this.progress = 0;
      return;
    }
    this.currentTime = audio.currentTime;
    this.duration = audio.duration;
    this.progress = (audio.currentTime / audio.duration) * 100;
  }

  onLoadedMetadata(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    this.duration = audio?.duration || 0;
  }

  onAudioEnded(): void {
    if (this.isRepeat) return;
    this.isPlaying = false;
    this.progress = 0;
    this.currentTime = 0;
  }

  seekAudio(event: MouseEvent): void {
    const audio = this.audioPlayerRef?.nativeElement;
    const track = event.currentTarget as HTMLElement;
    if (!audio || !audio.duration) return;

    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
    this.progress = ratio * 100;
    this.currentTime = audio.currentTime;
  }

  formatTime(seconds: number): string {
    if (!seconds || !isFinite(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const rest = Math.floor(seconds % 60);
    return `${minutes}:${rest.toString().padStart(2, '0')}`;
  }
}
