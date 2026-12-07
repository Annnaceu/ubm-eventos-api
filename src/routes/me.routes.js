// src/routes/me.routes.js — as rotas do usuário logado (NOVO, Aula 11)
import { Router } from "express";
import { autenticar } from "../middlewares/autenticacao.js";
import { buscarUsuarioPorId } from "../data/usuarios.js";

const router = Router();

// GET /me — "quem sou eu?": a rota protegida mais simples possível.
// autenticar roda ANTES: sem token válido, a função abaixo nem é chamada
router.get("/", autenticar, async (req, res) => {
  try {
    // o id vem do TOKEN (req.usuario), nunca da URL nem do corpo
    const usuario = await buscarUsuarioPorId(req.usuario.id);
    if (!usuario) {
      // token válido de um usuário que não existe mais (o seed rodou de novo):
      // a "sessão" não vale — 401, como um token vencido
      return res
        .status(401)
        .json({ erro: "Sessão inválida ou expirada: faça login novamente" });
    }
    res.json(usuario); // 200 + os dados públicos
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
