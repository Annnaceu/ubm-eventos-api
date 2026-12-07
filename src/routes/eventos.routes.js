// src/routes/eventos.routes.js — as rotas de /eventos
import { Router } from "express";
import { listarEventos, buscarEventoPorId } from "../data/eventos.js";

const router = Router();

// GET /eventos e GET /eventos?q=texto
router.get("/", async (req, res) => {
  try {
    const eventos = await listarEventos(req.query.q); // espera o banco
    res.json(eventos);
  } catch (erro) {
    console.error(erro);               // o detalhe fica no terminal
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

// GET /eventos/:id
router.get("/:id", async (req, res) => {
  try {
    const evento = await buscarEventoPorId(Number(req.params.id));
    if (!evento) {
      // retorno antecipado: responde 404 e ENCERRA a função
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    res.json(evento);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
