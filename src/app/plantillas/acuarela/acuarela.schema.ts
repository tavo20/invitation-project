import { TemplateSchema } from '../../editor/editor.models';

const MOSTRAR = 'Mostrar esta sección';
const MAPA = 'https://maps.app.goo.gl/…';
const SIN_MAPA = 'Si lo dejas vacío, el botón no sale.';

/** Campos de Acuarela que el cliente puede cambiar desde su link de edición. */
export const ACUARELA_SCHEMA: TemplateSchema = {
  sections: [
    {
      title: 'Tono',
      preview: '.ac-portada',
      fields: [
        {
          key: 'palette', type: 'select', label: 'Color de la invitación',
          options: [
            { value: 'azul', label: 'Azul' },
            { value: 'lila', label: 'Lila' },
            { value: 'rosa', label: 'Rosa' },
          ],
        },
      ],
    },
    {
      title: 'Sobre de entrada',
      preview: '.ac-portada',
      fields: [
        { key: 'showIntro', type: 'toggle', label: 'Abrir la invitación con el sobre', hint: 'No sale en esta vista previa. Lo ves al abrir el link de la invitación.', controlsSection: true },
        { key: 'introTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'introText', type: 'text', label: 'Texto de ayuda', max: 40 },
      ],
    },
    {
      title: 'Portada',
      preview: '.ac-portada',
      fields: [
        { key: 'names1', type: 'text', label: 'Nombre', max: 24 },
        { key: 'heroText', type: 'text', label: 'Texto debajo del nombre', max: 30 },
        { key: 'weddingDate', type: 'datetime', label: 'Fecha y hora del evento', hint: 'La fecha de la portada y la cuenta regresiva salen de aquí.' },
        { key: 'endTime', type: 'text', label: 'Hora en que termina', hint: 'Opcional.', max: 20 },
        { key: 'heroImage', type: 'image', label: 'Foto de portada', hint: 'Mejor si se ve el vestido. Mínimo 1080 px de ancho.', aspect: '1/1', optional: true },
      ],
    },
    {
      title: 'Cuenta regresiva y música',
      preview: '.ac-panel',
      fields: [
        { key: 'showCountdown', type: 'toggle', label: 'Mostrar la cuenta regresiva' },
        { key: 'showMusic', type: 'toggle', label: 'Música en la invitación' },
        { key: 'audioSrc', type: 'audio', nameKey: 'audioName', label: 'Canción', hint: 'MP3 o M4A, máximo 10 MB y 6 minutos. Suena al abrir el sobre.' },
      ],
    },
    {
      title: 'Ceremonia',
      preview: '.ac-ceremonia',
      fields: [
        { key: 'showCeremony', type: 'toggle', label: 'Mostrar la ceremonia', hint: 'Préndela si hay misa antes de la fiesta.', controlsSection: true },
        { key: 'ceremonyPlace', type: 'text', label: 'Nombre del lugar', max: 40 },
        { key: 'ceremonyTime', type: 'text', label: 'Hora', max: 20 },
        { key: 'ceremonyAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'ceremonyMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
      ],
    },
    {
      title: 'Salón',
      preview: '.ac-salon',
      fields: [
        { key: 'showPlace', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'placeName', type: 'text', label: 'Nombre del salón', max: 40 },
        { key: 'placeAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'placeMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
      ],
    },
    {
      title: 'Fotos sueltas',
      preview: '.ac-detalle',
      fields: [
        { key: 'detailImage', type: 'image', label: 'Foto después del salón', hint: 'Mejor cuadrada, con la cara lejos de los bordes.', aspect: '1/1', optional: true },
        { key: 'photoImage', type: 'image', label: 'Foto antes de confirmar', hint: 'Mejor cuadrada, con la cara lejos de los bordes.', aspect: '1/1', optional: true },
      ],
    },
    {
      title: 'Código de vestuario',
      preview: '.ac-vestuario',
      fields: [
        { key: 'showDressCode', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'dressTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'dressText', type: 'textarea', label: 'Texto', max: 160 },
        { key: 'showReserved', type: 'toggle', label: 'Mostrar el color reservado' },
        { key: 'reservedText', type: 'text', label: 'Texto del color reservado', max: 60 },
        { key: 'reservedColors', type: 'colors', label: 'Color reservado', hint: 'El color del vestido. Si no agregas ninguno, sale el del tono de la invitación.', maxItems: 3 },
      ],
    },
    {
      title: 'Lluvia de sobres',
      preview: '.ac-regalo',
      fields: [
        { key: 'showGift', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'giftTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'giftText', type: 'textarea', label: 'Texto', hint: 'Opcional.', max: 300 },
        { key: 'giftData', type: 'textarea', label: 'Datos para enviar el regalo', hint: 'Opcional. Por ejemplo tu Nequi y el titular. Revísalos bien antes de publicar.', max: 200 },
      ],
    },
    {
      title: 'Galería de fotos',
      preview: '.ac-fotos',
      fields: [
        { key: 'showGallery', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'galleryTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'galleryImages', type: 'images', label: 'Fotos del carrusel', hint: 'Mejor verticales: se recortan a formato 3:4. JPG o PNG, mínimo 1080 px de ancho.', maxItems: 8 },
      ],
    },
    {
      title: 'Itinerario',
      preview: '.ac-itinerario',
      fields: [
        { key: 'showItinerary', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'itineraryTitle', type: 'text', label: 'Título', max: 30 },
        {
          key: 'itinerary', type: 'list', label: 'Momentos', maxItems: 10, addLabel: 'Agregar momento',
          itemFields: [
            { key: 'time', label: 'Hora', max: 12 },
            { key: 'label', label: 'Momento', max: 30 },
            {
              key: 'icon', label: 'Ícono',
              options: [
                { value: 'reloj', label: 'Reloj' },
                { value: 'copas', label: 'Copas' },
                { value: 'camara', label: 'Fotos' },
                { value: 'coctel', label: 'Cóctel' },
                { value: 'cena', label: 'Cena' },
                { value: 'torta', label: 'Torta' },
                { value: 'baile', label: 'Música' },
                { value: 'fiesta', label: 'Fiesta' },
                { value: 'iglesia', label: 'Iglesia' },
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
      title: 'Confirmación',
      preview: '.ac-confirma',
      fields: [
        { key: 'confirmTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'confirmText', type: 'textarea', label: 'Texto', hint: 'Puedes incluir la fecha límite para confirmar.', max: 160 },
        { key: 'confirmButton', type: 'text', label: 'Texto del botón', max: 24 },
      ],
    },
  ],
};
