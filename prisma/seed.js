// prisma/seed.js — popula o banco com os eventos iniciais
import bcrypt from "bcrypt"; // NOVO (Aula 11): o seed também grava só hashes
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

// três inscrições de exemplo, todas no evento 2 (o Workshop de React):
// o detalhe dele abre com 27 de 30 vagas
// ALTERADO (Aula 11): quem se inscreve é um USUÁRIO — Ana (2), Bruno (3), Carla (4)
const inscricoes = [
   { usuarioId: 2, eventoId: 2 },
   { usuarioId: 3, eventoId: 2 },
   { usuarioId: 4, eventoId: 2 },
];

// NOVO (Aula 11): os usuários de exemplo. A senha em texto existe SÓ aqui,
// no código do seed (dado de desenvolvimento); para o banco vai o hash.
// O administrador só nasce pelo seed: o cadastro pela API cria sempre ALUNO
const usuarios = [
   { nome: "Administração UBM Eventos", email: "admin@exemplo.com",
     senha: "admin123", perfil: "ADMIN" },
   { nome: "Ana Souza", email: "ana.souza@exemplo.com", senha: "aluno123" },
   { nome: "Bruno Lima", email: "bruno.lima@exemplo.com", senha: "aluno123" },
   { nome: "Carla Mendes", email: "carla.mendes@exemplo.com", senha: "aluno123" },
];

async function main() {
  // ALTERADO (Aula 11): esvazia AS TRÊS tabelas na mesma instrução e zera
  // os três contadores (as chaves estrangeiras impedem esvaziar uma só)
  await prisma.$executeRaw`
     TRUNCATE TABLE "Inscricao", "Evento", "Usuario" RESTART IDENTITY`;
  // insere os seis de uma vez; o banco atribui os ids 1 a 6, em ordem
  await prisma.evento.createMany({ data: eventos });
  // NOVO (Aula 11): um usuário por vez, na ordem do array (ids 1 a 4);
  // { senha, ...usuario } separa a senha do resto, e só o hash vai ao banco
  for (const { senha, ...usuario } of usuarios) {
     const senhaHash = await bcrypt.hash(senha, 10);
     await prisma.usuario.create({ data: { ...usuario, senhaHash } });
  }
  // dentro da main, a última inserção (a ordem é eventos, usuários, inscrições):
  // as inscrições POR ÚLTIMO: o evento 2 e os usuários 2 a 4 precisam existir
  await prisma.inscricao.createMany({ data: inscricoes });
  console.log(
     `Seed concluído: ${eventos.length} eventos, ${usuarios.length} usuários e ${inscricoes.length} inscrições`
  );
}

// executa e, com sucesso ou erro, fecha a conexão
main().finally(() => prisma.$disconnect());
