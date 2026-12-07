// src/server.js — cria o app Express e abre a porta 3001
import express from "express";
import cors from "cors";
import eventosRoutes from "./routes/eventos.routes.js";

const app = express();
const porta = 3001;

app.use(cors());
app.use(express.json()); // NOVO (Aula 9): corpo JSON -> req.body
app.use("/eventos", eventosRoutes);

app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`);
});
