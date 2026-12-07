// src/routes/eventos.routes.js — as rotas de /eventos
import { Router } from "express";
import {
  listarEventos,
  buscarEventoPorId,
  criarEvento,
} from "../data/eventos.js";
import { validarEvento } from "../validacao/evento.js";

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

// NOVO (Aula 9): POST /eventos — cria um evento
router.post("/", async (req, res) => {
  // 1. valida ANTES de tocar no banco
  const { erros, dados } = validarEvento(req.body);
  if (erros.length > 0) {
    // 400: o pedido do cliente está errado; a lista diz o quê
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    // 2. grava; 3. responde 201 com o evento criado (já com id)
    const evento = await criarEvento(dados);
    res.status(201).json(evento);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
