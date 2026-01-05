import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Importación de los iconos que estamos usando
import { addIcons } from 'ionicons';
import { trash, settingsOutline, addOutline, listOutline } from 'ionicons/icons';

// Registro de iconos globales
addIcons({
  'trash': trash,
  'settings-outline': settingsOutline,
  'add-outline': addOutline,
  'list-outline': listOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes),
  ],
});