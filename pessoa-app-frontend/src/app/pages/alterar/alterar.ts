import { Component, EventEmitter, Input, Output ,OnChanges, SimpleChanges} from '@angular/core';
import { Idosa } from '../../models/idosa.model';
import { IdosaService } from '../../services/idosa.service';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';


@Component({
  selector: 'app-alterar',
  standalone: true,
  imports: [FormsModule,TableModule,CommonModule,ButtonModule,InputTextModule,DialogModule],
  templateUrl: './alterar.html',
  styleUrl: './alterar.scss'
})
export class Alterar implements OnChanges {
 @Input() idosa?: Idosa;
  @Input() isEditMode: boolean = false;
  @Output() salvou = new EventEmitter<Idosa>();
  @Output() fechar = new EventEmitter<void>();

  
    display = false;
     nome: string = '';
     idade: number | null = null;
      id: number | null = null;

  constructor(private idosaService: IdosaService) {} 
 ngOnChanges(changes: SimpleChanges): void {
    if (changes['idosa'] && this.idosa) {
      this.id = this.idosa.id ?? null;
      this.nome = this.idosa.nome;
      this.idade = this.idosa.idade;
    }
  }
   abrirDialog() {
    this.display = true;

    if (this.idosa) {
      this.id = this.idosa.id!;
      this.nome = this.idosa.nome;
      this.idade = this.idosa.idade;
    }else {
      this.id = null;
      this.nome = '';
      this.idade = null;
    }
  }

   salvar() {
    if (!this.nome || this.idade == null || !this.id) return;

    const pessoaAtualizada: Idosa = {
      id: this.id,
      nome: this.nome,
      idade: this.idade
    };

    this.idosaService.updateById(this.id, pessoaAtualizada).subscribe({
      next: (res) => {
        this.salvou.emit(res); // avisa o pai
        this.fecharDialog();
      },
      error: (err) => console.error('Erro ao atualizar pessoa', err)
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
