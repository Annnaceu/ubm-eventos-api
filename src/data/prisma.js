// src/data/prisma.js — UMA conexão com o banco para a API inteira
import "dotenv/config";                        // .env -> process.env
import { PrismaClient } from "@prisma/client"; // gerado pelo generate
import { PrismaPg } from "@prisma/adapter-pg"; // ponte com o driver pg

// o adapter recebe o endereço do banco, lido do .env
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// uma única instância, compartilhada por quem importar este arquivo
export const prisma = new PrismaClient({ adapter });
