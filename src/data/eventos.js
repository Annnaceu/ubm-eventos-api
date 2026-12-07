// src/data/eventos.js — antes, um array; agora, consultas ao PostgreSQL
import { prisma } from "./prisma.js";

// lista os eventos; se vier um texto de busca, filtra pelo título
export async function listarEventos(busca) {
  return prisma.evento.findMany({
    // com busca: título que CONTÉM o texto, sem diferenciar maiúsculas
    // sem busca (undefined ou ""): where indefinido = sem filtro
    where: busca
      ? { titulo: { contains: busca, mode: "insensitive" } }
      : undefined,
    orderBy: { id: "asc" },   // ordem garantida, como no json-server
  });
}

// busca um evento pela chave primária; devolve o objeto ou null
export async function buscarEventoPorId(id) {
  // NaN ("abc") e decimais ("1.5") não são ids válidos:
  // respondemos "não existe" sem perguntar ao banco
  if (!Number.isInteger(id)) return null;
  return prisma.evento.findUnique({ where: { id } });
}

// NOVO (Aula 9): grava um evento novo; o banco atribui o id
// e devolve a linha completa, já com o id
export async function criarEvento(dados) {
  return prisma.evento.create({ data: dados });
}

// NOVO (Aula 9): substitui os dados de um evento existente;
// devolve o evento atualizado, ou null se o id não existe
export async function atualizarEvento(id, dados) {
  if (!Number.isInteger(id)) return null;
  try {
    // "return await" é obrigatório: sem o await, a falha escapa do try
    return await prisma.evento.update({ where: { id }, data: dados });
  } catch (erro) {
    // P2025: o Prisma não encontrou o registro a atualizar
    if (erro.code === "P2025") return null;
    throw erro; // qualquer outra falha sobe para a rota (500)
  }
}

// NOVO (Aula 9): apaga um evento; devolve o evento apagado,
// ou null se o id não existe
export async function excluirEvento(id) {
  if (!Number.isInteger(id)) return null;
  try {
    return await prisma.evento.delete({ where: { id } });
  } catch (erro) {
    if (erro.code === "P2025") return null;
    throw erro;
  }
}
