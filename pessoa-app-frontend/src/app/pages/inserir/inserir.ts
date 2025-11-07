import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IdosaService } from '../../services/idosa.service';
import { Idosa } from '../../models/idosa.model';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inserir',
  standalone: true,
  imports: [CommonModule,ButtonModule,DialogModule,InputTextModule,FormsModule],
  templateUrl: './inserir.html',
  styleUrl: './inserir.scss'
})
export class Inserir {
constructor(private idosaService: IdosaService) {} 
 @Input() isEditMode: boolean = false;
 @Input() idosa?: Idosa;
 @Output() salvou = new EventEmitter<Idosa>();
  @Output() fechar = new EventEmitter<void>();
    display = false;
  nome: string = '';
  idade: number | null = null;
   id: number | null = null;
    listaPessoas: Idosa[] = [];
  pessoaSelecionada: Idosa | null = null;

   abrirDialog() {
    this.display = true;

    if (this.isEditMode && this.idosa) {
      this.id = this.idosa.id!;
      this.nome = this.idosa.nome;
      this.idade = this.idosa.idade;
    } else {
      this.id = null;
      this.nome = '';
      this.idade = null;
    }
  }
    salvar() {
        console.log("DEBUG - cliquei no botão salvar");
      if (!this.nome || this.idade == null) return;

    const idosa: Idosa = {
      id: this.id ?? undefined,
      nome: this.nome,
      idade: this.idade
    };

    const obs = this.isEditMode && this.id
      ? this.idosaService.updateById(this.id, idosa)
      : this.idosaService.create(idosa);

    obs.subscribe({
      next: (res) => {
        this.salvou.emit(res); // avisa o pai
        this.fecharDialog();
      },
      error: (err) => console.error('Erro ao salvar pessoa', err)
    });
  }
   fecharDialog() {
     this.display = false;
    this.nome = '';
    this.idade = null;
    this.id = null;
    this.fechar.emit();
  }
}
