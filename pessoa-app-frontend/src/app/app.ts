import { Component, signal } from '@angular/core';
import { ListaIdosas } from './pages/lista-pessoas/lista-pessoas';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [ListaIdosas,
    CommonModule
  ],
  standalone: true,
  template:  `<app-lista-pessoas></app-lista-pessoas>`,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('pessoa-app-frontend');
}

