import { NextResponse } from "next/server";
import { exigirUsuarioLogado } from "@/lib/auth";
import { respostaDeErro } from "@/lib/api";
import { ErroNegocio } from "@/lib/erros";
import { criarProjeto, listarProjetosDoUsuario } from "@/services/projetoService";

// GET /api/projetos: projetos que o usuário participa
export async function GET(request) {
  try {
    const usuario = await exigirUsuarioLogado(request);
    const projetos = await listarProjetosDoUsuario(usuario.id);
    return NextResponse.json(projetos);
  } catch (erro) {
    return respostaDeErro(erro);
  }
}

// POST /api/projetos: cria um projeto

export async function POST(request) {
  try {
    const usuario = await exigirUsuarioLogado(request);

    let corpo;
    try {
      corpo = await request.json();
    } catch {
      throw new ErroNegocio("Corpo da requisição inválido.", 400);
    }

    const projeto = await criarProjeto(corpo, usuario.id);
    return NextResponse.json(projeto, { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro);
  }
}
