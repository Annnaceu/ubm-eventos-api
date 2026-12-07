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

// NOVO (Aula 10): três inscrições de exemplo, todas no evento 2
// (o Workshop de React): o detalhe dele abre com 27 de 30 vagas
const inscricoes = [
   { nome: "Ana Souza", email: "ana.souza@exemplo.com", eventoId: 2 },
   { nome: "Bruno Lima", email: "bruno.lima@exemplo.com", eventoId: 2 },
   { nome: "Carla Mendes", email: "carla.mendes@exemplo.com", eventoId: 2 },
];

async function main() {
  // ALTERADO (Aula 10): esvazia AS DUAS tabelas na mesma instrução e zera
  // os dois contadores. Sozinho, o "Evento" seria recusado: as inscrições
  // apontam para ele (chave estrangeira)
  await prisma.$executeRaw`
     TRUNCATE TABLE "Inscricao", "Evento" RESTART IDENTITY`;
  // insere os seis de uma vez; o banco atribui os ids 1 a 6, em ordem
  await prisma.evento.createMany({ data: eventos });
  // NOVO (Aula 10): as inscrições DEPOIS dos eventos — o evento 2 precisa existir
  await prisma.inscricao.createMany({ data: inscricoes });
  console.log(
     `Seed concluído: ${eventos.length} eventos e ${inscricoes.length} inscrições`
  );
}

// executa e, com sucesso ou erro, fecha a conexão
main().finally(() => prisma.$disconnect());
