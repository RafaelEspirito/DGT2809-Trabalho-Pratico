import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root'
})
export class ControleEditoraService {

  editoras: Array<Editora> = [
    { codEditora: 1, nome: 'Novatec' },
    { codEditora: 2, nome: 'Atlas' },
    { codEditora: 3, nome: 'Pearson' }
  ];

  getEditoras(): Array<Editora> {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    return this.editoras.filter(e => e.codEditora === codEditora)[0]?.nome ?? '';
  }
}
