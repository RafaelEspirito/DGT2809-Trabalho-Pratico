import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {

  livros: Array<Livro> = [
    {
      codigo: 1,
      titulo: 'JavaScript: O Guia Definitivo',
      resumo: 'Referência completa para programadores JavaScript.',
      codEditora: 1,
      autores: ['David Flanagan']
    },
    {
      codigo: 2,
      titulo: 'Engenharia de Software',
      resumo: 'Fundamentos e práticas modernas de engenharia de software.',
      codEditora: 2,
      autores: ['Ian Sommerville']
    },
    {
      codigo: 3,
      titulo: 'Sistemas de Banco de Dados',
      resumo: 'Conceitos, modelos e tecnologias de banco de dados.',
      codEditora: 3,
      autores: ['Ramez Elmasri', 'Shamkant Navathe']
    }
  ];

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    const maiorCodigo = this.livros.reduce((max, l) => l.codigo > max ? l.codigo : max, 0);
    livro.codigo = maiorCodigo + 1;
    this.livros.push(livro);
  }

  excluir(codigo: number): void {
    const indice = this.livros.findIndex(l => l.codigo === codigo);
    if (indice >= 0) {
      this.livros.splice(indice, 1);
    }
  }
}
