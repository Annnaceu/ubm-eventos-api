// prisma/seed.js — popula o banco com os eventos iniciais
import { prisma } from "../src/data/prisma.js"; // extensão .js obrigatória

// os seis eventos do array da Aula 7, SEM o id: quem numera é o banco
const eventos = [
   { titulo: "Semana de Engenharia de Software", tipo: "Congresso",
     data: "14/09/2026", local: "Auditório Central", vagas: 120,
     descricao: "Palestras, painéis e oficinas sobre a profissão e o mercado de software." },
   { titulo: "Workshop de React", tipo: "Workshop",
     data: "21/09/2026", local: "Laboratório 3", vagas: 30,
     descricao: "Oficina prática de componentes, estado e consumo de APIs com React." },
   { titulo: "Palestra: Carreira em TI", tipo: "Palestra",
     data: "28/09/2026", local: "Auditório Central", vagas: 80,
     descricao: "Profissionais da região contam como entraram e cresceram na área." },
   { titulo: "Hackathon UBM", tipo: "Competição",
     data: "05/10/2026", local: "Bloco C", vagas: 60,
     descricao: "Equipes desenvolvem, em 24 horas, soluções para problemas reais da cidade." },
   { titulo: "Minicurso de Git e GitHub", tipo: "Minicurso",
     data: "13/10/2026", local: "Laboratório 2", vagas: 25,
     descricao: "Versionamento do zero: commits, branches, tags e repositórios remotos." },
   { titulo: "Feira de Estágios", tipo: "Feira",
     data: "20/10/2026", local: "Pátio Coberto", vagas: 200,
     descricao: "Empresas parceiras apresentam vagas e recebem currículos dos estudantes." },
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
