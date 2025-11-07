import { Component, EventEmitter, Output, OnInit, Input  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from 'primeng/api';
// Importe o módulo correto (usando TabViewModule é mais robusto na v17)
import { FormsModule } from '@angular/forms';
import { TabViewModule } from 'primeng/tabview'; 
// Importe o serviço TabService, que resolve o erro NG0201


@Component({
  selector: 'app-tab-menu',
  imports: [CommonModule,TabViewModule,FormsModule],
 
  templateUrl: './tab-menu.html',
  styleUrl: './tab-menu.scss',
  standalone: true
})
export class TabMenu {
  // Evento de saída para notificar o componente pai da ação
  @Output() acaoSelecionada = new EventEmitter<string>();
  
  // Lista de itens do menu (propriedade [model])
  items: MenuItem[] = [];
  
  // O TabMenu utiliza activeIndex (número) para rastrear o item ativo, e não activeItem (objeto)
  activeIndex: number = 0; 

  @Input() pessoaSelecionada: any; // Use o tipo correto da sua 'idosa'
  ngOnInit() {
        // Define o primeiro item como ativo por padrão
    this.activeIndex = 0;

  }

  
  
 onTabChange(event: any) {
    this.activeIndex = event.index;
    console.log(`Nova aba de detalhes ativa: ${event.index}`);
    // Sua lógica de carregamento de dados iria aqui
  }
}
