// src/data/inscricoes.js — a camada de dados das inscrições (NOVO, Aula 10)
import { prisma } from "./prisma.js";

// grava uma inscrição respeitando as duas regras do negócio:
// e-mail único em cada evento e limite de vagas.
// Devolve { situacao, inscricao }: a rota escolhe o status pela situação.
export async function criarInscricao(eventoId, dados) {
  // "abc" vira NaN: não é um id válido, nem pergunta ao banco
  if (!Number.isInteger(eventoId)) return { situacao: "evento-inexistente" };

  try {
    // transação: tudo aqui dentro vale junto (ou nada vale)
    return await prisma.$transaction(async (tx) => {
      // 1. TRAVA a linha do evento até o fim da transação:
      //    outra inscrição no MESMO evento espera nesta linha, na fila
      const linhas = await tx.$queryRaw`
        SELECT "vagas" FROM "Evento" WHERE "id" = ${eventoId} FOR UPDATE`;
      if (linhas.length === 0) return { situacao: "evento-inexistente" };

      // 2. conta as inscrições COM a trava: ninguém entra no meio
      const inscritos = await tx.inscricao.count({ where: { eventoId } });
      if (inscritos >= linhas[0].vagas) return { situacao: "esgotado" };

      // 3. grava; o banco confere o @@unique([eventoId, email])
      const inscricao = await tx.inscricao.create({
        data: { ...dados, eventoId },
      });
      return { situacao: "criada", inscricao };
    });
  } catch (erro) {
    // P2002: violou um @@unique — este e-mail já está neste evento
    if (erro.code === "P2002") return { situacao: "duplicada" };
    throw erro; // qualquer outra falha sobe para a rota (500)
  }
}

// DESAFIO (Aula 10): a lista pública de inscritos de um evento.
// Devolve null se o evento não existir (a rota responde 404) e uma
// lista, possivelmente vazia, se existir (a rota responde 200).
export async function listarInscricoes(eventoId) {
  if (!Number.isInteger(eventoId)) return null; // "abc" vira NaN: nem pergunta
  // 1. o evento existe? sem isto, "sem inscrições" e "inexistente" seriam iguais
  const evento = await prisma.evento.findUnique({
    where: { id: eventoId },
    select: { id: true }, // só precisamos saber se existe
  });
  if (!evento) return null;
  // 2. as inscrições dele, só com os campos públicos
  return await prisma.inscricao.findMany({
    where: { eventoId },
    select: { id: true, nome: true, criadaEm: true }, // o e-mail fica de fora
    // ordem de inscrição; o id desempata quem tem o mesmo carimbo de hora
    // (as três do seed foram gravadas no mesmo instante)
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
}
