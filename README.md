# DGT2809 — Trabalho Prático

Aplicação web em **Angular** para gerenciamento de um catálogo de livros.

## Disciplina

**DGT2809** — Trabalho Prático

## Funcionalidades

- Listagem de livros com editora e autores
- Cadastro de novos livros
- Exclusão de livros
- Dados mantidos em memória (serviços Angular)

## Tecnologias

- Angular 21
- TypeScript
- Bootstrap 5 (CDN)
- Angular Router e Forms

## Como executar

**Pré-requisitos:** [Node.js](https://nodejs.org/) (versão LTS recomendada)

```bash
# Instalar dependências
npm install

# Subir o servidor de desenvolvimento
npm start
```

Acesse no navegador: **http://localhost:4200**

## Estrutura do projeto

```
src/app/
├── livro.ts              # Modelo Livro
├── editora.ts            # Modelo Editora
├── controle-livros.ts    # Serviço de livros
├── controle-editora.ts   # Serviço de editoras
├── livro-lista/          # Tela de listagem
├── livro-dados/          # Tela de cadastro
└── app.routes.ts         # Rotas da aplicação
```

## Rotas

| Rota    | Descrição        |
|---------|------------------|
| `/lista` | Lista de livros |
| `/dados` | Cadastro        |

## Autor

Trabalho acadêmico — faculdade.
