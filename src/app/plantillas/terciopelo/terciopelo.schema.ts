import { TemplateSchema } from '../../editor/editor.models';

const MOSTRAR = 'Mostrar esta sección';
const MAPA = 'https://maps.app.goo.gl/…';
const SIN_MAPA = 'Si lo dejas vacío, el botón no sale.';

/** Campos de Terciopelo que el cliente puede cambiar desde su link de edición. */
export const TERCIOPELO_SCHEMA: TemplateSchema = {
  sections: [
    {
      title: 'Tono',
      preview: '.tc-portada',
      fields: [
        {
          key: 'palette', type: 'select', label: 'Color de la invitación',
          options: [
            { value: 'vinotinto', label: 'Vinotinto' },
            { value: 'esmeralda', label: 'Esmeralda' },
            { value: 'noche', label: 'Azul noche' },
            { value: 'terracota', label: 'Terracota' },
            { value: 'ciruela', label: 'Ciruela' },
          ],
        },
      ],
    },
    {
      title: 'Portada',
      preview: '.tc-portada',
      fields: [
        { key: 'names1', type: 'text', label: 'Nombre 1', max: 24 },
        { key: 'names2', type: 'text', label: 'Nombre 2', max: 24 },
        { key: 'heroText', type: 'text', label: 'Frase debajo de los nombres', max: 40 },
        { key: 'weddingDate', type: 'datetime', label: 'Fecha y hora de la boda', hint: 'La fecha de la portada y la cuenta regresiva salen de aquí.' },
      ],
    },
    {
      title: 'Entrada con sello',
      fields: [
        { key: 'showIntro', type: 'toggle', label: 'Abrir la invitación con el sello', hint: 'No sale en esta vista previa. La ves al abrir el link de la invitación.', controlsSection: true },
        { key: 'introText', type: 'text', label: 'Texto debajo del sello', max: 40 },
      ],
    },
    {
      title: 'Música',
      fields: [
        { key: 'showMusic', type: 'toggle', label: 'Música en la invitación', controlsSection: true },
        { key: 'audioSrc', type: 'audio', nameKey: 'audioName', label: 'Canción', hint: 'MP3 o M4A, máximo 10 MB y 6 minutos. Empieza cuando el invitado toca el sello.' },
      ],
    },
    {
      title: 'Bienvenida',
      preview: '.tc-bienvenida',
      fields: [
        { key: 'showWelcome', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'welcomeTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'welcomeText', type: 'textarea', label: 'Mensaje', max: 300 },
      ],
    },
    {
      title: 'Cuenta regresiva',
      preview: '.tc-cuenta',
      fields: [
        { key: 'showCountdown', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'countdownTitle', type: 'text', label: 'Título', max: 40 },
      ],
    },
    {
      title: 'Padres',
      preview: '.tc-padres',
      fields: [
        { key: 'showParents', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'parentsTitle', type: 'text', label: 'Título', max: 60 },
        { key: 'parents1', type: 'textList', label: 'Primera familia', itemLabel: 'Nombre', max: 40, maxItems: 3, addLabel: 'Agregar nombre' },
        { key: 'parents2', type: 'textList', label: 'Segunda familia', itemLabel: 'Nombre', max: 40, maxItems: 3, addLabel: 'Agregar nombre' },
      ],
    },
    {
      title: 'Programa',
      preview: '.tc-programa',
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
      title: 'Ceremonia',
      preview: '.tc-ceremonia',
      fields: [
        { key: 'showCeremony', type: 'toggle', label: 'Mostrar la ceremonia', controlsSection: true },
        { key: 'ceremonyTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'ceremonyTime', type: 'text', label: 'Hora', max: 20 },
        { key: 'ceremonyPlace', type: 'text', label: 'Nombre del lugar', max: 60 },
        { key: 'ceremonyAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'ceremonyMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
        { key: 'ceremonyImage', type: 'image', label: 'Foto', hint: 'Opcional. Sin foto sale un ícono. Mejor horizontal.', aspect: '4/3', optional: true },
      ],
    },
    {
      title: 'Recepción',
      preview: '.tc-recepcion',
      fields: [
        { key: 'showReception', type: 'toggle', label: 'Mostrar la recepción', controlsSection: true },
        { key: 'receptionTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'receptionTime', type: 'text', label: 'Hora', max: 20 },
        { key: 'receptionPlace', type: 'text', label: 'Nombre del lugar', max: 60 },
        { key: 'receptionAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'receptionMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
        { key: 'receptionImage', type: 'image', label: 'Imagen del lugar', hint: 'Deja el dibujo, sube una foto horizontal o quítala.', aspect: '4/3', optional: true },
      ],
    },
    {
      title: 'Fotos',
      preview: '.tc-fotos',
      fields: [
        { key: 'showGallery', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'galleryTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'galleryImages', type: 'images', label: 'Fotos del carrusel', hint: 'Mejor verticales: se recortan a formato 3:4. JPG o PNG, mínimo 1080 px de ancho.', maxItems: 8 },
      ],
    },
    {
      title: 'Código de vestuario',
      preview: '.tc-vestuario',
      fields: [
        { key: 'showDressCode', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'dressTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'dressText', type: 'textarea', label: 'Texto', max: 200 },
        { key: 'dressColors', type: 'colors', label: 'Colores sugeridos', hint: 'Si no agregas ninguno, salen los del tono de la invitación.', maxItems: 6 },
        { key: 'dressImages', type: 'images', label: 'Fotos de ejemplo', hint: 'Opcional: hasta 3 fotos verticales de telas o trajes.', maxItems: 3 },
      ],
    },
    {
      title: 'Regalos',
      preview: '.tc-regalo',
      fields: [
        { key: 'showGift', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'giftTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'giftText', type: 'textarea', label: 'Texto', max: 300 },
      ],
    },
    {
      title: 'Confirmación',
      preview: '.tc-confirma',
      fields: [
        { key: 'confirmTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'confirmText', type: 'textarea', label: 'Texto', hint: 'Puedes incluir la fecha límite para confirmar.', max: 200 },
        { key: 'confirmButton', type: 'text', label: 'Texto del botón', max: 24 },
      ],
    },
    {
      title: 'Cierre',
      preview: '.tc-cierre',
      fields: [
        { key: 'showClosing', type: 'toggle', label: 'Mostrar mensaje final', controlsSection: true },
        { key: 'closingText', type: 'textarea', label: 'Mensaje final', max: 120 },
      ],
    },
  ],
};
