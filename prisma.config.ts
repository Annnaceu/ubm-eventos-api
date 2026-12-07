// prisma.config.ts — configuração lida pela CLI do Prisma (não pela API)
import "dotenv/config";   // no Prisma 7, o .env não é lido sozinho
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",                  // onde está a planta
  migrations: {
     path: "prisma/migrations",                    // onde ficam as migrations
     seed: "node prisma/seed.js",                  // o que roda no npx prisma db seed
  },
  datasource: {
     url: env("DATABASE_URL"),                     // o endereço do banco (.env)
  },
});
