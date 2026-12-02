import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Dados em memória (arrays de objetos)
const alunos = [
  { id: 1, nome: 'Ana', curso: 'Sistemas de Informação' },
  { id: 2, nome: 'Carlos', curso: 'ADS' },
  { id: 3, nome: 'Marina', curso: 'Engenharia de Software' },
];

const cursos = [
  { id: 1, nome: 'Sistemas de Informação', duracao: '4 anos' },
  { id: 2, nome: 'ADS', duracao: '2,5 anos' },
  { id: 3, nome: 'Engenharia de Software', duracao: '4 anos' },
];

const professores = [
  { id: 1, nome: 'Marcos', area: 'Desenvolvimento Web' },
  { id: 2, nome: 'Juliana', area: 'Banco de Dados' },
];

function gerarProximoId(lista) {
  if (lista.length === 0) return 1;
  return Math.max(...lista.map((item) => item.id)) + 1;
}

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API do Sistema Acadêmico Simplificado está funcionando!',
    rotas: ['/alunos', '/cursos', '/professores'],
  });
});

// ==================== ALUNOS (CRUD completo) ====================

app.get('/alunos', (req, res) => {
  res.json(alunos);
});

app.get('/alunos/:id', (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: 'Aluno não encontrado.' });
  }

  res.json(aluno);
});

app.post('/alunos', (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res
      .status(400)
      .json({ erro: 'Os campos nome e curso são obrigatórios.' });
  }

  const novoAluno = {
    id: gerarProximoId(alunos),
    nome: String(nome).trim(),
    curso: String(curso).trim(),
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

app.put('/alunos/:id', (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: 'Aluno não encontrado.' });
  }

  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res
      .status(400)
      .json({ erro: 'Os campos nome e curso são obrigatórios.' });
  }

  aluno.nome = String(nome).trim();
  aluno.curso = String(curso).trim();

  res.json(aluno);
});

app.delete('/alunos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = alunos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Aluno não encontrado.' });
  }

  const [removido] = alunos.splice(index, 1);
  res.json({ mensagem: 'Aluno removido com sucesso.', aluno: removido });
});

// ==================== CURSOS (GET, GET/:id, POST) ====================

app.get('/cursos', (req, res) => {
  res.json(cursos);
});

app.get('/cursos/:id', (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((item) => item.id === id);

  if (!curso) {
    return res.status(404).json({ erro: 'Curso não encontrado.' });
  }

  res.json(curso);
});

app.post('/cursos', (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res
      .status(400)
      .json({ erro: 'Os campos nome e duracao são obrigatórios.' });
  }

  const novoCurso = {
    id: gerarProximoId(cursos),
    nome: String(nome).trim(),
    duracao: String(duracao).trim(),
  };

  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// ==================== PROFESSORES (GET, GET/:id, POST) ====================

app.get('/professores', (req, res) => {
  res.json(professores);
});

app.get('/professores/:id', (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((item) => item.id === id);

  if (!professor) {
    return res.status(404).json({ erro: 'Professor não encontrado.' });
  }

  res.json(professor);
});

app.post('/professores', (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res
      .status(400)
      .json({ erro: 'Os campos nome e area são obrigatórios.' });
  }

  const novoProfessor = {
    id: gerarProximoId(professores),
    nome: String(nome).trim(),
    area: String(area).trim(),
  };

  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

app.listen(PORT, () => {
  console.log(`O servidor está rodando na porta ${PORT}!`);
});
