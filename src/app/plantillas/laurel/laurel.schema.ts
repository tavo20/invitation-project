import { TemplateSchema } from '../../editor/editor.models';

const MOSTRAR = 'Mostrar esta sección';
const MAPA = 'https://maps.app.goo.gl/…';
const SIN_MAPA = 'Si lo dejas vacío, el botón no sale.';

/** Campos de Laurel que el cliente puede cambiar desde su link de edición. */
export const LAUREL_SCHEMA: TemplateSchema = {
  sections: [
    {
      title: 'Tono',
      preview: '.lr-portada',
      fields: [
        {
          key: 'palette', type: 'select', label: 'Color de la invitación',
          options: [
            { value: 'esmeralda', label: 'Esmeralda' },
            { value: 'noche', label: 'Azul noche' },
            { value: 'vinotinto', label: 'Vinotinto' },
            { value: 'terracota', label: 'Terracota' },
            { value: 'negro', label: 'Negro' },
          ],
        },
      ],
    },
    {
      title: 'Portada',
      preview: '.lr-portada',
      fields: [
        { key: 'names1', type: 'text', label: 'Nombre 1', max: 24 },
        { key: 'names2', type: 'text', label: 'Nombre 2', max: 24 },
        { key: 'heroText', type: 'text', label: 'Frase sobre los nombres', max: 40 },
        { key: 'weddingDate', type: 'datetime', label: 'Fecha y hora de la boda', hint: 'La fecha de la portada y la cuenta regresiva salen de aquí.' },
        { key: 'heroImage', type: 'image', label: 'Foto de portada', hint: 'Vertical, con ustedes en el centro. Mínimo 1080 px de ancho.', aspect: '6/7', optional: true },
      ],
    },
    {
      title: 'Sobre de entrada',
      fields: [
        { key: 'showIntro', type: 'toggle', label: 'Abrir la invitación con el sobre', hint: 'No sale en esta vista previa. Lo ves al abrir el link de la invitación.', controlsSection: true },
        { key: 'introText', type: 'text', label: 'Texto debajo de los nombres', max: 40 },
      ],
    },
    {
      title: 'Música',
      preview: '.player',
      fields: [
        { key: 'showMusic', type: 'toggle', label: 'Música en la invitación', controlsSection: true },
        { key: 'musicTitle', type: 'text', label: 'Texto sobre la canción', max: 30 },
        { key: 'audioSrc', type: 'audio', nameKey: 'audioName', label: 'Canción', hint: 'MP3 o M4A, máximo 10 MB y 6 minutos. Empieza cuando el invitado abre el sobre.' },
      ],
    },
    {
      title: 'Bienvenida',
      preview: '.lr-bienvenida',
      fields: [
        { key: 'showWelcome', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'welcomeTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'welcomeText', type: 'textarea', label: 'Mensaje', max: 300 },
        { key: 'welcomeImage', type: 'image', label: 'Foto debajo del mensaje', hint: 'Opcional. Vertical, con ustedes en el centro.', aspect: '4/5', optional: true },
      ],
    },
    {
      title: 'Pasaje bíblico',
      preview: '.lr-pasaje',
      fields: [
        { key: 'showVerse', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'verseText', type: 'textarea', label: 'Pasaje', max: 300 },
        { key: 'verseRef', type: 'text', label: 'Cita', hint: 'Libro, capítulo y versículo.', max: 40 },
      ],
    },
    {
      title: 'Cuenta regresiva',
      preview: '.lr-cuenta',
      fields: [
        { key: 'showCountdown', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'countdownTitle', type: 'text', label: 'Título', max: 40 },
      ],
    },
    {
      title: 'Padres',
      preview: '.lr-padres',
      fields: [
        { key: 'showParents', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'parentsTitle', type: 'text', label: 'Título', max: 60 },
        { key: 'parents1', type: 'textList', label: 'Primera familia', itemLabel: 'Nombre', max: 40, maxItems: 3, addLabel: 'Agregar nombre' },
        { key: 'parents2', type: 'textList', label: 'Segunda familia', itemLabel: 'Nombre', max: 40, maxItems: 3, addLabel: 'Agregar nombre' },
      ],
    },
    {
      title: 'Ceremonia',
      preview: '.lr-ceremonia',
      fields: [
        { key: 'showCeremony', type: 'toggle', label: 'Mostrar la ceremonia', controlsSection: true },
        { key: 'dayTitle', type: 'text', label: 'Título de la sección', hint: 'Sale sobre la ceremonia y la recepción.', max: 30 },
        { key: 'ceremonyTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'ceremonyTime', type: 'text', label: 'Hora', max: 20 },
        { key: 'ceremonyPlace', type: 'text', label: 'Nombre del lugar', max: 60 },
        { key: 'ceremonyAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'ceremonyMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
        { key: 'ceremonyImage', type: 'image', label: 'Foto', hint: 'Opcional. Mejor horizontal.', aspect: '4/3', optional: true },
      ],
    },
    {
      title: 'Recepción',
      preview: '.lr-recepcion',
      fields: [
        { key: 'showReception', type: 'toggle', label: 'Mostrar la recepción', controlsSection: true },
        { key: 'receptionTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'receptionTime', type: 'text', label: 'Hora', max: 20 },
        { key: 'receptionPlace', type: 'text', label: 'Nombre del lugar', max: 60 },
        { key: 'receptionAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'receptionMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
        { key: 'receptionImage', type: 'image', label: 'Foto', hint: 'Opcional. Mejor horizontal.', aspect: '4/3', optional: true },
      ],
    },
    {
      title: 'Itinerario',
      preview: '.lr-programa',
      fields: [
        { key: 'showItinerary', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'itineraryTitle', type: 'text', label: 'Título', max: 30 },
        {
          key: 'itinerary', type: 'list', label: 'Momentos', maxItems: 10, addLabel: 'Agregar momento',
          itemFields: [
            { key: 'time', label: 'Hora', max: 12 },
            { key: 'label', label: 'Momento', max: 40 },
            {
              key: 'icon', label: 'Ícono',
              options: [
                { value: 'reloj', label: 'Reloj' },
                { value: 'copas', label: 'Copas' },
                { value: 'anillos', label: 'Anillos' },
                { value: 'iglesia', label: 'Iglesia' },
                { value: 'camara', label: 'Fotos' },
                { value: 'cena', label: 'Cena' },
                { value: 'baile', label: 'Música' },
                { value: 'torta', label: 'Torta' },
                { value: 'fiesta', label: 'Fiesta' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Mesa del invitado',
      preview: '.tu-mesa',
      fields: [
        { key: 'showMesa', type: 'toggle', label: 'Mostrar a cada invitado su mesa', hint: 'La ve quien ya confirmó y tiene mesa asignada. La de la vista previa es un ejemplo.' },
      ],
    },
    {
      title: 'Código de vestuario',
      preview: '.lr-vestuario',
      fields: [
        { key: 'showDressCode', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'dressTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'dressText', type: 'textarea', label: 'Texto', max: 200 },
        { key: 'dressColors', type: 'colors', label: 'Colores sugeridos', hint: 'Si no agregas ninguno, salen los del tono de la invitación.', maxItems: 6 },
      ],
    },
    {
      title: 'Fotos',
      preview: '.lr-fotos',
      fields: [
        { key: 'showGallery', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'galleryTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'galleryImages', type: 'images', label: 'Fotos del carrusel', hint: 'La sección sale cuando subes la primera foto. Mejor verticales, mínimo 1080 px de ancho.', maxItems: 8 },
      ],
    },
    {
      title: 'Regalos',
      preview: '.lr-regalo',
      fields: [
        { key: 'showGift', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'giftTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'giftText', type: 'textarea', label: 'Texto', hint: 'Opcional.', max: 300 },
        { key: 'giftImage', type: 'image', label: 'Código QR', hint: 'Opcional. Súbelo si quieren recibir regalos por transferencia.', aspect: '1/1', optional: true },
      ],
    },
    {
      title: 'Confirmación',
      preview: '.lr-confirma',
      fields: [
        { key: 'confirmTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'confirmText', type: 'textarea', label: 'Texto', hint: 'Puedes incluir la fecha límite para confirmar.', max: 200 },
        { key: 'confirmButton', type: 'text', label: 'Texto del botón', max: 24 },
      ],
    },
    {
      title: 'Frase',
      preview: '.lr-frase',
      fields: [
        { key: 'showQuote', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'quoteText', type: 'textarea', label: 'Frase', max: 160 },
      ],
    },
    {
      title: 'Cierre',
      preview: '.lr-cierre',
      fields: [
        { key: 'showClosing', type: 'toggle', label: 'Mostrar mensaje final' },
        { key: 'closingTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'closingText', type: 'text', label: 'Mensaje final', max: 60 },
        { key: 'closingImage', type: 'image', label: 'Foto de cierre', hint: 'Vertical, con ustedes en el centro.', aspect: '6/7', optional: true },
      ],
    },
  ],
};
