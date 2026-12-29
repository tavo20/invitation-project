import { TuMesaComponent } from '../../shared/tu-mesa/tu-mesa.component';
import { Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlorSobreComponent } from './flor-sobre/flor-sobre.component';

type PaletteName = 'burgundy' | 'navy' | 'forest' | 'slate' | 'lilac';

interface FlowerPalette {
  deep: string;
  dark: string;
  mid: string;
  bright: string;
  light: string;
  soft: string;
  vein: string;
  veinSoft: string;
  stamen: string;
  centerLight: string;
  centerMid: string;
  centerDark: string;
  shadow: string;
}

interface InvitationPalette {
  color: string;
  sombra: string;
  luz: string;
  sombraProfunda: string;
  paper: string;
  text: string;
  flower: FlowerPalette;
}

interface SobreAmanecerData {
  names1: string;
  names2: string;
  date: string;
  palette: PaletteName;
  inicial1?: string;
  inicial2?: string;
  announceTitle?: string;
  announceMessage?: string;
  heroImage?: string;
  musicLabel?: string;
  audioSrc?: string;
  audioName?: string;
  openHint?: string;
  letterKicker?: string;
  scrollHint?: string;
  playMusicOnOpen?: boolean;
  storyText?: string;
  month?: string;
  dayOfWeek?: string;
  dayNumber?: string;
  year?: string;
  weddingDate?: string;
  eventsImage?: string;
  eventsImages?: string[];
  ceremonyTime?: string;
  ceremonyTitle?: string;
  ceremonyPlace?: string;
  ceremonyArea?: string;
  ceremonyMapLink?: string;
  receptionTime?: string;
  receptionTitle?: string;
  receptionPlace?: string;
  receptionArea?: string;
  receptionMapLink?: string;
  eventButtonLabel?: string;
  itineraryTitle?: string;
  itinerary?: ItineraryItem[];
  confirmTitle?: string;
  confirmText?: string;
  confirmButtonText?: string;
  confirmLink?: string;
  dressTitle?: string;
  dressType?: string;
  dressNote?: string;
  dressImage?: string;
  dressColors?: string[];
  giftTitle?: string;
  closingImage?: string;
  noKidsTitle?: string;
  noKidsText?: string;
  presenceText?: string;
  thanksText?: string;
  showMusic?: boolean;
  showStory?: boolean;
  showCountdown?: boolean;
  showEventsPhotos?: boolean;
  showCeremony?: boolean;
  showReception?: boolean;
  showItinerary?: boolean;
  /** La mesa de cada invitado, cuando ya confirmó y tiene una. */
  showMesa?: boolean;
  showDressCode?: boolean;
  showGift?: boolean;
  showClosingPhoto?: boolean;
  showNoKids?: boolean;
  /** Invitación real: esconde el selector de paleta de la demo. */
  isProduction?: boolean;
}

interface ItineraryItem {
  time: string;
  label: string;
  icon: 'rings' | 'cheers' | 'arch' | 'dance' | 'dinner' | 'party' | 'clock';
}

/** Ejemplo de la plantilla: se usa en lo que la invitación no traiga y para arrancar el editor. */
export const SOBRE_AMANECER_DEFAULT_DATA: SobreAmanecerData = {
  names1: 'Marcos',
  names2: 'Mariana',
  date: '06.12.2025',
  palette: 'burgundy',
  inicial1: 'M',
  inicial2: 'M',
  announceTitle: '¡NOS CASAMOS!',
  announceMessage: 'No lo creían, pero nuestro día llegó.',
  heroImage: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_2_neblina.jpeg',
  musicLabel: 'Dale play a nuestra canción',
  openHint: 'Toca para abrir',
  letterKicker: 'Te invitamos a nuestra boda',
  scrollHint: 'Desliza para ver más',
  playMusicOnOpen: true,
  audioSrc: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Songs/Fonseca%20-%20Prometo%20(LyricLetra).mp3',
  audioName: 'Prometo - Fonseca',
  storyText: 'Nuestra historia continúa... por ello, con el amor que nos une, la bendición de Dios y el apoyo de nuestros padres, uniremos nuestras vidas y queremos que seas parte de este nuevo capítulo.',
  month: 'ENERO',
  dayOfWeek: 'SÁBADO',
  dayNumber: '24',
  year: '2027',
  weddingDate: 'January 24, 2027 16:00:00',
  eventsImage: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_neblina.jpeg',
  eventsImages: [
    'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_neblina.jpeg',
    'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_2_neblina.jpeg',
    'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_neblina.jpeg'
  ],
  ceremonyTime: '4:30 pm',
  ceremonyTitle: 'CEREMONIA CIVIL',
  ceremonyPlace: 'IGLESIA MACARENA',
  ceremonyArea: 'Miraflores',
  ceremonyMapLink: '#',
  receptionTime: '6:30 pm',
  receptionTitle: 'RECEPCIÓN',
  receptionPlace: 'CONDOMINIO URUBÓ',
  receptionArea: 'Miraflores',
  receptionMapLink: '#',
  eventButtonLabel: 'Ver ubicación',
  itineraryTitle: 'ITINERARIO DE ACTIVIDADES',
  itinerary: [
    { time: '6:30', label: 'CEREMONIA CIVIL', icon: 'rings' },
    { time: '6:50', label: 'CÓCTEL DE BIENVENIDA', icon: 'cheers' },
    { time: '7:30', label: 'INGRESO DE LOS ESPOSOS', icon: 'arch' },
    { time: '7:35', label: 'PRIMER BAILE Y BRINDIS', icon: 'dance' },
    { time: '8:30', label: 'CENA', icon: 'dinner' },
    { time: '10:00', label: 'FIESTA', icon: 'party' },
    { time: '3:00 a.m.', label: 'FIN', icon: 'clock' }
  ],
  confirmTitle: 'CONFIRMAR ASISTENCIA',
  confirmText: 'Agradecemos que confirmes tu asistencia antes del 27 de diciembre',
  confirmButtonText: 'Confirmar aquí',
  confirmLink: '#',
  dressTitle: 'CÓDIGO DE VESTIMENTA',
  dressType: 'Formal',
  dressNote: 'Con mucho cariño, les pedimos evitar prendas en color blanco y tonos similares.',
  dressImage: 'assets/sobre-amanecer/dress-code.svg',
  dressColors: ['#2f4a32', '#8a9468', '#c9b58a', '#f4f0e6'],
  giftTitle: 'LLUVIA DE SOBRES',
  closingImage: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/portada_neblina.jpeg',
  noKidsTitle: 'SIN NIÑOS',
  noKidsText: 'Un evento para adultos está en camino. ¡Así que prepárense para una noche llena de diversión! Dejemos a los niños en casa esta vez.',
  presenceText: 'ESPERAMOS CONTAR CON SU PRESENCIA',
  thanksText: 'Muchas Gracias!',
  showMusic: true,
  showStory: true,
  showCountdown: true,
  showEventsPhotos: true,
  showCeremony: true,
  showReception: true,
  showItinerary: true,
  showMesa: true,
  showDressCode: true,
  showGift: true,
  showClosingPhoto: true,
  showNoKids: true,
  isProduction: false
};

const MESES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
const DIAS = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];

/**
 * El editor guarda la fecha como "2027-06-12T16:30:00": de ahí salen mes, día y año, para que no
 * se contradigan con la cuenta regresiva. Con otros formatos se respetan los textos de la invitación.
 */
function dateParts(weddingDate?: string): Partial<SobreAmanecerData> {
  if (!weddingDate || !/^\d{4}-\d{2}-\d{2}T/.test(weddingDate)) return {};
  const date = new Date(weddingDate);
  if (Number.isNaN(date.getTime())) return {};
  return {
    month: MESES[date.getMonth()],
    dayOfWeek: DIAS[date.getDay()],
    dayNumber: `${date.getDate()}`,
    year: `${date.getFullYear()}`
  };
}

@Component({
  selector: 'app-sobre-amanecer',
  standalone: true,
  imports: [CommonModule, FlorSobreComponent, TuMesaComponent],
  templateUrl: './sobre-amanecer.component.html',
  styleUrl: './sobre-amanecer.component.scss'
})
export class SobreAmanecerComponent implements OnInit, OnChanges, OnDestroy {
  @Input() invitationData: Partial<SobreAmanecerData> | null = null;
  @Input() confirmation: any = null;
  @ViewChild('audioPlayer') audioPlayerRef!: ElementRef<HTMLAudioElement>;

  selectedPalette: PaletteName = 'burgundy';
  isPlaying = false;

  /** Estado del sobre de portada: cerrado → abriéndose → abierto */
  envelopeState: 'closed' | 'opening' | 'open' = 'closed';
  private envelopeTimer: ReturnType<typeof setTimeout> | null = null;
  progress = 0;
  days = 0;
  hours = 0;
  minutes = 0;
  seconds = 0;
  private countdownInterval?: ReturnType<typeof setInterval>;
  carouselIndex = 0;
  private carouselInterval?: ReturnType<typeof setInterval>;
  private touchStartX = 0;

  readonly palettes: Record<PaletteName, InvitationPalette> = {
    burgundy: {
      color: '#633642',
      sombra: '#44222b',
      luz: '#733f4d',
      sombraProfunda: '#562c37',
      paper: '#f6f1ea',
      text: '#ffffff',
      flower: {
        deep: '#3b0f19',
        dark: '#6e192c',
        mid: '#ad2844',
        bright: '#d94867',
        light: '#f27d97',
        soft: '#ffa3b8',
        vein: '#ff8da3',
        veinSoft: '#ffccd7',
        stamen: '#fff3b0',
        centerLight: '#ffd54f',
        centerMid: '#ff9800',
        centerDark: '#e65100',
        shadow: '#1e050b'
      }
    },
    navy: {
      color: '#24344d',
      sombra: '#141e30',
      luz: '#314463',
      sombraProfunda: '#182436',
      paper: '#f4f2ee',
      text: '#ffffff',
      flower: {
        deep: '#0b1424',
        dark: '#152744',
        mid: '#2a4d7a',
        bright: '#4a74a8',
        light: '#7ea4d4',
        soft: '#b7d0ec',
        vein: '#9fc0e8',
        veinSoft: '#d5e6f7',
        stamen: '#e8f0ff',
        centerLight: '#f0d9a0',
        centerMid: '#d4a24c',
        centerDark: '#8c5e1f',
        shadow: '#060b14'
      }
    },
    forest: {
      color: '#2f4d3b',
      sombra: '#1c3024',
      luz: '#3e634d',
      sombraProfunda: '#233a2c',
      paper: '#f4f3ec',
      text: '#ffffff',
      flower: {
        deep: '#102018',
        dark: '#1c3a28',
        mid: '#2f6a48',
        bright: '#4d8f66',
        light: '#7db892',
        soft: '#b5d9c2',
        vein: '#8fc9a4',
        veinSoft: '#d2ecdb',
        stamen: '#f1f5d8',
        centerLight: '#f0e2a8',
        centerMid: '#c9a63d',
        centerDark: '#7a5f16',
        shadow: '#08140e'
      }
    },
    slate: {
      color: '#434850',
      sombra: '#2b2f34',
      luz: '#575d66',
      sombraProfunda: '#363a40',
      paper: '#f3f2ef',
      text: '#ffffff',
      flower: {
        deep: '#1a1c1f',
        dark: '#2f3338',
        mid: '#4f565f',
        bright: '#727a85',
        light: '#9aa2ad',
        soft: '#c7ccd3',
        vein: '#b0b7c0',
        veinSoft: '#e0e3e8',
        stamen: '#f2f0e8',
        centerLight: '#e8d9b0',
        centerMid: '#c4a66a',
        centerDark: '#7d6434',
        shadow: '#0d0e10'
      }
    },
    lilac: {
      color: '#ae9bc2',
      sombra: '#937ea8',
      luz: '#c9b8d8',
      sombraProfunda: '#826e98',
      paper: '#f7f3f9',
      text: '#ffffff',
      flower: {
        deep: '#5c4b6c',
        dark: '#7a688c',
        mid: '#ae9bc2',
        bright: '#c4b3d4',
        light: '#d8cce4',
        soft: '#efe8f5',
        vein: '#cbbdd8',
        veinSoft: '#f3eef7',
        stamen: '#fbf8fd',
        centerLight: '#f0d9a0',
        centerMid: '#d4a24c',
        centerDark: '#8c5e1f',
        shadow: '#6b5b7a'
      }
    }
  };

  readonly paletteOptions: { key: PaletteName; label: string }[] = [
    { key: 'burgundy', label: 'Borgoña' },
    { key: 'navy', label: 'Navy' },
    { key: 'forest', label: 'Bosque' },
    { key: 'slate', label: 'Gris' },
    // { key: 'lilac', label: 'Lila' }
  ];

  private readonly defaultData = SOBRE_AMANECER_DEFAULT_DATA;

  get data(): SobreAmanecerData {
    const merged = { ...this.defaultData, ...(this.invitationData ?? {}) };
    return {
      ...merged,
      ...dateParts(this.invitationData?.weddingDate),
      inicial1: merged.inicial1 || merged.names1?.charAt(0)?.toUpperCase() || 'A',
      inicial2: merged.inicial2 || merged.names2?.charAt(0)?.toUpperCase() || 'V',
      itinerary: Array.isArray(merged.itinerary) ? merged.itinerary : this.defaultData.itinerary,
      dressColors: Array.isArray(merged.dressColors) ? merged.dressColors : this.defaultData.dressColors
    };
  }

  get eventPhotos(): string[] {
    const incomingImages = this.invitationData?.eventsImages;
    if (Array.isArray(incomingImages) && incomingImages.length) {
      return incomingImages.filter(Boolean);
    }
    if (this.invitationData?.eventsImage) {
      return [this.invitationData.eventsImage];
    }
    // lista vacía a propósito: no mostrar las fotos de ejemplo
    if (Array.isArray(incomingImages)) return [];
    const defaults = this.defaultData.eventsImages?.filter(Boolean) ?? [];
    if (defaults.length) return defaults;
    return this.data.eventsImage ? [this.data.eventsImage, this.data.eventsImage, this.data.eventsImage] : [];
  }

  get colors(): InvitationPalette {
    return this.palettes[this.selectedPalette] ?? this.palettes.burgundy;
  }

  get paletteVars(): Record<string, string> {
    const colors = this.colors;
    const flower = colors.flower;
    return {
      '--sobre-color': colors.color,
      '--sobre-sombra': colors.sombra,
      '--sobre-luz': colors.luz,
      '--sobre-sombra-profunda': colors.sombraProfunda,
      '--paper': colors.paper,
      '--texto-color': colors.text,
      '--story-bg': colors.luz,
      '--flor-deep': flower.deep,
      '--flor-dark': flower.dark,
      '--flor-mid': flower.mid,
      '--flor-bright': flower.bright,
      '--flor-light': flower.light,
      '--flor-soft': flower.soft,
      '--flor-vein': flower.vein,
      '--flor-vein-soft': flower.veinSoft,
      '--flor-stamen': flower.stamen,
      '--flor-center-light': flower.centerLight,
      '--flor-center-mid': flower.centerMid,
      '--flor-center-dark': flower.centerDark,
      '--flor-shadow': flower.shadow
    };
  }

  ngOnInit(): void {
    this.applyIncomingPalette();
    this.startCountdown();
    this.startCarousel();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invitationData']) {
      this.applyIncomingPalette();
      this.startCountdown();
      this.carouselIndex = 0;
      this.startCarousel();
    }
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
    if (this.envelopeTimer) {
      clearTimeout(this.envelopeTimer);
    }
    this.stopCarousel();
  }

  openEnvelope(): void {
    if (this.envelopeState !== 'closed') return;
    this.envelopeState = 'opening';
    // Abrir el sobre es un gesto del invitado: el navegador permite iniciar la música aquí.
    if (this.data.playMusicOnOpen !== false) {
      this.startMusic();
    }
    this.envelopeTimer = setTimeout(() => (this.envelopeState = 'open'), 3300);
  }

  private startMusic(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio || !this.data.audioSrc || this.isPlaying) return;
    audio.play().catch(() => undefined);
  }

  nextEventPhoto(): void {
    if (this.eventPhotos.length < 2) return;
    this.carouselIndex = (this.carouselIndex + 1) % this.eventPhotos.length;
    this.startCarousel();
  }

  prevEventPhoto(): void {
    if (this.eventPhotos.length < 2) return;
    this.carouselIndex =
      (this.carouselIndex - 1 + this.eventPhotos.length) % this.eventPhotos.length;
    this.startCarousel();
  }

  goToEventPhoto(index: number): void {
    if (index < 0 || index >= this.eventPhotos.length) return;
    this.carouselIndex = index;
    this.startCarousel();
  }

  onCarouselTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? 0;
  }

  onCarouselTouchEnd(event: TouchEvent): void {
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const delta = endX - this.touchStartX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) this.nextEventPhoto();
    else this.prevEventPhoto();
  }

  private startCarousel(): void {
    this.stopCarousel();
    if (this.eventPhotos.length < 2) return;
    this.carouselInterval = setInterval(() => {
      this.carouselIndex = (this.carouselIndex + 1) % this.eventPhotos.length;
    }, 5000);
  }

  private stopCarousel(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  setPalette(palette: PaletteName): void {
    this.selectedPalette = palette;
  }

  togglePlayPause(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio || !this.data.audioSrc) return;

    // isPlaying lo actualizan los eventos (play)/(pause) del <audio>,
    // así el botón no queda marcado si el navegador bloquea la reproducción.
    if (audio.paused) {
      audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }

  onTimeUpdate(): void {
    const audio = this.audioPlayerRef?.nativeElement;
    if (!audio || !audio.duration) {
      this.progress = 0;
      return;
    }
    this.progress = (audio.currentTime / audio.duration) * 100;
  }

  onAudioEnded(): void {
    this.isPlaying = false;
    this.progress = 0;
  }

  seekAudio(event: MouseEvent): void {
    const audio = this.audioPlayerRef?.nativeElement;
    const track = event.currentTarget as HTMLElement;
    if (!audio || !audio.duration) return;

    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
    this.progress = ratio * 100;
  }

  formatCount(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  private applyIncomingPalette(): void {
    const incoming = this.data.palette;
    if (incoming && this.palettes[incoming]) {
      this.selectedPalette = incoming;
    }
  }

  private startCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }

    const target = new Date(this.data.weddingDate || '').getTime();
    if (Number.isNaN(target)) return;

    const tick = () => {
      const distance = target - Date.now();
      if (distance <= 0) {
        this.days = 0;
        this.hours = 0;
        this.minutes = 0;
        this.seconds = 0;
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        return;
      }
      this.days = Math.floor(distance / (1000 * 60 * 60 * 24));
      this.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      this.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      this.seconds = Math.floor((distance % (1000 * 60)) / 1000);
    };

    tick();
    this.countdownInterval = setInterval(tick, 1000);
  }
}
