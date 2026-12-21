"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import CartaoProjeto from "@/components/projetos/CartaoProjeto";
import { IconeMais, IconePasta } from "@/components/ui/Icones";
import ui from "@/components/ui/ui.module.css";
import estilos from "./page.module.css";

const FILTROS = [
  { id: "TODOS", rotulo: "Todos" },
  { id: "ADMINISTRADOR", rotulo: "Administrador" },
  { id: "MEMBRO", rotulo: "Membro" },
];

async function buscarProjetos() {
  const resposta = await fetch("/api/projetos");
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(dados.erro ?? "Não foi possível carregar seus projetos.");
  }
  return dados;
}

export default function MeusProjetosPage() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [filtro, setFiltro] = useState("TODOS");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let cancelado = false;

    buscarProjetos()
      .then((lista) => {
        if (cancelado) return;
        setProjetos(lista);
        setErro(null);
      })
      .catch((falha) => {
        if (!cancelado) setErro(falha.message);
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    // evita atualizar o estado se a pessoa sair da página antes da resposta
    return () => {
      cancelado = true;
    };
  }, [tentativa]);

  function tentarDeNovo() {
    setCarregando(true);
    setErro(null);
    setTentativa((valor) => valor + 1);
  }

  const contagem = {
    TODOS: projetos.length,
    ADMINISTRADOR: projetos.filter((projeto) => projeto.papel === "ADMINISTRADOR").length,
    MEMBRO: projetos.filter((projeto) => projeto.papel === "MEMBRO").length,
  };

  const projetosFiltrados =
    filtro === "TODOS" ? projetos : projetos.filter((projeto) => projeto.papel === filtro);

  return (
    <AppShell
      titulo="Meus projetos"
      menuAtivo="projetos"
      acoes={
        <Link href="/projetos/novo" className={`${ui.botao} ${ui.botaoPrimario}`}>
          <IconeMais tamanho={16} />
          Novo projeto
        </Link>
      }
    >
      <p className={estilos.subtitulo}>Projetos dos quais você participa e o seu papel em cada um.</p>

      <div className={estilos.filtros} role="group" aria-label="Filtrar por papel">
        {FILTROS.map(({ id, rotulo }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filtro === id}
            className={estilos.filtro}
            onClick={() => setFiltro(id)}
            disabled={carregando}
          >
            {rotulo}
            <span className={estilos.contador}>{carregando ? "–" : contagem[id]}</span>
          </button>
        ))}
      </div>

      {carregando && (
        <div className={estilos.grade} aria-busy="true" aria-label="Carregando projetos">
          {[1, 2, 3].map((item) => (
            <div key={item} className={estilos.esqueleto} />
          ))}
        </div>
      )}

      {!carregando && erro && (
        <div className={`${ui.cartao} ${estilos.estado}`} role="alert">
          <strong>Não foi possível carregar seus projetos</strong>
          <p>{erro}</p>
          <button type="button" className={`${ui.botao} ${ui.botaoSecundario}`} onClick={tentarDeNovo}>
            Tentar de novo
          </button>
        </div>
      )}

      {!carregando && !erro && projetos.length === 0 && (
        <div className={`${ui.cartao} ${estilos.estado}`}>
          <span className={estilos.iconeVazio}>
            <IconePasta tamanho={28} />
          </span>
          <strong>Você ainda não participa de nenhum projeto</strong>
          <p>Crie um projeto para começar a organizar as tarefas da sua equipe.</p>
          <Link href="/projetos/novo" className={`${ui.botao} ${ui.botaoPrimario}`}>
            <IconeMais tamanho={16} />
            Criar primeiro projeto
          </Link>
        </div>
      )}

      {!carregando && !erro && projetos.length > 0 && (
        <>
          {projetosFiltrados.length === 0 ? (
            <p className={estilos.semResultado}>Nenhum projeto com esse papel.</p>
          ) : (
            <div className={estilos.grade}>
              {projetosFiltrados.map((projeto) => (
                <CartaoProjeto key={projeto.id} projeto={projeto} />
              ))}
            </div>
          )}
        </>
      )}
    </AppShell>
  );
}
