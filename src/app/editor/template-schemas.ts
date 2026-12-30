import { EditableTemplate } from './editor.models';
import { NeblinaComponent, NEBLINA_DEFAULT_DATA } from '../plantillas/neblina/neblina.component';
import { NEBLINA_SCHEMA } from '../plantillas/neblina/neblina.schema';
import { FlowPlantillaComponent, FLOW_DEFAULT_DATA } from '../plantillas/flow-plantilla/flow-plantilla.component';
import { FLOW_SCHEMA } from '../plantillas/flow-plantilla/flow-plantilla.schema';
import { SobreAmanecerComponent, SOBRE_AMANECER_DEFAULT_DATA } from '../plantillas/sobre-amanecer/sobre-amanecer.component';
import { SOBRE_AMANECER_SCHEMA } from '../plantillas/sobre-amanecer/sobre-amanecer.schema';
import { TerciopeloComponent, TERCIOPELO_DEFAULT_DATA } from '../plantillas/terciopelo/terciopelo.component';
import { TERCIOPELO_SCHEMA } from '../plantillas/terciopelo/terciopelo.schema';
import { XvCarmesiComponent, CARMESI_DEFAULT_DATA } from '../plantillas/xv-carmesi/xv-carmesi.component';
import { CARMESI_SCHEMA } from '../plantillas/xv-carmesi/xv-carmesi.schema';
import { PrincesaComponent, PRINCESA_DEFAULT_DATA } from '../plantillas/princesa/princesa.component';
import { PRINCESA_SCHEMA } from '../plantillas/princesa/princesa.schema';
import { RosedalComponent, ROSEDAL_DEFAULT_DATA } from '../plantillas/rosedal/rosedal.component';
import { ROSEDAL_SCHEMA } from '../plantillas/rosedal/rosedal.schema';
import { PorcelanaComponent, PORCELANA_DEFAULT_DATA } from '../plantillas/porcelana/porcelana.component';
import { PORCELANA_SCHEMA } from '../plantillas/porcelana/porcelana.schema';
import { GalaComponent, GALA_DEFAULT_DATA } from '../plantillas/gala/gala.component';
import { GALA_SCHEMA } from '../plantillas/gala/gala.schema';
import { AcuarelaComponent, ACUARELA_DEFAULT_DATA } from '../plantillas/acuarela/acuarela.component';
import { ACUARELA_SCHEMA } from '../plantillas/acuarela/acuarela.schema';
import { LaurelComponent, LAUREL_DEFAULT_DATA } from '../plantillas/laurel/laurel.component';
import { LAUREL_SCHEMA } from '../plantillas/laurel/laurel.schema';

/**
 * Plantillas que el cliente puede editar con su link, por el nombre que tienen en `template`.
 * Para sumar una plantilla: escribe su `*.schema.ts` y agrégala aquí.
 */
export const EDITABLE_TEMPLATES: Record<string, EditableTemplate> = {
  neblina: {
    component: NeblinaComponent,
    schema: NEBLINA_SCHEMA,
    defaults: { ...NEBLINA_DEFAULT_DATA },
  },
  'sobre-amanecer': {
    component: SobreAmanecerComponent,
    schema: SOBRE_AMANECER_SCHEMA,
    defaults: { ...SOBRE_AMANECER_DEFAULT_DATA },
    // la paleta se elige en el formulario, no con los botones de la demo
    previewOverrides: { isProduction: true },
  },
  terciopelo: {
    component: TerciopeloComponent,
    schema: TERCIOPELO_SCHEMA,
    defaults: { ...TERCIOPELO_DEFAULT_DATA },
    // el sello taparía la invitación en la vista previa
    previewOverrides: { showIntro: false, isProduction: true },
  },
  laurel: {
    component: LaurelComponent,
    schema: LAUREL_SCHEMA,
    defaults: { ...LAUREL_DEFAULT_DATA },
    // el sobre taparía la invitación en la vista previa
    previewOverrides: { showIntro: false, isProduction: true },
  },
  'xv-carmesi': {
    component: XvCarmesiComponent,
    schema: CARMESI_SCHEMA,
    defaults: { ...CARMESI_DEFAULT_DATA },
    // sin la entrada, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  princesa: {
    component: PrincesaComponent,
    schema: PRINCESA_SCHEMA,
    defaults: { ...PRINCESA_DEFAULT_DATA },
    // sin la entrada, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  rosedal: {
    component: RosedalComponent,
    schema: ROSEDAL_SCHEMA,
    defaults: { ...ROSEDAL_DEFAULT_DATA },
    // sin la entrada, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  porcelana: {
    component: PorcelanaComponent,
    schema: PORCELANA_SCHEMA,
    defaults: { ...PORCELANA_DEFAULT_DATA },
    // sin la entrada, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  gala: {
    component: GalaComponent,
    schema: GALA_SCHEMA,
    defaults: { ...GALA_DEFAULT_DATA },
    // sin la entrada, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  acuarela: {
    component: AcuarelaComponent,
    schema: ACUARELA_SCHEMA,
    defaults: { ...ACUARELA_DEFAULT_DATA },
    // sin el sobre, que taparía la vista previa; el tono se elige en el formulario
    previewOverrides: { showIntro: false, isProduction: true },
  },
  // Flow: en `home` se registra como "xyz"
  xyz: {
    component: FlowPlantillaComponent,
    schema: FLOW_SCHEMA,
    // vacío: la plantilla firma con los nombres de la portada
    defaults: { ...FLOW_DEFAULT_DATA, closingNames: '' },
    // la pantalla de entrada taparía la invitación en la vista previa
    previewOverrides: { showIntroScreen: false, showEnvelopeIntro: false },
  },
};
