// src/middlewares/autenticacao.js — os dois porteiros da API (NOVO, Aula 11)
import { verificarToken } from "../auth/token.js";

// AUTENTICAÇÃO — "quem é você?": exige um token válido; falhou, 401
export function autenticar(req, res, next) {
  // o cliente manda o token no cabeçalho: Authorization: Bearer eyJhbGci...
  const cabecalho = req.headers.authorization ?? "";
  const [tipo, token] = cabecalho.split(" "); // ["Bearer", "eyJhbGci..."]
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ erro: "Faça login para continuar" });
  }
  let carga;
  try {
    carga = verificarToken(token); // assinatura e validade (exp)
  } catch {
    // adulterado, assinado com outro segredo ou expirado: tudo é 401
    return res
      .status(401)
      .json({ erro: "Sessão inválida ou expirada: faça login novamente" });
  }
  // deixa o usuário PENDURADO na requisição para quem vier depois na fila
  req.usuario = {
    id: Number(carga.sub), nome: carga.nome, perfil: carga.perfil,
  };
  next(); // passa a vez: o próximo middleware (ou a rota) roda agora
}

// AUTORIZAÇÃO — "você pode?": uma FUNÇÃO que FABRICA um middleware.
// autorizar("ADMIN") devolve um middleware que só deixa passar o ADMIN
export function autorizar(...perfis) {
  return (req, res, next) => {
    // roda DEPOIS de autenticar: req.usuario já existe
    if (!perfis.includes(req.usuario?.perfil)) {
      // 403: sei quem você é, mas o seu perfil não pode fazer isto
      return res.status(403).json({
        erro: "Acesso negado: seu perfil não tem permissão para esta ação",
      });
    }
    next();
  };
}
