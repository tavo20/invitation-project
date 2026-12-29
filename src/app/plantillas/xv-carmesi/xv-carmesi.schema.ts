import { TemplateSchema } from '../../editor/editor.models';

const MOSTRAR = 'Mostrar esta sección';
const MAPA = 'https://maps.app.goo.gl/…';
const SIN_MAPA = 'Si lo dejas vacío, el botón no sale.';

/** Campos de XV Carmesí que el cliente puede cambiar desde su link de edición. */
export const CARMESI_SCHEMA: TemplateSchema = {
  sections: [
    {
      title: 'Tono',
      preview: '.cs-portada',
      fields: [
        {
          key: 'palette', type: 'select', label: 'Color de la invitación',
          options: [
            { value: 'rosa', label: 'Rosa' },
            { value: 'carmesi', label: 'Carmesí' },
            { value: 'negro', label: 'Negro y rojo' },
            { value: 'morado', label: 'Morado' },
            { value: 'azul', label: 'Azul' },
          ],
        },
      ],
    },
    {
      title: 'Entrada',
      preview: '.cs-portada',
      fields: [
        { key: 'showIntro', type: 'toggle', label: 'Mostrar la entrada con el sobre', hint: 'No sale en esta vista previa. Lo ves al abrir el link de la invitación.', controlsSection: true },
        { key: 'introTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'introText', type: 'text', label: 'Texto bajo el sello', max: 40 },
      ],
    },
    {
      title: 'Portada',
      preview: '.cs-portada',
      fields: [
        { key: 'heroImage', type: 'image', label: 'Foto de portada', hint: 'Vertical y de buena calidad, con la cara en la mitad de arriba. Es la que sale del sobre.', aspect: '9/16' },
        { key: 'heroText', type: 'text', label: 'Texto antes del nombre', max: 24 },
        { key: 'names1', type: 'text', label: 'Nombre', hint: 'También sale al final de la invitación.', max: 24 },
        { key: 'weddingDate', type: 'datetime', label: 'Fecha y hora del evento', hint: 'La fecha de la portada y la cuenta regresiva salen de aquí.' },
        { key: 'introPhrase', type: 'textarea', label: 'Frase', hint: 'Opcional.', max: 160 },
        { key: 'inviteText', type: 'text', label: 'Texto antes de la fecha', max: 60 },
      ],
    },
    {
      title: 'Música',
      preview: '.cs-cuenta',
      fields: [
        { key: 'showMusic', type: 'toggle', label: 'Música en la invitación', controlsSection: true },
        { key: 'musicTitle', type: 'text', label: 'Texto sobre la canción', max: 30 },
        { key: 'audioSrc', type: 'audio', nameKey: 'audioName', label: 'Canción', hint: 'MP3 o M4A, máximo 10 MB y 6 minutos. Empieza cuando el invitado abre la invitación.' },
      ],
    },
    {
      title: 'Padres y padrinos',
      preview: '.cs-padres',
      fields: [
        { key: 'showParents', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'parentsTitle', type: 'text', label: 'Título de los padres', max: 60 },
        { key: 'parents', type: 'textList', label: 'Padres', itemLabel: 'Nombre', max: 50, maxItems: 3, addLabel: 'Agregar nombre' },
        { key: 'sponsorsTitle', type: 'text', label: 'Título de los padrinos', max: 60 },
        { key: 'sponsors', type: 'textList', label: 'Padrinos', hint: 'Opcional. Sin nombres no sale.', itemLabel: 'Nombre', max: 50, maxItems: 4, addLabel: 'Agregar nombre' },
      ],
    },
    {
      title: 'Foto del marco',
      preview: '.cs-retrato',
      fields: [
        { key: 'portraitImage', type: 'image', label: 'Foto del marco dorado', hint: 'Mejor vertical, con la cara en el centro.', aspect: '3/4', optional: true },
      ],
    },
    {
      title: 'Ceremonia',
      preview: '.cs-ceremonia',
      fields: [
        { key: 'showCeremony', type: 'toggle', label: 'Mostrar la ceremonia', hint: 'Préndela si hay misa antes de la fiesta.', controlsSection: true },
        { key: 'ceremonyTitle', type: 'text', label: 'Título', max: 24 },
        { key: 'ceremonyPlace', type: 'text', label: 'Nombre del lugar', max: 40 },
        { key: 'ceremonyTime', type: 'text', label: 'Hora', max: 14 },
        { key: 'ceremonyAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'ceremonyMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
      ],
    },
    {
      title: 'Recepción',
      preview: '.cs-recepcion',
      fields: [
        { key: 'showPlace', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'placeTitle', type: 'text', label: 'Título', max: 24 },
        { key: 'placeName', type: 'text', label: 'Nombre del lugar', max: 40 },
        { key: 'placeTime', type: 'text', label: 'Hora', max: 14 },
        { key: 'placeAddress', type: 'text', label: 'Dirección', max: 100 },
        { key: 'placeMapLink', type: 'url', label: 'Link de Google Maps', placeholder: MAPA, hint: SIN_MAPA },
      ],
    },
    {
      title: 'Itinerario',
      preview: '.cs-itinerario',
      fields: [
        { key: 'showItinerary', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'itineraryTitle', type: 'text', label: 'Título', max: 24 },
        {
          key: 'itinerary', type: 'list', label: 'Momentos', maxItems: 10, addLabel: 'Agregar momento',
          itemFields: [
            { key: 'time', label: 'Hora', max: 12 },
            { key: 'label', label: 'Momento', max: 24 },
            {
              key: 'icon', label: 'Dibujo',
              options: [
                { value: 'copas', label: 'Copas' },
                { value: 'cena', label: 'Cena' },
                { value: 'vals', label: 'Vals' },
                { value: 'torta', label: 'Torta' },
                { value: 'fiesta', label: 'Fiesta' },
                { value: 'camara', label: 'Fotos' },
                { value: 'coctel', label: 'Cóctel' },
                { value: 'baile', label: 'Música' },
                { value: 'iglesia', label: 'Iglesia' },
                { value: 'reloj', label: 'Reloj' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Galería de fotos',
      preview: '.cs-fotos',
      fields: [
        { key: 'showGallery', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'galleryTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'galleryImages', type: 'images', label: 'Fotos del carrusel', hint: 'Mejor verticales: se recortan a formato 3:4. JPG o PNG, mínimo 1080 px de ancho.', maxItems: 8 },
      ],
    },
    {
      title: 'Código de vestuario',
      preview: '.cs-vestuario',
      fields: [
        { key: 'showDressCode', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'dressTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'dressText', type: 'text', label: 'Texto', max: 60 },
        { key: 'showReserved', type: 'toggle', label: 'Mostrar los colores' },
        { key: 'reservedText', type: 'text', label: 'Texto de los colores', max: 80 },
        { key: 'reservedColors', type: 'colors', label: 'Colores', hint: 'Si no agregas ninguno, sale el color del tono elegido.', maxItems: 4 },
      ],
    },
    {
      title: 'Cuenta regresiva',
      preview: '.cs-cuenta',
      fields: [
        { key: 'showCountdown', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'countdownTitle', type: 'text', label: 'Título', max: 40 },
      ],
    },
    {
      title: 'Lluvia de sobres',
      preview: '.cs-regalo',
      fields: [
        { key: 'showGift', type: 'toggle', label: MOSTRAR, controlsSection: true },
        { key: 'giftTitle', type: 'text', label: 'Título', max: 30 },
        { key: 'giftText', type: 'textarea', label: 'Texto', hint: 'Opcional.', max: 300 },
        { key: 'giftData', type: 'textarea', label: 'Datos para enviar el regalo', hint: 'Opcional. Por ejemplo tu Nequi y el titular. Revísalos bien antes de publicar.', max: 200 },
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
      title: 'Confirmación y cierre',
      preview: '.cs-confirma',
      fields: [
        { key: 'confirmTitle', type: 'text', label: 'Título', max: 40 },
        { key: 'confirmText', type: 'textarea', label: 'Texto', hint: 'Puedes incluir la fecha límite para confirmar.', max: 160 },
        { key: 'confirmButton', type: 'text', label: 'Texto del botón', max: 20 },
        { key: 'closingText', type: 'text', label: 'Texto antes del nombre final', hint: 'Opcional.', max: 40 },
      ],
    },
  ],
};
