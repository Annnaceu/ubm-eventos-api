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

// NOVO (Aula 11, Etapa 3): confere e-mail e senha; devolve o usuário (sem hash) ou null
export async function conferirCredenciais(email, senha) {
  // aqui PRECISAMOS do hash: findUnique sem select traz a linha inteira
  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario) return null; // e-mail desconhecido
  // compare refaz o hash da senha digitada com o SAL guardado no hash antigo
  const confere = await bcrypt.compare(senha, usuario.senhaHash);
  if (!confere) return null; // senha errada
  // separa o hash do resto: ele não sai desta camada
  const { senhaHash: _hash, ...publico } = usuario;
  return publico;
}

// NOVO (Aula 11, Etapa 3): os dados públicos de um usuário, pelo id (para o GET /me)
export async function buscarUsuarioPorId(id) {
  return prisma.usuario.findUnique({ where: { id }, select: CAMPOS_PUBLICOS });
}
