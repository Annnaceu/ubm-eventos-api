// src/validacao/evento.js — a regra de negócio do evento
// REESCRITO (Aula 11): as mesmas regras da Aula 9, agora DECLARADAS com o Zod
import { z } from "zod";
import { validar } from "./validar.js";

// os tipos aceitos: exatamente os seis que o portal exibe
const TIPOS = [
  "Congresso",
  "Workshop",
  "Palestra",
  "Competição",
  "Minicurso",
  "Feira",
];

// dd/mm/aaaa — o formato da data no contrato com o front (o mesmo da Aula 9)
const FORMATO_DATA = /^\d{2}\/\d{2}\/\d{4}$/;

// o esquema descreve o evento VÁLIDO; o Zod confere campo a campo
// e descarta o que não estiver aqui (a lista branca, agora automática)
export const esquemaEvento = z.object({
  // { error: ... } é a mensagem quando o campo falta ou não é texto
  titulo: z
    .string({ error: "obrigatório, com pelo menos 3 caracteres" })
    .trim() // tira os espaços das pontas ANTES de medir
    .min(3, "obrigatório, com pelo menos 3 caracteres"),
  tipo: z.enum(TIPOS, { error: `deve ser um destes: ${TIPOS.join(", ")}` }),
  data: z
    .string({ error: "obrigatória, no formato dd/mm/aaaa" })
    .trim()
    .regex(FORMATO_DATA, "obrigatória, no formato dd/mm/aaaa"),
  local: z.string({ error: "obrigatório" }).trim().min(1, "obrigatório"),
  // z.number() recusa o TEXTO "30"; int() recusa 1.5; min(1) recusa 0 e -5
  vagas: z
    .number({ error: "número inteiro maior que zero" })
    .int("número inteiro maior que zero")
    .min(1, "número inteiro maior que zero"),
  // opcional: ausente, null ou vazio viram null (como na Aula 9)
  descricao: z
    .string({ error: "opcional; se enviada, deve ser um texto" })
    .trim()
    .nullish()
    .transform((texto) => texto || null),
});

// a MESMA assinatura da Aula 9: as rotas POST e PUT não mudam uma linha
export function validarEvento(corpo) {
  return validar(esquemaEvento, corpo);
}
