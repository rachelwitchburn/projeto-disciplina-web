import { NextResponse } from "next/server";
import { ErroNegocio } from "@/lib/erros";

// transforma qualquer erro lançado nas rotas em uma resposta JSON padronizada:
// { erro: "mensagem", campos?: { nomeDoCampo: "mensagem" } }

export function respostaDeErro(erro) {
  if (erro instanceof ErroNegocio) {
    return NextResponse.json(
      { erro: erro.message, campos: erro.campos },
      { status: erro.status }
    );
  }

  console.error(erro);
  return NextResponse.json(
    { erro: "Erro interno do servidor. Tente novamente." },
    { status: 500 }
  );
}
