// src/auth/token.js — emitir e conferir o JWT (NOVO, Aula 11)
import "dotenv/config"; // o JWT_SECRET também mora no .env
import jwt from "jsonwebtoken";

// o segredo que ASSINA os tokens: quem o tiver consegue fabricar um token
// de administrador. Por isso ele mora no .env, nunca no código nem no Git
const SEGREDO = process.env.JWT_SECRET;

// falha CEDO: sem o segredo, a API nem sobe (melhor do que assinar com undefined)
if (!SEGREDO) {
  throw new Error("JWT_SECRET ausente no .env: a API não pode emitir tokens");
}

// cria o token de um usuário que acabou de provar quem é (login)
export function gerarToken(usuario) {
  return jwt.sign(
    // a carga útil: qualquer um LÊ (é só Base64URL); ninguém ALTERA sem o segredo.
    // Nada de senha, hash ou dado sensível aqui
    { nome: usuario.nome, perfil: usuario.perfil },
    SEGREDO,
    // sub (subject) = QUEM é o dono do token; exp = ATÉ QUANDO ele vale
    { subject: String(usuario.id), expiresIn: "2h" }
  );
}

// confere assinatura e validade; devolve a carga útil ou LANÇA um erro
export function verificarToken(token) {
  // algorithms: só aceita o algoritmo que nós usamos para assinar (HS256)
  return jwt.verify(token, SEGREDO, { algorithms: ["HS256"] });
}
