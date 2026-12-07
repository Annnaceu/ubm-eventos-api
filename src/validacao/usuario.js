// src/validacao/usuario.js — as regras de entrada de cadastro e login (NOVO, Aula 11)
import { z } from "zod";
import { validar } from "./validar.js";

// o e-mail, nas duas telas: primeiro LIMPA (trim, minúsculas), depois CONFERE.
// O pipe passa o texto já limpo para o z.email() — a ordem importa:
// " Ana@Exemplo.com " seria recusado se o formato fosse conferido antes do trim
const email = z
  .string({ error: "obrigatório, no formato nome@dominio.com" })
  .trim()
  .toLowerCase()
  .pipe(z.email("obrigatório, no formato nome@dominio.com"));

// cadastro: nome, e-mail e senha — e SÓ isso (o perfil NÃO entra na lista)
const esquemaRegistro = z.object({
  nome: z
    .string({ error: "obrigatório, com pelo menos 3 caracteres" })
    .trim()
    .min(3, "obrigatório, com pelo menos 3 caracteres"),
  email,
  // a senha NÃO passa por trim: espaço também é caractere de senha
  senha: z
    .string({ error: "obrigatória, com pelo menos 8 caracteres" })
    .min(8, "obrigatória, com pelo menos 8 caracteres")
    .max(72, "no máximo 72 caracteres"), // o bcrypt ignora o que passa de 72 bytes
});

export function validarRegistro(corpo) {
  return validar(esquemaRegistro, corpo);
}

// NOVO (Aula 11, Etapa 3): login — só confere se veio algo; quem julga a senha é o bcrypt
const esquemaLogin = z.object({
  email,
  senha: z.string({ error: "obrigatória" }).min(1, "obrigatória"),
});

export function validarLogin(corpo) {
  return validar(esquemaLogin, corpo);
}
