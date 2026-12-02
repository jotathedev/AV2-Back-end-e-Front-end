const API_URL = 'http://localhost:3001';

export async function listar(recurso) {
  const resposta = await fetch(`${API_URL}/${recurso}`);
  const dados = await resposta.json().catch(() => ([]));

  if (!resposta.ok) {
    throw new Error(dados.erro || 'Erro ao se comunicar com a API.');
  }

  return dados;
}
