// prisma.config.ts — configuração lida pela CLI do Prisma
import "dotenv/config";   // o Prisma 7 não lê o .env sozinho
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",          // a planta do banco
  migrations: {
     path: "prisma/migrations",            // o histórico da estrutura
  },
  datasource: {
     url: env("DATABASE_URL"),             // o endereço do banco, vindo do .env
  },
});
