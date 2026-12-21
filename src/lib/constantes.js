
// valores do enum StatusProjeto (schema.prisma) e o texto mostrado na tela

export const STATUS_PROJETO = {
  PLANEJAMENTO: "Planejamento",
  EM_ANDAMENTO: "Em Andamento",
  CONCLUIDO: "Concluído",
  CANCELADO: "Cancelado",
};

export const PAPEL_PROJETO = {
  ADMINISTRADOR: "Administrador",
  MEMBRO: "Membro",
};

// cor do badge de cada status
export const TOM_STATUS_PROJETO = {
  PLANEJAMENTO: "violeta",
  EM_ANDAMENTO: "azul",
  CONCLUIDO: "lima",
  CANCELADO: "cinza",
};
