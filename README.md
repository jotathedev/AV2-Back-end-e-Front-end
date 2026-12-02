# 🎓 Sistema Acadêmico Simplificado — AV2

Uma aplicação web full stack simples e integrada para o **Sistema Acadêmico Simplificado**, consumindo dados de **Alunos**, **Cursos** e **Professores** diretamente de uma API REST. Este projeto foi desenvolvido como avaliação prática integrada (AV2) para as disciplinas de **Back-end Frameworks** e **Front-end Frameworks** no Centro Universitário 7 de Setembro.

<img width="1919" height="920" alt="image" src="https://github.com/user-attachments/assets/b4105b55-beb7-400e-a8ef-85da8c3a2b75" />


## 🎯 Objetivo do Projeto

O objetivo principal desta aplicação é demonstrar o fluxo completo entre back-end e front-end, construindo uma API RESTful com **Node.js e Express** (com dados armazenados em arrays de objetos em memória) e um front-end em **React + Vite** que consome os endpoints via `fetch()`, armazena no estado com `useState` + `useEffect` e renderiza os dados em cards usando `map()`.

## ✨ Funcionalidades

### Back-end (`api/` — porta `3001`)
- **Alunos (CRUD completo):** `GET /alunos`, `GET /alunos/:id`, `POST /alunos`, `PUT /alunos/:id` e `DELETE /alunos/:id` (`id`, `nome`, `curso`).
- **Cursos:** `GET /cursos`, `GET /cursos/:id` e `POST /cursos` (`id`, `nome`, `duracao`).
- **Professores:** `GET /professores`, `GET /professores/:id` e `POST /professores` (`id`, `nome`, `area`).
- **Validação e CORS:** Respostas em JSON com códigos HTTP adequados (`200`, `201`, `400`, `404`) e liberação de acesso via `cors`.

### Front-end (`frontend/` — porta `3000`)
- **Visualização somente leitura:** Consome `GET /alunos`, `GET /cursos` e `GET /professores` diretamente da API Express (sem dados fixos no código).
- **Renderização em Cards:** Exibe cada recurso em cards dedicados (`AlunoCard`, `CursoCard` e `ProfessorCard`) usando `map()`.
- **Painel de Resumo Interativo:** Cards no topo mostram o total de registros de cada recurso e permitem alternar rapidamente entre Alunos, Cursos e Professores, além de um botão **Atualizar** para recarregar os dados da API (útil após testes no Thunder Client).

## 🛠️ Tecnologias Utilizadas

- **Node.js & Express (ES Modules):** API RESTful com armazenamento em memória, `express.json()` e `cors`.
- **React + Vite:** Interface componentizada com `useState`, `useEffect`, `fetch()` e `map()`.
- **Material UI (MUI) & React Icons:** Componentes estilizados com tema personalizado em azul-marinho e dourado e tipografia **Poppins**.

## 🚀 Como Executar o Projeto

1. Faça o clone deste repositório:

```bash
git clone https://github.com/jotathedev/AV2-Back-end-e-Front-end.git
```

2. Navegue até a pasta do projeto:

```bash
cd AV2-Back-end-e-Front-end
```

3. **Inicie o Back-end (API):** em um terminal, entre na pasta `api`, instale as dependências e suba o servidor:

```bash
cd api
npm install
npm run dev
```

A API estará rodando em `http://localhost:3001`.

4. **Inicie o Front-end (React + Vite):** em um segundo terminal, entre na pasta `frontend`, instale as dependências e inicie o servidor de desenvolvimento:

```bash
cd frontend
npm install
npm run dev
```

Acesse a aplicação no navegador em `http://localhost:3000`.

## 👨‍💻 Autores

**João Pedro Faustino**  
Desenvolvedor de Software | Estudante de Sistemas de Informação

**Pedro Henrique de Sousa**  
Desenvolvedor de Software | Estudante de Sistemas de Informação
