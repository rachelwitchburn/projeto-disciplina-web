"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import ProjetoForm from "@/components/projetos/ProjetoForm";
import Aviso from "@/components/ui/Aviso";
import { IconeInfo, IconeVoltar } from "@/components/ui/Icones";
import ui from "@/components/ui/ui.module.css";
import estilos from "./page.module.css";

const CAMINHO = [
  { rotulo: "Web", href: "/" },
  { rotulo: "Meus Projetos", href: "/projetos" },
  { rotulo: "Novo Projeto" },
];


// TELA PRA CRIAR NOVO PROJETO

export default function NovoProjetoPage() {
  const router = useRouter();
  const [aviso, setAviso] = useState(null);

  const [chaveFormulario, setChaveFormulario] = useState(0);

  async function criarProjeto(valores) {
    let resposta;

    try {
      resposta = await fetch("/api/projetos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valores),
      });

    } catch {
      setAviso({
        tipo: "erro",
        titulo: "Sem conexão com o servidor",
        mensagem: "Verifique sua conexão e tente de novo",
      });

      return;
    }

    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
      setAviso({
        tipo: "erro",
        titulo: "Não foi possível criar o projeto",
        mensagem: dados.erro ?? "Ocorreu um erro inesperado. Tente novamente.",
      });

      // devolve os erros por campo para o formulario destacar
      const erro = new Error(dados.erro);
      erro.campos = dados.campos;
      throw erro;
    }

    // PRA FAZER: quando a tela incial do projeto existir tem que redirecionar para /projetos/[id]
    setChaveFormulario((chave) => chave + 1);

    setAviso({

      tipo: "sucesso",
      titulo: "Projeto criado!",
      mensagem: `"${dados.nome}" foi criado e você é o administrador.`,

    });
  }

  const fecharAviso = useCallback(() => setAviso(null), []);

  return (
    <AppShell
      titulo="Criar novo projeto"
      menuAtivo="projetos"
      caminho={CAMINHO}
      acoes={
        <Link href="/projetos" className={`${ui.botao} ${ui.botaoSecundario}`}>
          <IconeVoltar tamanho={16} />
          Voltar
        </Link>
      }
      >

      <p className={estilos.subtitulo}>
        Você será definido automaticamente como administrador do projeto.
      </p>

      <div className={estilos.grade}>
        <section className={ui.cartao} aria-label="Dados do projeto">
          <ProjetoForm
            key={chaveFormulario}
            onEnviar={criarProjeto}
            onCancelar={() => router.push("/projetos")}
          />
        </section>

        <aside className={estilos.informacoes}>
          <h2>
            <IconeInfo tamanho={18} />
            Informações
          </h2>
          <dl>
            <div>
              <dt>Administrador</dt>
              <dd>Quem cria o projeto passa a ser o administrador e pode adicionar participantes e alterar papéis.</dd>
            </div>
            <div>
              <dt>Datas</dt>
              <dd>A data prevista para conclusão deve ser igual ou posterior à data de início.</dd>
            </div>
            <div>
              <dt>Edição</dt>
              <dd>Este mesmo formulário é usado para editar o projeto, com os campos já preenchidos.</dd>
            </div>
          </dl>
        </aside>
      </div>

      {aviso && (
        <Aviso
          tipo={aviso.tipo}
          titulo={aviso.titulo}
          mensagem={aviso.mensagem}
          onFechar={fecharAviso}
        />
      )}
    </AppShell>
  );

}
