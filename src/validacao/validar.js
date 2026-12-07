// src/validacao/validar.js — a ponte entre o Zod e o contrato da API (NOVO, Aula 11)
// Recebe um esquema do Zod e o corpo da requisição; devolve o MESMO
// formato das Aulas 9 e 10 — { erros, dados } —, e as rotas nem percebem a troca.
export function validar(esquema, corpo) {
  // safeParse NÃO lança exceção: devolve { success, data } ou { success, error }
  const resultado = esquema.safeParse(corpo ?? {}); // sem corpo = objeto vazio
  if (resultado.success) {
    // data: só os campos do esquema, já limpos (trim, minúsculas...)
    return { erros: [], dados: resultado.data };
  }
  // cada problema (issue) traz o caminho do campo e a mensagem:
  // { path: ["titulo"], message: "obrigatório, ..." } -> "titulo: obrigatório, ..."
  const erros = resultado.error.issues.map(
    (problema) => `${problema.path.join(".")}: ${problema.message}`
  );
  return { erros, dados: null };
}
