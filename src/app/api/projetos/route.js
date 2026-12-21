import { NextResponse } from "next/server";
import { exigirUsuarioLogado } from "@/lib/auth";
import { respostaDeErro } from "@/lib/api";
import { ErroNegocio } from "@/lib/erros";
import { criarProjeto } from "@/services/projetoService";

// POST /api/projetos — cria um novo projeto
//ROTA DA API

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
