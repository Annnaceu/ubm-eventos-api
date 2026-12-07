// src/server.js — cria o app Express e abre a porta 3001
import express from "express";
import eventosRoutes from "./routes/eventos.routes.js";

const app = express();
const porta = 3001;

app.use("/eventos", eventosRoutes);

app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`);
});
