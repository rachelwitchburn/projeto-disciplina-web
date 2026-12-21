import { prisma } from "@/lib/prisma";
import { ErroNegocio } from "@/lib/erros";
import { STATUS_PROJETO } from "@/lib/constantes";

const TAMANHO_MAXIMO_NOME = 120;
const TAMANHO_MAXIMO_DESCRICAO = 2000;

// transforma "AAAA-MM-DD" em date
// retorna um null se o texto n for uma data real 

function converterData(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return null;
  }
  const data = new Date(`${valor}T00:00:00.000Z`);
  if (Number.isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== valor) {
    return null;
  }
  return data;
}

/* valida os dados vindos do formulário de projeto */
export function validarDadosProjeto(dados) {
  const erros = {};

  const nome = typeof dados?.nome === "string" ? dados.nome.trim() : "";
  if (!nome) {
    erros.nome = "Informe o nome do projeto.";
  } else if (nome.length > TAMANHO_MAXIMO_NOME) {
    erros.nome = `O nome pode ter no máximo ${TAMANHO_MAXIMO_NOME} caracteres.`;
  }

  const descricao = typeof dados?.descricao === "string" ? dados.descricao.trim() : "";
  if (descricao.length > TAMANHO_MAXIMO_DESCRICAO) {
    erros.descricao = `A descrição pode ter no máximo ${TAMANHO_MAXIMO_DESCRICAO} caracteres.`;
  }

  const dataInicio = converterData(dados?.dataInicio);
  if (!dataInicio) {
    erros.dataInicio = "Informe uma data de início válida.";
  }

  const dataPrevistaConclusao = converterData(dados?.dataPrevistaConclusao);
  if (!dataPrevistaConclusao) {
    erros.dataPrevistaConclusao = "Informe uma data prevista para conclusão válida.";
  } else if (dataInicio && dataPrevistaConclusao < dataInicio) {
    erros.dataPrevistaConclusao =
      "A data prevista para conclusão deve ser igual ou posterior à data de início.";
  }

  const status = dados?.status ?? "PLANEJAMENTO";
  if (!Object.hasOwn(STATUS_PROJETO, status)) {
    erros.status = "Escolha um status válido.";
  }

  if (Object.keys(erros).length > 0) {
    throw new ErroNegocio("Verifique os campos destacados no formulário.", 400, erros);
  }

  return {
    nome,
    descricao: descricao || null,
    dataInicio,
    dataPrevistaConclusao,
    status,
  };
}

/* cria um projeto e define quem criou como ADMINISTRADOR */
export async function criarProjeto(dados, usuarioId) {
  const projeto = validarDadosProjeto(dados);

  return prisma.projeto.create({
    data: {
      ...projeto,
      membros: {
        create: { usuarioId, papel: "ADMINISTRADOR" },
      },
    },
    include: {
      membros: {
        select: {
          papel: true,
          usuario: { select: { id: true, nome: true, email: true } },
        },
      },
    },
  });
}

// projetos do usuário, com o papel dele e o progresso, mais recentes primeiro
export async function listarProjetosDoUsuario(usuarioId) {
  const participacoes = await prisma.membroProjeto.findMany({
    where: { usuarioId },
    orderBy: { projeto: { atualizadoEm: "desc" } },
    select: {
      papel: true,
      projeto: {
        select: {
          id: true,
          nome: true,
          descricao: true,
          status: true,
          dataInicio: true,
          dataPrevistaConclusao: true,
          atualizadoEm: true,
          membros: {
            orderBy: { entrouEm: "asc" },
            select: {
              papel: true,
              usuario: { select: { id: true, nome: true } },
            },
          },
          _count: { select: { tarefas: true } },
          tarefas: {
            where: { status: "CONCLUIDA" },
            select: { id: true },
          },
        },
      },
    },
  });

  return participacoes.map(({ papel, projeto }) => {
    const totalTarefas = projeto._count.tarefas;
    const tarefasConcluidas = projeto.tarefas.length;

    return {
      id: projeto.id,
      nome: projeto.nome,
      descricao: projeto.descricao,
      status: projeto.status,
      dataInicio: projeto.dataInicio,
      dataPrevistaConclusao: projeto.dataPrevistaConclusao,
      atualizadoEm: projeto.atualizadoEm,
      papel, // papel do usuário logado nesse projeto
      totalTarefas,
      tarefasConcluidas,
      progresso: totalTarefas === 0 ? 0 : Math.round((tarefasConcluidas / totalTarefas) * 100),
      administradores: projeto.membros
        .filter((membro) => membro.papel === "ADMINISTRADOR")
        .map((membro) => membro.usuario.nome),
      participantes: projeto.membros.map((membro) => membro.usuario),
    };
  });
}
