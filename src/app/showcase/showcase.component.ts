import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ClientService } from '../shared/services/client.service';
import { lastValueFrom } from 'rxjs';

interface PlantillaCard {
  nombre: string;
  estilo: string;
  descripcion: string;
  imagen: string;
  link: string;
  tags: string[];
  category: string;
}

@Component({
  selector: 'app-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './showcase.component.html',
  styleUrl: './showcase.component.scss'
})
export class ShowcaseComponent {
  selectedCategory = 'Todas';

  public showShowcase: boolean = false;
  public showPrices: boolean = false;
  /** El link de bodas (?tipo=boda) se comparte con wedding planners: muestra lo que incluye, sin el precio al público. */
  public sinPrecio = false;
  public showImage: boolean = false;
  public imgPartner: string = '';
  public marca: string = '';
  /** Partner con marca blanca: no se muestra InvitApp. */
  public marcaBlanca = false;
  public showName: boolean = false;
  public showFooterInvitapp: boolean = false;
  public heightImg: string | number | null = null;
  public widthImg: string | number | null = null;


  /** Lo que trae el plan Invitación. */
  readonly beneficios = [
    { titulo: 'Diseño a tu medida', texto: 'Tus nombres, fotos, colores y textos en el estilo que elijas.', icono: 'M12 20s-7.5-4.6-7.5-10A4.25 4.25 0 0 1 12 7.3 4.25 4.25 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z' },
    { titulo: 'Entrada animada y tu canción', texto: 'Se abre con un toque y empieza a sonar la música que escojas.', icono: 'M3.5 6.5h17v12h-17zM3.5 7l8.5 6.5L20.5 7' },
    { titulo: 'Confirmación de asistencia', texto: 'Cada invitado responde desde su celular y ves la lista al instante.', icono: 'M4 12.5l5 5L20 6.5' },
    { titulo: 'Organización de mesas', texto: 'Creas las mesas con su cupo, sientas a cada grupo y nombras capitán.', icono: 'M12 7.5c4.7 0 8.5 1.3 8.5 3s-3.8 3-8.5 3-8.5-1.3-8.5-3 3.8-3 8.5-3ZM12 13.5V20M8.5 20h7' },
    { titulo: 'Listas en Excel y PDF', texto: 'Descargas invitados y mesas, listos para el salón o el organizador.', icono: 'M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 15.5h6' },
    { titulo: 'Fecha, lugar y mapa', texto: 'Cuenta regresiva, itinerario y botón para llegar sin perderse.', icono: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z' },
    { titulo: 'Un solo link', texto: 'Lo envías por WhatsApp y abre en cualquier celular, sin descargar nada.', icono: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1' },
    { titulo: 'Siempre actualizada', texto: 'Si cambia la hora o el lugar, todos ven la versión nueva en el mismo link.', icono: 'M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15' },
  ];

  /** Lo que se suma al pasar al plan Completa. */
  readonly extras = [
    { titulo: 'Álbum de fotos con QR', texto: 'Tus invitados suben sus fotos de la fiesta a un álbum privado.', icono: 'M3.5 8h4l1.5-2.5h6L16.5 8h4v11h-17zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z' },
    { titulo: 'Música con el DJ', texto: 'Piden canciones desde el celular y el DJ las recibe en vivo.', icono: 'M9 17.5V5.5l10.5-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19.5 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z' },
  ];

  plantillas: PlantillaCard[] = [
    {
      nombre: 'Laurel',
      estilo: 'Cinco tonos',
      descripcion: 'Un sobre con sello dorado que se toca para abrir, sus iniciales en una corona de laurel, fotos grandes y su canción en la portada. Con ceremonia, recepción, itinerario y cinco tonos: esmeralda, azul noche, vinotinto, terracota y negro.',
      imagen: 'assets/laurel/galeria.webp',
      link: '/laurel',
      tags: ['Sobre', 'Música', 'Fotos', 'Itinerario'],
      category: 'Boda'
    },
    {
      nombre: 'Terciopelo',
      estilo: 'Cinco tonos',
      descripcion: 'Papel con flores en relieve y un sello que se toca para abrir. Con ceremonia, recepción, carrusel de fotos y cinco tonos: vinotinto, esmeralda, azul noche, terracota y ciruela.',
      imagen: 'assets/terciopelo/portada.webp',
      link: '/terciopelo',
      tags: ['Sello', 'Música', 'Carrusel', 'Cinco tonos'],
      category: 'Boda'
    },
    {
      nombre: 'Elegante Clásico',
      estilo: 'Negro & Dorado',
      descripcion: 'Caligrafía romántica, fotos a pantalla completa con efecto parallax y detalles dorados. Perfecta para bodas clásicas y sofisticadas.',
      imagen: 'assets/our-nataly/main.jpeg',
      link: '/gerson-nataly',
      tags: ['Parallax', 'Música', 'Countdown', 'Animaciones'],
      category: 'Boda'
    },
    {
      nombre: 'Rústico Natural',
      estilo: 'Verde Oliva',
      descripcion: 'Tonos verdes terrosos, iconos artesanales y ramitas decorativas. Ideal para bodas campestres y al aire libre.',
      imagen: 'assets/new-claude-our/portada.jpg',
      link: '/gabriel-andrea',
      tags: ['Parallax', 'Música', 'Countdown', 'Iconos SVG'],
      category: 'Boda'
    },
    {
      nombre: 'Celestial Nocturno',
      estilo: 'Azul Noche & Plata',
      descripcion: 'Fondo azul noche con detalles plateados, foto enmarcada en arco, timeline del evento e iconos estelares. Para bodas nocturnas y elegantes.',
      imagen: 'assets/new-claude-our/basic_02.jpg',
      link: '/azul-gris-colores',
      tags: ['Fondo Oscuro', 'Arco Decorativo', 'Timeline', 'Iconos Estelares'],
      category: 'Boda'
    },
    // {
    //   nombre: 'Azul Gris Colores',
    //   estilo: 'Azul & Gris',
    //   descripcion: 'Copia de la plantilla celestial con arco fotográfico, timeline, countdown e iconos estelares, lista para personalizar.',
    //   imagen: 'assets/new-claude-our/basic_02.jpg',
    //   link: '/azul-gris-colores',
    //   tags: ['Azul', 'Gris', 'Timeline', 'Countdown'],
    //   category: 'Boda'
    // },
    {
      nombre: 'Botánico Dorado',
      estilo: 'Dorado & Hojas',
      descripcion: 'Monograma circular con las iniciales de la pareja, nombres en caligrafía sobre hojas decorativas y tonos dorados cálidos. Un clásico romántico.',
      imagen: 'assets/images/main-photo.png',
      link: '/our',
      tags: ['Monograma', 'Música', 'Countdown', 'Dress Code'],
      category: 'Boda'
    },
    // {
    //   nombre: 'Sobre Amanecer',
    //   estilo: 'Borgoña & Floral',
    //   descripcion: 'Portada tipo sobre con solapa triangular, nombres en caligrafía y ramo acuarela en la base. Paleta dinámica para cambiar el color del sobre.',
    //   imagen: 'assets/sobre-amanecer/rama.svg',
    //   link: '/sobre-amanecer',
    //   tags: ['Sobre', 'Floral', 'Colores dinámicos'],
    //   category: 'Boda'
    // },
    {
      nombre: 'Neblina',
      estilo: 'Azul & Rosa',
      descripcion: 'Diseñada para bodas: portada cinematográfica, tonos azules elegantes, RSVP en modal y lluvia de sobres con estilo. Pensada para un look sofisticado y actual.',
      imagen: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Cliente_Marca/Artur/Examples/neblina_01.jpg',
      link: '/neblina',
      tags: ['Neblina', 'Azul', 'Rosa', 'RSVP', 'Lluvia de Sobres'],
      category: 'Boda'
    },
    // {
    //   nombre: 'Deluxe Black',
    //   estilo: 'Negro & Dorado',
    //   descripcion: 'Inspirada en una invitación premium tipo deluxe: hero oscuro, cartas elegantes, modales interactivos y animaciones suaves para una experiencia más sofisticada.',
    //   imagen: 'assets/15_02/Portada_2.jpeg',
    //   link: '/xv-deluxe-black',
    //   tags: ['Deluxe', 'Black Theme', 'Modals', 'Animaciones'],
    //   category: 'Quinceañera'
    // },
    // {
    //   nombre: 'Aquarelle',
    //   estilo: 'Rosa & Salvia',
    //   descripcion: 'Estilo acuarela con flores botánicas, sello circular, arco fotográfico, countdown, itinerario tipo grid, sobre animado para confirmación y cuenta para lluvia de sobres.',
    //   imagen: 'assets/images/main-photo.png',
    //   link: '/aquarelle',
    //   tags: ['Acuarela', 'Floral', 'Countdown', 'Itinerario', 'Sobre Animado'],
    //   category: 'Boda'
    // },
    // {
    //   nombre: 'XV Años Elegante',
    //   estilo: 'Champagne & Marfil',
    //   descripcion: 'Diseñada para quinceañeras: itinerario con horarios, confirmación interactiva por WhatsApp, botón para copiar cuenta y hashtag para redes. Elegancia en tonos champagne.',
    //   imagen: 'assets/15_01/gabi_portada.jpeg',
    //   link: '/laura-juan-2',
    //   tags: ['XV Años', 'Itinerario', 'RSVP Interactivo', 'Copiar Cuenta'],
    //   category: 'Quinceañera'
    // },
    {
      nombre: 'Flow',
      estilo: 'Verde & Blanco',
      descripcion: 'Diseñada para bodas: portada cinematográfica, tonos azules elegantes, RSVP en modal y lluvia de sobres con estilo. Pensada para un look sofisticado y actual.',
      imagen: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Banco_Fotos/flow_02.jpg',
      link: '/gus-gi',
      tags: ['Flow', 'Verde', 'Blanco', 'RSVP', 'Lluvia de Sobres'],
      category: 'Boda'
    },
    {
      nombre: 'Sobre Amanecer',
      estilo: 'Borgoña & Floral',
      descripcion: 'Portada tipo sobre con solapa triangular, nombres en caligrafía y ramo acuarela en la base. Paleta dinámica para cambiar el color del sobre.',
      imagen: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/carru_2.jpeg',
      link: '/sobre-amanecer',
      tags: ['Sobre', 'Floral', 'Colores dinámicos'],
      category: 'Boda'
    },
    {
      nombre: 'Arco Verde',
      estilo: 'Verde & Blanco',
      descripcion: 'Portada con foto en arco y "Save the Date", panel verde con ceremonia y recepción, dress code con paleta de colores, itinerario con iconos y cuenta regresiva. Fresca y elegante.',
      imagen: 'https://iapmyqlwifdhvuksabgt.supabase.co/storage/v1/object/public/invitation/Cliente_Marca/Artur/Examples/folow_03.jpg',
      link: '/arco-verde',
      tags: ['Arco', 'Música', 'Itinerario', 'Countdown', 'Dress Code'],
      category: 'Boda'
    },
    // Quinceañeras: van después de todas las de boda
    {
      nombre: 'XV Carmesí',
      estilo: 'Cinco tonos',
      descripcion: 'La pantalla es un sobre de terciopelo con sello dorado: al abrirlo sale la foto y se vuelve la portada. Rosas, marco antiguo, carrusel, itinerario y cinco tonos: rosa, carmesí, negro y rojo, morado y azul.',
      imagen: 'assets/carmesi/galeria.webp',
      link: '/xv-carmesi',
      tags: ['Sobre animado', 'Música', 'Carrusel', 'Cinco tonos'],
      category: 'Quinceañera'
    },
    {
      nombre: 'Princesa',
      estilo: 'Cuatro tonos',
      descripcion: 'La reja de un palacio se abre y llega una carroza entre pétalos. Quinceañera ilustrada, mariposas, marco dorado, itinerario, carrusel de fotos y cuatro tonos: rosa, lila, azul y champaña.',
      imagen: 'assets/princesa/galeria.webp',
      link: '/princesa',
      tags: ['Entrada animada', 'Música', 'Carrusel', 'Cuatro tonos'],
      category: 'Quinceañera'
    },
    {
      nombre: 'Acuarela',
      estilo: 'Tres tonos',
      descripcion: 'Un sobre que se abre entre pétalos, flores en acuarela y la foto con borde de papel rasgado. Con su canción, cuenta regresiva, itinerario ilustrado, lluvia de sobres y tres tonos: azul, lila y rosa.',
      imagen: 'assets/acuarela/galeria.webp',
      link: '/acuarela',
      tags: ['Sobre', 'Música', 'Itinerario', 'Tres tonos'],
      category: 'Quinceañera'
    },
    {
      nombre: 'Gala',
      estilo: 'Cuatro tonos',
      descripcion: 'Dos puertas florales que se abren entre brillos dorados y una quinceañera ilustrada con el vestido del color que elijas. Con recepción, itinerario de gala, código de vestuario y cuatro tonos: esmeralda, vinotinto, azul y lila.',
      imagen: 'assets/gala/galeria.webp',
      link: '/gala',
      tags: ['Entrada animada', 'Música', 'Itinerario', 'Cuatro tonos'],
      category: 'Quinceañera'
    },
    {
      nombre: 'Porcelana',
      estilo: 'Cinco tonos',
      descripcion: 'Un papel que se rasga entre mariposas, tarjetas de marco ornamental, encaje y pájaros en acuarela. Con reproductor, recepción, itinerario, carrusel de fotos y cinco tonos: azul, lila, rosa, verde salvia y champaña.',
      imagen: 'assets/porcelana/galeria.webp',
      link: '/porcelana',
      tags: ['Entrada animada', 'Música', 'Carrusel', 'Cinco tonos'],
      category: 'Quinceañera'
    },
    {
      nombre: 'Rosedal',
      estilo: 'Cinco tonos',
      descripcion: 'Unas puertas de jardín se abren y dejan pasar por un arco de rosas en acuarela. Con reproductor, misa y recepción, itinerario, paleta de colores y cinco tonos: durazno, rosa, lila, azul y vinotinto.',
      imagen: 'assets/rosedal/galeria.webp',
      link: '/rosedal',
      tags: ['Entrada animada', 'Música', 'Itinerario', 'Cinco tonos'],
      category: 'Quinceañera'
    },
  ];

  cliente: string = '';

  constructor(private route: ActivatedRoute, private clientService: ClientService) {
    this.selectedCategory = this.categoriaDelLink();
    this.sinPrecio = this.selectedCategory === 'Boda';
    this.start();

  }

  public async start() {
    try {
      this.cliente = this.route.snapshot.paramMap.get('cliente') || '';

      const cliente_data = await lastValueFrom(this.clientService.getClientBySlug(this.cliente));
      // const cliente_data = this.clientes_data.find((cliente: any) => cliente.slug === this.cliente);
      if (cliente_data) {
        const { showPrices, img, marca, showFooter, heightImg, widthImg, marcaBlanca } = cliente_data.data ?? {};
        this.marcaBlanca = !!marcaBlanca;
        this.showShowcase = true;
        this.showPrices = showPrices || false;
        // this.showImage = cliente_data.img;
        this.imgPartner = img || '';
        this.marca = marca || '';
        this.heightImg = heightImg ?? cliente_data.heightImg ?? null;
        this.widthImg = widthImg ?? cliente_data.widthImg ?? null;
        // this.showName = cliente_data.showName;
        this.showFooterInvitapp = !this.marcaBlanca && (showFooter || false);
      }
      else {
        this.showPrices = true;
        this.showImage = false;
        this.imgPartner = '';
        this.marca = '';
        this.showName = false;
        this.showFooterInvitapp = true;
        this.heightImg = null;
        this.widthImg = null;
      }
    } catch (error) {
      this.showPrices = true;
      this.showImage = false;
      this.imgPartner = '';
      this.marca = '';
      this.showName = false;
      this.showFooterInvitapp = true;
      this.heightImg = null;
      this.widthImg = null;

      console.error(error);
    }

  }

  get partnerImageStyle(): Record<string, string> {
    const style: Record<string, string> = {};
    const height = this.toCssSize(this.heightImg);
    const width = this.toCssSize(this.widthImg);
    if (height) style['height'] = height;
    if (width) style['width'] = width;
    return style;
  }

  private toCssSize(value: unknown): string | null {
    if (value == null || value === '') return null;
    if (typeof value === 'number' && Number.isFinite(value)) return `${value}px`;
    const text = String(value).trim();
    if (!text) return null;
    if (/^\d+(\.\d+)?$/.test(text)) return `${text}px`;
    return text;
  }

  get categories(): string[] {
    return ['Todas', ...new Set(this.plantillas.map((plantilla) => plantilla.category))];
  }

  get filteredPlantillas(): PlantillaCard[] {
    if (this.selectedCategory === 'Todas') {
      return this.plantillas;
    }

    return this.plantillas.filter((plantilla) => plantilla.category === this.selectedCategory);
  }

  /** Filtro con el que abre la galería: ?tipo=15 o ?tipo=boda. Sin él, o con otro valor, salen todas. */
  private categoriaDelLink(): string {
    const tipo = (this.route.snapshot.queryParamMap.get('tipo') || '').trim().toLowerCase();
    if (['15', 'xv', 'quince', 'quinceañera', 'quinceanera'].includes(tipo)) return 'Quinceañera';
    if (['boda', 'bodas'].includes(tipo)) return 'Boda';
    return 'Todas';
  }

  /** Baja a la sección sin recargar: con <base href="/"> el link #precios perdería el filtro. */
  irAPrecios(e: Event): void {
    e.preventDefault();
    document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
  }
}
