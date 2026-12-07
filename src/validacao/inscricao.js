// src/validacao/inscricao.js — as regras de entrada de uma inscrição (NOVO)
// Mesmo molde de evento.js: devolve { erros, dados } e aceita só o previsto.

// algo@algo.algo, sem espaços: confere o FORMATO, não se o e-mail existe
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// devolve o texto sem espaços nas pontas; qualquer não-texto vira ""
function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

// recebe o corpo da requisição; devolve os erros e os dados limpos
export function validarInscricao(corpo) {
  const erros = [];

  // lista branca: só nome e email seguem adiante.
  // O eventoId NÃO vem do corpo: vem da URL (/eventos/2/inscricoes)
  const dados = {
    nome: texto(corpo?.nome),
    // minúsculas: "Ana@Exemplo.com" e "ana@exemplo.com" são o MESMO e-mail
    email: texto(corpo?.email).toLowerCase(),
  };

  if (dados.nome.length < 3) {
    erros.push("nome: obrigatório, com pelo menos 3 caracteres");
  }
  if (!FORMATO_EMAIL.test(dados.email)) {
    erros.push("email: obrigatório, no formato nome@dominio.com");
  }

  return { erros, dados };
}
