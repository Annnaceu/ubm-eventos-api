// prisma/seed.js — popula o banco com os eventos iniciais
import { prisma } from "../src/data/prisma.js"; // extensão .js obrigatória

// os seis eventos do array da Aula 7, SEM o id: quem numera é o banco
const eventos = [
   { titulo: "Semana de Engenharia de Software", tipo: "Congresso",
     data: "14/09/2026", local: "Auditório Central", vagas: 120 },
   { titulo: "Workshop de React", tipo: "Workshop",
     data: "21/09/2026", local: "Laboratório 3", vagas: 30 },
   { titulo: "Palestra: Carreira em TI", tipo: "Palestra",
     data: "28/09/2026", local: "Auditório Central", vagas: 80 },
   { titulo: "Hackathon UBM", tipo: "Competição",
     data: "05/10/2026", local: "Bloco C", vagas: 60 },
   { titulo: "Minicurso de Git e GitHub", tipo: "Minicurso",
     data: "13/10/2026", local: "Laboratório 2", vagas: 25 },
   { titulo: "Feira de Estágios", tipo: "Feira",
     data: "20/10/2026", local: "Pátio Coberto", vagas: 200 },
];

async function main() {
  // esvazia a tabela E zera o contador: os ids voltam a começar em 1
  await prisma.$executeRaw`TRUNCATE TABLE "Evento" RESTART IDENTITY`;

    // insere os seis de uma vez; o banco atribui os ids 1 a 6, em ordem
    await prisma.evento.createMany({ data: eventos });

    console.log(`Seed concluído: ${eventos.length} eventos`);
}

// executa e, com sucesso ou erro, fecha a conexão
main().finally(() => prisma.$disconnect());
