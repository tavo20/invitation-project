export type EntradaTipo = 'cinta' | 'lino' | 'luna' | 'hojas' | 'niebla' | 'persianas';

export interface EntradaConfig {
  tipo: EntradaTipo;
  /** Lo que tarda en abrirse; va con los tiempos de cada escena en los estilos. */
  ms: number;
  /** Botón de música de la plantilla: se toca al abrir, para que ella misma lleve su estado. */
  musica: string;
  nombres: (d: any) => string[];
}

const pareja = (a: string, b: string) => (d: any) => [d.names1 || a, d.names2 || b];

/**
 * Entradas de las plantillas de boda que no traen la suya, por nombre de plantilla.
 * Solo salen con `showIntro: true`: así las invitaciones ya enviadas siguen igual.
 */
export const ENTRADAS: Record<string, EntradaConfig> = {
  'gerson-nataly': { tipo: 'cinta', ms: 2500, musica: '.container-music', nombres: pareja('Gerson', 'Nataly') },
  'g-g': { tipo: 'lino', ms: 2600, musica: '.container-music', nombres: d => String(d.heroPretitle || 'Gabriel & Andrea').split('&').map(n => n.trim()) },
  'azul-gris-colores': { tipo: 'luna', ms: 2700, musica: '.music-fab', nombres: pareja('Laura', 'Juan') },
  our: { tipo: 'hojas', ms: 2500, musica: '.container-music', nombres: d => [d.heroNames1 || 'Gustavo', d.heroNames2 || 'Gissel'] },
  neblina: { tipo: 'niebla', ms: 3000, musica: '.neblina-hero__music', nombres: pareja('Guillermo', 'Alicia') },
  'arco-verde': { tipo: 'persianas', ms: 3100, musica: '.music-player', nombres: pareja('Valentina', 'Sebastián') },
};
