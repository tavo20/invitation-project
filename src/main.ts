import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { prepararMarco } from './app/shared/marco-movil/en-computador';

prepararMarco();

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
