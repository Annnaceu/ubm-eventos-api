// src/routes/eventos.routes.js — as rotas de /eventos
import { Router } from "express";
import { eventos } from "../data/eventos.js";

const router = Router();

// GET /eventos e GET /eventos?q=texto
router.get("/", (req, res) => {
  // req.query.q é string OU undefined (quando o parâmetro não vem).
  // O ?? "" troca undefined por texto vazio: toLowerCase fica seguro.
  const q = (req.query.q ?? "").toLowerCase();

  // sem filtro (ausente ou "?q="): devolve a lista inteira
  if (q === "") {
    return res.json(eventos);
  }

  // com filtro: a mesma lógica do .filter() da Aula 4, no servidor
  const filtrados = eventos.filter((e) =>
    e.titulo.toLowerCase().includes(q)
  );
  res.json(filtrados);
});

// GET /eventos/:id
router.get("/:id", (req, res) => {
  const evento = eventos.find((e) => e.id === Number(req.params.id));
  if (!evento) {
    return res.status(404).json({ erro: "Evento não encontrado" });
  }
  res.json(evento);
});

export default router;
