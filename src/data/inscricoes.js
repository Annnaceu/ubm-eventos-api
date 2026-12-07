// src/data/inscricoes.js — a camada de dados das inscrições (NOVO, Aula 10)
import { prisma } from "./prisma.js";

// grava uma inscrição respeitando as duas regras do negócio:
// uma inscrição por usuário em cada evento e limite de vagas.
// Devolve { situacao, inscricao }: a rota escolhe o status pela situação.

// ALTERADO (Aula 11): recebe o usuarioId (vindo do TOKEN), e não mais nome e e-mail
export async function criarInscricao(eventoId, usuarioId) {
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

      // 3. grava; o banco confere o @@unique([eventoId, usuarioId])
      const inscricao = await tx.inscricao.create({
        data: { eventoId, usuarioId }, // ALTERADO (Aula 11)
      });
      return { situacao: "criada", inscricao };
    });
  } catch (erro) {
    // P2002: violou o @@unique — este usuário já está neste evento
    if (erro.code === "P2002") return { situacao: "duplicada" };
    // NOVO (Aula 11) — P2003: a chave estrangeira recusou o usuarioId.
    // O token é válido, mas o usuário não existe mais (o seed rodou de novo)
    if (erro.code === "P2003") return { situacao: "usuario-inexistente" };
    throw erro; // qualquer outra falha sobe para a rota (500)
  }
}

// DESAFIO (Aula 10): a lista de inscritos de um evento — sem o e-mail.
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
  // ALTERADO (Aula 11): o nome agora mora no Usuario — o select ATRAVESSA a relação
  const inscricoes = await prisma.inscricao.findMany({
    where: { eventoId },
    select: { id: true, criadaEm: true, usuario: { select: { nome: true } } },
    // ordem de inscrição; o id desempata quem tem o mesmo carimbo de hora
    // (as três do seed foram gravadas no mesmo instante)
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
  // traduz para o contrato do desafio da Aula 10: [{ id, nome, criadaEm }]
  // — o portal não muda uma linha
  return inscricoes.map((inscricao) => ({
    id: inscricao.id,
    nome: inscricao.usuario.nome,
    criadaEm: inscricao.criadaEm,
  }));
}

// DESAFIO (Aula 11): as inscrições do usuário logado, com os dados do evento.
// Devolve sempre uma lista — vazia, se o usuário ainda não se inscreveu
export async function listarMinhasInscricoes(usuarioId) {
  return prisma.inscricao.findMany({
    where: { usuarioId }, // só as linhas deste usuário (o id veio do TOKEN)
    select: {
      id: true,
      criadaEm: true,
      // o select ATRAVESSA a relação: de cada inscrição, só 4 campos do evento
      evento: { select: { id: true, titulo: true, data: true, local: true } },
    },
    // ordem de inscrição; o id desempata quem tem o mesmo carimbo de hora
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
}
