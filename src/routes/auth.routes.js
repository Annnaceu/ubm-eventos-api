// src/routes/auth.routes.js — as rotas de /auth (NOVO, Aula 11)
import { Router } from "express";
import { registrarUsuario } from "../data/usuarios.js";
import { validarRegistro } from "../validacao/usuario.js";

const router = Router();

// POST /auth/registro — cadastra um aluno
router.post("/registro", async (req, res) => {
  // 1. valida ANTES de gastar tempo com o hash e com o banco
  const { erros, dados } = validarRegistro(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    // 2. gera o hash e grava; 3. cada situação, um status
    const resultado = await registrarUsuario(dados);
    if (resultado.situacao === "email-em-uso") {
      return res.status(409).json({ erro: "Este e-mail já está cadastrado" });
    }
    res.status(201).json(resultado.usuario); // 201 + o usuário, SEM o hash
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
