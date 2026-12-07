// src/routes/auth.routes.js — as rotas de /auth (NOVO, Aula 11)
import { Router } from "express";
import { registrarUsuario, conferirCredenciais } from "../data/usuarios.js";
import { validarRegistro, validarLogin } from "../validacao/usuario.js";
import { gerarToken } from "../auth/token.js"; // NOVO (Aula 11, Etapa 3)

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

// NOVO (Aula 11, Etapa 3): POST /auth/login — troca e-mail e senha por um token
router.post("/login", async (req, res) => {
  const { erros, dados } = validarLogin(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const usuario = await conferirCredenciais(dados.email, dados.senha);
    if (!usuario) {
      // a MESMA mensagem para e-mail inexistente e senha errada:
      // não contamos a um estranho quais e-mails têm cadastro
      return res.status(401).json({ erro: "E-mail ou senha incorretos" });
    }
    // 200 + o token (para os próximos pedidos) + quem é o usuário (para a tela)
    res.json({ token: gerarToken(usuario), usuario });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
