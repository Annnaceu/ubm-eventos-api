// src/server.js — cria o app Express e abre a porta 3001
import express from "express";
import cors from "cors";
import eventosRoutes from "./routes/eventos.routes.js";
import authRoutes from "./routes/auth.routes.js"; // NOVO (Aula 11)
import meRoutes from "./routes/me.routes.js"; // NOVO (Aula 11)

const app = express();
const porta = 3001;

app.use(cors());
app.use(express.json()); // NOVO (Aula 9): corpo JSON -> req.body
app.use("/eventos", eventosRoutes);
app.use("/auth", authRoutes); // NOVO (Aula 11): as rotas de acesso
app.use("/me", meRoutes); // NOVO (Aula 11): o usuário logado

app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`);
});
