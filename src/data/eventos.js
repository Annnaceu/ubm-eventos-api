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
