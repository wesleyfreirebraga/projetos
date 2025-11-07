import { ChangeDetectorRef, Component, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Inserir } from '../inserir/inserir';
import { IdosaService } from '../../services/idosa.service';
import { Idosa } from '../../models/idosa.model';
import { TableModule } from 'primeng/table';
import { MenuItem } from 'primeng/api';
import { Dialog } from "primeng/dialog";
import { DialogModule } from 'primeng/dialog'; // 👈 importante
import { Alterar } from '../alterar/alterar';
import { PanelMenuModule } from 'primeng/panelmenu';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TabMenu } from '../tab-menu/tab-menu';
import { TabViewModule } from 'primeng/tabview';


@Component({
  selector: 'app-lista-pessoas',
    standalone: true,
  imports: [ DialogModule, Alterar, CommonModule, TableModule, Inserir, PanelMenuModule, FormsModule, ButtonModule,TabMenu],
  templateUrl: './lista-pessoas.html',
  styleUrl: './lista-pessoas.scss'
})
export class ListaIdosas {
 @ViewChild(Inserir) inserir!: Inserir;
  idosas: Idosa[] = [];
    menuItems: MenuItem[] = [];
    pessoaSelecionada: Idosa | null = null;
displayNovo = false;
displayEditar = false;
  items: MenuItem[] = [];
  constructor(private idosaService: IdosaService) {}
    ngOnInit(): void {
        this.items = [
      { label: 'Listar', icon: 'pi pi-list' },
      { label: 'Inserir', icon: 'pi pi-plus' },
      { label: 'Alterar', icon: 'pi pi-pencil' },
      { label: 'Deletar', icon: 'pi pi-trash' }
    ];
      this.carregarIdosa();

  }
  ngAfterViewInit(): void {
    console.log('DEBUG - Filho disponível:', this.inserir);
  }
  atualizarTabela() {
  // aqui voltas a chamar o service para atualizar a lista
  this.carregarIdosa();
  this.displayNovo = false;
  this.displayEditar = false;
}
   selecionar(idosa: Idosa) {
    this.pessoaSelecionada = idosa;
  }
  cancelar() {

}
  carregarIdosa(): void {
  this.idosaService.getAll().subscribe({
    next: (dados) => {
      this.idosas = dados;
      console.log("DEBUG - Recebido do backend:", this.idosas);
    },
    error: (err) => console.error('Erro ao carregar pessoas', err)
  });
}
   abrirNovo() {
  this.displayNovo = true;
}
abrirEditar() {
  if (this.pessoaSelecionada) {
    this.displayEditar = true;
  }
}
deletarSelecionada() {
  if (this.pessoaSelecionada) {
    if (confirm(`Tem certeza que deseja excluir ${this.pessoaSelecionada.nome}?`)) {
      this.idosaService.deleteById(this.pessoaSelecionada.id!).subscribe({
        next: () => {
          console.log("Removida com sucesso");
          this.atualizarTabela(); // recarrega a lista
          this.pessoaSelecionada = null; // limpa a seleção
        },
        error: (err) => console.error("Erro ao remover", err)
      });
    }
  }
}

}
