// src/data/usuarios.js — a camada de dados dos usuários (NOVO, Aula 11)
import bcrypt from "bcrypt";
import { prisma } from "./prisma.js";

// fator de custo do bcrypt: 2^10 = 1024 rodadas; cada +1 DOBRA o tempo
const CUSTO = 10;

// os campos que podem sair da API: o senhaHash NUNCA está aqui
const CAMPOS_PUBLICOS = {
  id: true,
  nome: true,
  email: true,
  perfil: true,
  criadoEm: true,
};

// cadastra um ALUNO; devolve { situacao, usuario } — como criarInscricao
export async function registrarUsuario({ nome, email, senha }) {
  // o hash leva ~0,05 s de propósito: lento para quem tenta adivinhar senhas
  const senhaHash = await bcrypt.hash(senha, CUSTO);
  try {
    const usuario = await prisma.usuario.create({
      data: { nome, email, senhaHash }, // perfil: o @default(ALUNO) do schema
      select: CAMPOS_PUBLICOS, // o INSERT devolve a linha SEM o hash
    });
    return { situacao: "criado", usuario };
  } catch (erro) {
    // P2002: o @unique do e-mail recusou — já existe cadastro com ele
    if (erro.code === "P2002") return { situacao: "email-em-uso" };
    throw erro; // qualquer outra falha sobe para a rota (500)
  }
}
