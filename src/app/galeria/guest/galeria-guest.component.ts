import { Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { MarcaLogoComponent } from '../../shared/marca/marca-logo.component';
import { Marca, MarcaService, SIN_MARCA } from '../../shared/marca/marca.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Gallery, GalleryGuest, GalleryPost, PreparedMedia } from '../models/galeria.models';
import { GaleriaService } from '../services/galeria.service';
import { GaleriaSessionService } from '../services/galeria-session.service';
import { MediaProcessingService } from '../services/media-processing.service';
import { ConfirmationService } from '../../shared/services/confirmation.service';
import { applyAppChrome, guestFromParty, partyPath } from '../../shared/services/event-apps';
import { PartyService } from '../../music/services/party.service';

type ViewMode = 'grid' | 'feed';
type Scope = 'all' | 'mine';

/** Cada cuánto se buscan publicaciones nuevas de otros invitados. */
const POLL_MS = 12000;
const DOUBLE_TAP_MS = 300;

@Component({
  selector: 'app-galeria-guest',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MarcaLogoComponent],
  templateUrl: './galeria-guest.component.html',
  styleUrl: './galeria-guest.component.scss',
})
export class GaleriaGuestComponent implements OnInit, OnDestroy {
  invitationId = '';
  /** Marca visible: la del planner si es marca blanca, si no InvitApp. */
  marca: Marca = SIN_MARCA;
  private readonly marcas = inject(MarcaService);

  title = '';
  gallery: Gallery | null = null;
  guest!: GalleryGuest;

  loading = true;
  notFound = false;
  /** Pasó el tiempo en que se podía ver. */
  vencido = false;
  loadError = '';

  posts: GalleryPost[] = [];
  nextCursor: string | null = null;
  loadingMore = false;
  view: ViewMode = 'grid';
  /** 'mine': solo lo que subió este invitado. */
  scope: Scope = 'all';
  loadingScope = false;
  /** El feed se abrió tocando una miniatura: "Volver" regresa a la cuadrícula donde estaba. */
  openedFromGrid = false;
  private gridScrollY = 0;

  /** Índice de la foto visible en cada carrusel (por id de post). */
  slideIndex: Record<string, number> = {};
  /** Post que muestra el corazón grande del doble toque. */
  heartBurstId: string | null = null;

  // ---------- Compositor ----------
  composerOpen = false;
  items: PreparedMedia[] = [];
  preparing = 0;
  composerErrors: string[] = [];
  caption = '';
  nameInput = '';
  emailInput = '';
  publishing = false;
  progress = 0;
  publishError = '';

  toast = '';

  /** Código de la fiesta de esta invitación, si tiene música. */
  partyCode = '';

  @ViewChild('fileInput') fileInput?: ElementRef<HTMLInputElement>;

  private observer?: IntersectionObserver;
  private pollTimer?: ReturnType<typeof setInterval>;
  private toastTimer?: ReturnType<typeof setTimeout>;
  private lastTap: { id: string; at: number } | null = null;
  private restoreChrome?: () => void;

  constructor(
    private route: ActivatedRoute,
    private zone: NgZone,
    private galeria: GaleriaService,
    private session: GaleriaSessionService,
    private media: MediaProcessingService,
    private confirmation: ConfirmationService,
    private parties: PartyService,
  ) {}

  /** El sentinel aparece cuando hay más páginas: al verse, carga la siguiente. */
  @ViewChild('sentinel') set sentinel(ref: ElementRef<HTMLElement> | undefined) {
    this.observer?.disconnect();
    if (!ref) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) this.zone.run(() => this.loadMore());
      },
      { rootMargin: '600px 0px' },
    );
    this.observer.observe(ref.nativeElement);
  }

  async ngOnInit(): Promise<void> {
    this.invitationId = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.invitationId) void this.marcas.porEvento(this.invitationId).then(m => (this.marca = m));
    this.restoreChrome = applyAppChrome('#faf7f4');
    if (this.route.snapshot.queryParamMap.get('mock')) this.galeria.useMock(this.invitationId);

    this.guest = this.session.getGuest();
    // si ya dio su nombre en la música, se le propone el mismo
    const known = this.guest.name ? null : guestFromParty();
    this.nameInput = this.guest.name || known?.name || '';
    this.emailInput = this.guest.email || known?.email || '';
    void this.loadTitle();
    this.loadParty();

    try {
      this.gallery = await this.galeria.getGallery(this.invitationId);
      const page = await this.fetchPage();
      this.posts = page.items;
      this.nextCursor = page.nextCursor;
      this.startPolling();
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 404) this.notFound = true;
      else if (error instanceof HttpErrorResponse && error.status === 410) this.vencido = true;
      else this.loadError = this.galeria.errorMessage(error, 'No pudimos cargar la galería');
    } finally {
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.restoreChrome?.();
    this.observer?.disconnect();
    clearInterval(this.pollTimer);
    clearTimeout(this.toastTimer);
    this.releasePreviews();
    document.body.style.overflow = '';
  }

  get isOpen(): boolean {
    return this.gallery?.status === 'open';
  }

  /** Link a la música de la fiesta, si la invitación tiene una. */
  get partyLink(): string[] | null {
    return this.partyCode ? partyPath(this.partyCode) : null;
  }

  get maxFiles(): number {
    return this.gallery?.limits.maxFilesPerPost ?? 10;
  }

  get isMock(): boolean {
    return this.galeria.isMock;
  }

  /** Recuadros con spinner mientras se preparan archivos. */
  get preparingSlots(): number[] {
    return Array.from({ length: this.preparing }, (_, i) => i);
  }

  get canPublish(): boolean {
    return !this.publishing && this.preparing === 0 && this.items.length > 0 && !!this.nameInput.trim();
  }

  // ---------- Carga ----------

  /** La música se enlaza sola: es la fiesta creada con el id de esta invitación. */
  private loadParty(): void {
    if (this.galeria.isMock) return;
    this.parties.getByInvitation(this.invitationId).subscribe({
      next: (party) => (this.partyCode = party.cerrada ? '' : party.code),
      error: () => (this.partyCode = ''),
    });
  }

  /** Nombres de la invitación para el encabezado (si no se encuentran, queda el título genérico). */
  private async loadTitle(): Promise<void> {
    try {
      const context = await this.confirmation.getInvitationContext(this.invitationId);
      const data = context?.data;
      this.title = [data?.names1, data?.names2].filter(Boolean).join(' & ') || data?.title || '';
    } catch {
      this.title = '';
    }
  }

  /** Pide una página del alcance actual (todas o solo las mías). */
  private async fetchPage(opts: { cursor?: string | null; after?: string | null; limit?: number } = {}) {
    const mine = this.scope === 'mine';
    const page = await this.galeria.getPosts(this.invitationId, this.guest.session_id, { ...opts, mine });
    // por si el backend todavía no filtra por `mine`
    return mine ? { ...page, items: page.items.filter((p) => p.author.isMine) } : page;
  }

  async setScope(scope: Scope): Promise<void> {
    if (this.scope === scope) return;
    this.scope = scope;
    this.openedFromGrid = false;
    this.posts = [];
    this.nextCursor = null;
    this.loadingScope = true;
    try {
      const page = await this.fetchPage();
      if (this.scope !== scope) return;
      this.posts = page.items;
      this.nextCursor = page.nextCursor;
      // si el backend no filtra, la primera página puede no traer nada propio: se sigue buscando
      if (!this.posts.length && this.nextCursor) await this.loadMore();
    } catch (error) {
      this.showToast(this.galeria.errorMessage(error, 'No se pudieron cargar las publicaciones'));
    } finally {
      if (this.scope === scope) this.loadingScope = false;
    }
  }

  async loadMore(): Promise<void> {
    if (!this.nextCursor || this.loadingMore) return;
    this.loadingMore = true;
    const scope = this.scope;
    try {
      let added = 0;
      // en "mis fotos" una página puede quedar vacía tras filtrar; se avanza hasta encontrar algo
      for (let i = 0; i < 5 && this.nextCursor && !added; i++) {
        const page = await this.fetchPage({ cursor: this.nextCursor });
        if (this.scope !== scope) return;
        const fresh = page.items.filter((p) => !this.posts.some((q) => q._id === p._id));
        this.posts = [...this.posts, ...fresh];
        this.nextCursor = page.nextCursor;
        added = fresh.length;
        if (scope === 'all') break;
      }
    } catch {
      // se reintenta la próxima vez que el sentinel entre en pantalla
    } finally {
      this.loadingMore = false;
    }
  }

  private startPolling(): void {
    this.zone.runOutsideAngular(() => {
      this.pollTimer = setInterval(() => {
        if (document.hidden || this.publishing) return;
        this.zone.run(() => void this.fetchNew());
      }, POLL_MS);
    });
  }

  private async fetchNew(): Promise<void> {
    if (this.loadingScope) return;
    const scope = this.scope;
    const newest = this.posts[0]?.createdAt;
    if (!newest) {
      const page = await this.fetchPage().catch(() => null);
      if (page && this.scope === scope && !this.posts.length) {
        this.posts = page.items;
        this.nextCursor = page.nextCursor;
      }
      return;
    }
    const page = await this.fetchPage({ after: newest, limit: 50 }).catch(() => null);
    if (this.scope !== scope) return;
    const fresh = page?.items.filter((p) => !this.posts.some((q) => q._id === p._id)) ?? [];
    if (fresh.length) this.posts = [...fresh, ...this.posts];
  }

  // ---------- Vista ----------

  setView(view: ViewMode): void {
    if (view === 'grid' && this.openedFromGrid) {
      this.backToGrid();
      return;
    }
    this.openedFromGrid = false;
    this.view = view;
  }

  /**
   * Como en Instagram: tocar una miniatura abre el feed en esa publicación.
   * Se agrega una entrada al historial para que el botón atrás del celular también vuelva.
   */
  openInFeed(post: GalleryPost): void {
    this.gridScrollY = window.scrollY;
    this.openedFromGrid = true;
    this.view = 'feed';
    history.pushState({ galeriaFeed: true }, '');
    setTimeout(() => document.getElementById(`post-${post._id}`)?.scrollIntoView({ block: 'start' }));
  }

  backToGrid(): void {
    // el popstate se encarga de volver; si no hay entrada propia en el historial, se vuelve directo
    if (history.state?.galeriaFeed) history.back();
    else this.restoreGrid();
  }

  @HostListener('window:popstate')
  onPopState(): void {
    if (this.openedFromGrid) this.restoreGrid();
  }

  private restoreGrid(): void {
    this.openedFromGrid = false;
    this.view = 'grid';
    setTimeout(() => window.scrollTo({ top: this.gridScrollY }));
  }

  onSlideScroll(post: GalleryPost, track: HTMLElement): void {
    const index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (this.slideIndex[post._id] !== index) this.slideIndex[post._id] = index;
  }

  /** Proporción del recuadro: la de la primera foto, entre 4:5 y 1.91:1 (como Instagram). */
  aspect(post: GalleryPost): number {
    const first = post.media[0];
    const ratio = first?.width && first?.height ? first.width / first.height : 1;
    return Math.min(1.91, Math.max(0.8, ratio));
  }

  trackPost(_: number, post: GalleryPost): string {
    return post._id;
  }

  // ---------- Likes ----------

  onMediaTap(post: GalleryPost): void {
    const now = Date.now();
    if (this.lastTap?.id === post._id && now - this.lastTap.at < DOUBLE_TAP_MS) {
      this.lastTap = null;
      this.heartBurstId = post._id;
      setTimeout(() => {
        if (this.heartBurstId === post._id) this.heartBurstId = null;
      }, 900);
      if (!post.liked) void this.toggleLike(post);
      return;
    }
    this.lastTap = { id: post._id, at: now };
  }

  async toggleLike(post: GalleryPost): Promise<void> {
    // se ve al instante; si el servidor falla, se revierte
    const before = { liked: post.liked, likes: post.likes };
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    try {
      const result = await this.galeria.toggleLike(post._id, this.guest.session_id);
      post.liked = result.liked;
      post.likes = result.likes;
    } catch (error) {
      post.liked = before.liked;
      post.likes = before.likes;
      this.showToast(this.galeria.errorMessage(error, 'No se pudo dar like'));
    }
  }

  async deletePost(post: GalleryPost): Promise<void> {
    if (!confirm('¿Borrar esta publicación? No se puede deshacer.')) return;
    try {
      await this.galeria.deletePost(post._id, this.guest.session_id);
      this.posts = this.posts.filter((p) => p._id !== post._id);
      this.showToast('Publicación borrada');
    } catch (error) {
      this.showToast(this.galeria.errorMessage(error, 'No se pudo borrar'));
    }
  }

  // ---------- Compositor ----------

  pickFiles(): void {
    this.fileInput?.nativeElement.click();
  }

  async onFilesSelected(input: HTMLInputElement): Promise<void> {
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (!files.length || !this.gallery) return;

    if (!this.composerOpen) {
      this.composerOpen = true;
      this.composerErrors = [];
      this.publishError = '';
      document.body.style.overflow = 'hidden';
    }

    const room = this.maxFiles - this.items.length - this.preparing;
    if (files.length > room) {
      this.composerErrors.push(`Puedes subir hasta ${this.maxFiles} archivos por publicación`);
    }

    // de a uno: preparar varias fotos grandes a la vez puede agotar la memoria del celular
    for (const file of files.slice(0, Math.max(0, room))) {
      this.preparing++;
      try {
        const item = await this.media.prepare(file, this.gallery.limits);
        if (this.composerOpen) this.items.push(item);
        else URL.revokeObjectURL(item.previewUrl);
      } catch (error) {
        this.composerErrors.push(this.galeria.errorMessage(error, `No se pudo preparar "${file.name}"`));
      } finally {
        this.preparing--;
      }
    }
  }

  removeItem(index: number): void {
    const [item] = this.items.splice(index, 1);
    if (item) URL.revokeObjectURL(item.previewUrl);
  }

  closeComposer(): void {
    if (this.publishing) return;
    this.composerOpen = false;
    this.releasePreviews();
    this.items = [];
    this.caption = '';
    this.composerErrors = [];
    this.publishError = '';
    document.body.style.overflow = '';
  }

  async publish(): Promise<void> {
    if (!this.canPublish) return;
    this.guest = this.session.saveIdentity(this.nameInput, this.emailInput);
    this.publishing = true;
    this.publishError = '';
    this.progress = 0;

    try {
      const post = await this.galeria.publish(this.invitationId, this.guest, this.caption, this.items, (fraction) =>
        this.zone.run(() => (this.progress = fraction)),
      );
      if (!this.posts.some((p) => p._id === post._id)) this.posts = [post, ...this.posts];
      this.publishing = false;
      this.closeComposer();
      this.showToast(
        post.status === 'pending'
          ? 'Listo. Tu publicación se verá cuando los anfitriones la aprueben.'
          : '¡Publicado! 🎉',
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      this.publishing = false;
      this.publishError = this.galeria.errorMessage(error, 'No se pudo publicar. Intenta de nuevo.');
    }
  }

  private releasePreviews(): void {
    this.items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
  }

  // ---------- Utilidades ----------

  showToast(message: string): void {
    this.toast = message;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toast = ''), 3500);
  }

  initial(name: string): string {
    return (name || '?').trim().charAt(0).toUpperCase();
  }

  timeAgo(date: string): string {
    const seconds = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return 'ahora';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `hace ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `hace ${hours} h`;
    const days = Math.floor(hours / 24);
    return days === 1 ? 'ayer' : `hace ${days} días`;
  }

  duration(seconds?: number): string {
    const total = Math.round(seconds ?? 0);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  }
}
