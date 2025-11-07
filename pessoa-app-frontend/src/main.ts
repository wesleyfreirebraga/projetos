import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideAnimations } from '@angular/platform-browser/animations';
import { appConfig } from './app/app.config';
import { provideHttpClient } from '@angular/common/http';
import 'zone.js';
bootstrapApplication(App, {
  ...appConfig,             // mantém as configurações existentes
  providers: [
    ...(appConfig.providers || []), // mantém providers do appConfig
    provideAnimations(),
     provideHttpClient()              // adiciona suporte a animações
  ]
}).catch(err => console.error(err));
