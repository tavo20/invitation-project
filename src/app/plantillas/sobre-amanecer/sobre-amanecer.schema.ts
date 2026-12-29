import { TemplateSchema } from '../../editor/editor.models';

/** Campos de Sobre Amanecer que el cliente puede cambiar desde su link de edición. */
export const SOBRE_AMANECER_SCHEMA: TemplateSchema = {
  sections: [
    {
      title: 'Sobre de entrada',
      preview: '.envelope',
      fields: [
        { key: 'names1', type: 'text', label: 'Nombre 1', max: 24 },
        { key: 'names2', type: 'text', label: 'Nombre 2', max: 24 },
        { key: 'date', type: 'text', label: 'Fecha escrita', hint: 'Sale en el sobre y al final, ej. 12.06.2027', max: 30 },
        { key: 'openHint', type: 'text', label: 'Texto para abrir el sobre', max: 30 },
        { key: 'letterKicker', type: 'text', label: 'Texto de la carta', hint: 'Se ve cuando el sobre se abre.', max: 40 },
      ],
    },
    {
      title: 'Color',
      preview: '.envelope',
      fields: [
        {
          key: 'palette',
          type: 'select',
          label: 'Color del sobre y la invitación',
          options: [
            { value: 'burgundy', label: 'Borgoña' },
            { value: 'navy', label: 'Navy' },
            { value: 'forest', label: 'Bosque' },
            { value: 'slate', label: 'Gris' },
          ],
        },
      ],
    },
    {
      title: 'Anuncio y foto principal',
      preview: '.announce-section',
      fields: [
        { key: 'inicial1', type: 'text', label: 'Inicial 1', max: 2 },
        { key: 'inicial2', type: 'text', label: 'Inicial 2', max: 2 },
        { key: 'announceTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'announceMessage', type: 'textarea', label: 'Mensaje', max: 160 },
        { key: 'heroImage', type: 'image', label: 'Foto principal', hint: 'Usa una foto vertical, con ustedes en el centro: los bordes pueden recortarse. JPG o PNG, mínimo 1080 px de ancho.', aspect: '3/4' },
      ],
    },
    {
      title: 'Música',
      preview: '.story-section',
      fields: [
        { key: 'showMusic', type: 'toggle', label: 'Música en la invitación', controlsSection: true },
        { key: 'audioSrc', type: 'audio', nameKey: 'audioName', label: 'Canción', hint: 'MP3 o M4A, máximo 10 MB y 6 minutos.' },
        { key: 'playMusicOnOpen', type: 'toggle', label: 'Que suene al abrir el sobre' },
        { key: 'musicLabel', type: 'text', label: 'Texto del reproductor', max: 40 },
      ],
    },
    {
      title: 'Fecha y cuenta regresiva',
      preview: '.date-block',
      fields: [
        { key: 'weddingDate', type: 'datetime', label: 'Fecha y hora de la boda', hint: 'De aquí salen el mes, el día, el año y la cuenta regresiva.' },
        { key: 'showCountdown', type: 'toggle', label: 'Mostrar cuenta regresiva' },
      ],
    },
    {
      title: 'Nuestra historia',
      preview: '.story-text',
      fields: [
        { key: 'showStory', type: 'toggle', label: 'Mostrar este texto', controlsSection: true },
        { key: 'storyText', type: 'textarea', label: 'Texto', max: 500 },
      ],
    },
    {
      title: 'Fotos',
      preview: '.events-photo-wrap',
      fields: [
        { key: 'showEventsPhotos', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'eventsImages', type: 'images', label: 'Fotos del carrusel', hint: 'JPG o PNG, mínimo 1080 px de ancho.', maxItems: 6 },
      ],
    },
    {
      title: 'Ceremonia',
      preview: '.event-block--ceremony',
      fields: [
        { key: 'showCeremony', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'ceremonyTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'ceremonyTime', type: 'text', label: 'Hora', max: 12 },
        { key: 'ceremonyPlace', type: 'text', label: 'Lugar', max: 60 },
        { key: 'ceremonyArea', type: 'text', label: 'Barrio, ciudad o dirección', max: 100 },
        { key: 'ceremonyMapLink', type: 'url', label: 'Link de Google Maps', placeholder: 'https://maps.app.goo.gl/…', hint: 'Si lo dejas vacío, el botón no sale.' },
      ],
    },
    {
      title: 'Recepción',
      preview: '.event-block--reception',
      fields: [
        { key: 'showReception', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'receptionTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'receptionTime', type: 'text', label: 'Hora', max: 12 },
        { key: 'receptionPlace', type: 'text', label: 'Lugar', max: 60 },
        { key: 'receptionArea', type: 'text', label: 'Barrio, ciudad o dirección', max: 100 },
        { key: 'receptionMapLink', type: 'url', label: 'Link de Google Maps', placeholder: 'https://maps.app.goo.gl/…', hint: 'Si lo dejas vacío, el botón no sale.' },
      ],
    },
    {
      title: 'Itinerario',
      preview: '.itinerary-section',
      fields: [
        { key: 'showItinerary', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'itineraryTitle', type: 'text', label: 'Título', max: 40 },
        {
          key: 'itinerary',
          type: 'list',
          label: 'Momentos',
          itemFields: [
            { key: 'time', label: 'Hora', max: 12 },
            { key: 'label', label: 'Momento', max: 40 },
            {
              key: 'icon',
              label: 'Ícono',
              options: [
                { value: 'clock', label: 'Reloj' },
                { value: 'rings', label: 'Anillos' },
                { value: 'cheers', label: 'Copas' },
                { value: 'arch', label: 'Arco de flores' },
                { value: 'dance', label: 'Baile' },
                { value: 'dinner', label: 'Cena' },
                { value: 'party', label: 'Fiesta' },
              ],
            },
          ],
          maxItems: 10,
          addLabel: 'Agregar momento',
        },
      ],
    },
    {
      title: 'Mesa del invitado',
      preview: '.tu-mesa',
      fields: [
        {
          key: 'showMesa', type: 'toggle', label: 'Mostrar a cada invitado su mesa',
          hint: 'La ve quien ya confirmó y tiene mesa asignada. La de la vista previa es un ejemplo.',
        },
      ],
    },
    {
      title: 'Confirmar asistencia',
      preview: '.rsvp-section',
      fields: [
        { key: 'confirmTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'confirmText', type: 'textarea', label: 'Texto', hint: 'Incluye la fecha límite para confirmar.', max: 200 },
        { key: 'confirmButtonText', type: 'text', label: 'Texto del botón', max: 24 },
      ],
    },
    {
      title: 'Código de vestimenta',
      preview: '.dress-section',
      fields: [
        { key: 'showDressCode', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'dressTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'dressType', type: 'text', label: 'Tipo de vestimenta', max: 40 },
        { key: 'dressColors', type: 'colors', label: 'Colores sugeridos', maxItems: 6 },
        { key: 'dressNote', type: 'textarea', label: 'Nota', max: 200 },
      ],
    },
    {
      title: 'Lluvia de sobres',
      preview: '.gift-section',
      fields: [
        { key: 'showGift', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'giftTitle', type: 'text', label: 'Título', max: 40 },
      ],
    },
    {
      title: 'Foto de cierre',
      preview: '.closing-photo',
      fields: [
        { key: 'showClosingPhoto', type: 'toggle', label: 'Mostrar esta foto', controlsSection: true },
        { key: 'closingImage', type: 'image', label: 'Foto', hint: 'JPG o PNG, mínimo 1080 px de ancho.', aspect: '3/4' },
      ],
    },
    {
      title: 'Sin niños',
      preview: '.notice-section',
      fields: [
        { key: 'showNoKids', type: 'toggle', label: 'Mostrar esta sección', controlsSection: true },
        { key: 'noKidsTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'noKidsText', type: 'textarea', label: 'Texto', max: 300 },
      ],
    },
    {
      title: 'Despedida',
      preview: '.presence-section',
      fields: [
        { key: 'presenceText', type: 'text', label: 'Mensaje', max: 80 },
        { key: 'thanksText', type: 'text', label: 'Agradecimiento', max: 40 },
      ],
    },
  ],
};
