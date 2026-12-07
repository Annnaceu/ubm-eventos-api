// src/validacao/evento.js — as regras de entrada de um evento
// O servidor NUNCA confia no que chega: qualquer um pode enviar
// qualquer JSON (pelo formulário, pelo REST Client, por um script).

// os tipos aceitos: os mesmos dos eventos que já existem
const TIPOS = [
   "Congresso",
   "Workshop",
   "Palestra",
   "Competição",
   "Minicurso",
   "Feira",
];

// dd/mm/aaaa — o formato da data no contrato com o front
const FORMATO_DATA = /^\d{2}\/\d{2}\/\d{4}$/;

// devolve o texto sem espaços nas pontas; qualquer não-texto vira ""
function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

// recebe o corpo da requisição; devolve os erros e os dados limpos
export function validarEvento(corpo) {
  const erros = [];

    // corpo?. protege contra corpo ausente (req.body é undefined sem JSON)
    const dados = {
       titulo: texto(corpo?.titulo),
       tipo: texto(corpo?.tipo),
       data: texto(corpo?.data),
       local: texto(corpo?.local),
       vagas: corpo?.vagas, // número: não passa pelo texto()
       descricao: texto(corpo?.descricao) || null, // opcional: vazio vira null
    };

    if (dados.titulo.length < 3) {
      erros.push("titulo: obrigatório, com pelo menos 3 caracteres");
    }
    if (!TIPOS.includes(dados.tipo)) {
      erros.push(`tipo: deve ser um destes: ${TIPOS.join(", ")}`);
    }
    if (!FORMATO_DATA.test(dados.data)) {
      erros.push("data: obrigatória, no formato dd/mm/aaaa");
    }
    if (dados.local === "") {
      erros.push("local: obrigatório");
    }
    if (!Number.isInteger(dados.vagas) || dados.vagas < 1) {
      erros.push("vagas: número inteiro maior que zero");
    }

    return { erros, dados };
}
