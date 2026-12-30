import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MainService } from '../shared/services/main.service';
import { FlowPlantillaComponent } from '../plantillas/flow-plantilla/flow-plantilla.component';
import { OurPlantillaComponent } from '../plantillas/our-plantilla/our-plantilla.component';
import { BlankPlantillaComponent } from '../plantillas/blank-plantilla/blank-plantilla.component';
import { OurPlantillaNatalyComponent } from '../plantillas/our-plantilla copy/our-plantilla.component';
import { GustavoGisselComponent } from '../plantillas/gustavo-gissel/gustavo-gissel.component';
import { XvDeluxeBlackComponent } from '../plantillas/xv-deluxe-black/xv-deluxe-black.component';
import { ShowcaseComponent } from '../showcase/showcase.component';
import { LauraJuanComponent } from '../plantillas/laura-juan/laura-juan.component';
import { AzulGrisColoresComponent } from '../plantillas/azul-gris-colores/azul-gris-colores.component';
import { NeblinaComponent } from '../plantillas/neblina/neblina.component';
import { SobreAmanecerComponent } from '../plantillas/sobre-amanecer/sobre-amanecer.component';
import { XvLilaComponent } from '../plantillas/xv-lila/xv-lila.component';
import { BabyComponent } from '../plantillas/baby/baby.component';
import { ArcoVerdeComponent } from '../plantillas/arco-verde/arco-verde.component';
import { FlorPalidaComponent } from '../plantillas/flor-palida/flor-palida.component';
import { ConfirmationService } from '../shared/services/confirmation.service';
import { confirmacionRecordada } from '../shared/tu-mesa/mi-confirmacion';
import { lastValueFrom } from 'rxjs';
import { ENTRADAS } from '../shared/entrada/entrada.config';


/** Se descargan solo al abrir una invitación que las usa. Las plantillas nuevas van aquí. */
const PLANTILLAS_APARTE: Record<string, () => Promise<any>> = {
  terciopelo: () => import('../plantillas/terciopelo/terciopelo.component').then(m => m.TerciopeloComponent),
  'xv-carmesi': () => import('../plantillas/xv-carmesi/xv-carmesi.component').then(m => m.XvCarmesiComponent),
  princesa: () => import('../plantillas/princesa/princesa.component').then(m => m.PrincesaComponent),
  rosedal: () => import('../plantillas/rosedal/rosedal.component').then(m => m.RosedalComponent),
  porcelana: () => import('../plantillas/porcelana/porcelana.component').then(m => m.PorcelanaComponent),
  gala: () => import('../plantillas/gala/gala.component').then(m => m.GalaComponent),
  acuarela: () => import('../plantillas/acuarela/acuarela.component').then(m => m.AcuarelaComponent),
  laurel: () => import('../plantillas/laurel/laurel.component').then(m => m.LaurelComponent),
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FlowPlantillaComponent, OurPlantillaComponent, BlankPlantillaComponent, ShowcaseComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  providers: [MainService]
})
export class HomeComponent {


  public  : string = '';  public templatesAvailable: any = {
    "xyz": FlowPlantillaComponent,
    "our": OurPlantillaComponent,
    "ana-pedro": OurPlantillaComponent,
    "red": BlankPlantillaComponent,
    "g-n": OurPlantillaNatalyComponent,
    "gerson-nataly": OurPlantillaNatalyComponent,
    "g-g": GustavoGisselComponent,
    "xv-deluxe-black": XvDeluxeBlackComponent,
    "laura-juan": LauraJuanComponent,
    "laura-juan-2": XvDeluxeBlackComponent,
    "azul-gris-colores": LauraJuanComponent,
    "neblina": NeblinaComponent,
    "sobre-amanecer": SobreAmanecerComponent,
    "xv-lila": XvLilaComponent,
    "baby": BabyComponent,
    "arco-verde": ArcoVerdeComponent,
    "flor-palida": FlorPalidaComponent,
  }
  public templateComponent: any = null;
  /** Entrada animada de las plantillas de boda que no traen la suya. */
  public entrada: any = null;
  /** Pantalla de gracias, cuando la invitación ya cerró. */
  public despedida: any = null;

  public dataInvitation: any = null;

  public noDataFound: boolean = false;
  public showShowcase: boolean = false;
  constructor(private route: ActivatedRoute, private router: Router, private mainService: MainService, private confirmationService: ConfirmationService) {
  }



  async ngOnInit() {
    const slugInvitation = this.route.snapshot.paramMap.get('slug') || this.getQueryParam('n');
    console.log('slugInvitation', slugInvitation);
    if (!slugInvitation) {
      this.showShowcase = true;
      return;
    }

    const slug = slugInvitation.toLowerCase();
    let data = await this.mainService.getDataBySlug({ slug });
    if (data?.cerrada) {
      this.despedida = (await import('../shared/despedida/despedida.component')).DespedidaComponent;
      this.dataInvitation = data;
      return;
    }
    const confirmationId = this.route.snapshot.paramMap.get('confirmationId');

    // get confirmacion by id
    let confirmation: any = null;
    if (data && confirmationId) {
      confirmation = await this.buscarConfirmacion(confirmationId, data.id_invitation);
      data.data.confirmLink = `${data.data.confirmLink}/${confirmationId}`;
    } else if (data?.id_invitation) {
      // Link general: si confirmó desde este celular, solo se usa para mostrarle su mesa
      const id = confirmacionRecordada(data.id_invitation);
      const mia = id ? await this.buscarConfirmacion(id, data.id_invitation) : null;
      if (mia?.mesa) confirmation = { mesa: mia.mesa, para: mia.para };
    }


    console.log('data', data);
    if (data) {
      const aparte = PLANTILLAS_APARTE[data.template];
      if (aparte) this.templatesAvailable[data.template] = await aparte();
      // Antes de mostrar la plantilla, para que no se alcance a ver sin la entrada
      if (data.data?.showIntro === true && ENTRADAS[data.template]) {
        this.entrada = (await import('../shared/entrada/entrada.component')).EntradaComponent;
      }
      this.templateComponent = data.template;
      this.dataInvitation = data;
      if(confirmation) { 
        this.dataInvitation.confirmation = confirmation;
      }
    } else {
      this.noDataFound = true;
    }
  }



  /** Si el link personal no sirve o es de otro evento, la invitación se muestra igual, sin datos del invitado. */
  private async buscarConfirmacion(id: string, idInvitacion: string): Promise<any> {
    try {
      const res = await lastValueFrom(this.confirmationService.getConfirmationInvitationById(id));
      const c = res?.data;
      if (!c || (idInvitacion && String(c.id_invitacion) !== String(idInvitacion))) return null;
      return { ...c, para: c.names };
    } catch {
      return null;
    }
  }

  getQueryParams(): Record<string, string> {
    const params: Record<string, string> = {};
    this.route.snapshot.queryParamMap.keys.forEach((key) => {
      const value = this.route.snapshot.queryParamMap.get(key);
      if (value != null) params[key] = value;
    });
    return params;
  }

  getQueryParam(name: string): string | null {
    return this.route.snapshot.queryParamMap.get(name);
  }


}
