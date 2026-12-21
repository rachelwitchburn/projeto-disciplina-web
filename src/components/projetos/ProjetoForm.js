"use client";

import { useState } from "react";
import { STATUS_PROJETO } from "@/lib/constantes";
import ui from "@/components/ui/ui.module.css";
import estilos from "./ProjetoForm.module.css";

const VALORES_VAZIOS = {
  nome: "",
  descricao: "",
  dataInicio: "",
  dataPrevistaConclusao: "",
  status: "PLANEJAMENTO",
};

// mesmas regras do service, o backend valida de novo

function validar(valores) {
  const erros = {};

  if (!valores.nome.trim()) erros.nome = "Informe o nome do projeto.";

  if (!valores.dataInicio) erros.dataInicio = "Informe a data de início.";

  if (!valores.dataPrevistaConclusao) {
    erros.dataPrevistaConclusao = "Informe a data prevista para conclusão.";

  } else if (valores.dataInicio && valores.dataPrevistaConclusao < valores.dataInicio) {
    erros.dataPrevistaConclusao = "A data prevista para conclusão deve ser igual ou posterior à data de início";
  }

  return erros;
}

function MensagemErro({ campo, erros }) {

  if (!erros[campo]) return null;

  return (

    <p id={`erro-${campo}`} className={ui.mensagemCampo} role="alert">
      {erros[campo]}
    </p>

  );
}

// reutilizado na criação e na edição (valoresIniciais)
export default function ProjetoForm({
  valoresIniciais,
  onEnviar,
  onCancelar,
  textoBotao = "Criar Projeto",
  textoCarregando = "Criando...",
}) 

{
  const [valores, setValores] = useState({ ...VALORES_VAZIOS, ...valoresIniciais });
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setValores((anteriores) => ({ ...anteriores, [name]: value }));
    setErros((anteriores) => ({ ...anteriores, [name]: undefined }));
  }

  function escolherStatus(status) {
    setValores((anteriores) => ({ ...anteriores, status }));
  }

  async function enviar(evento) {
    evento.preventDefault();

    const errosEncontrados = validar(valores);
    setErros(errosEncontrados);
    if (Object.keys(errosEncontrados).length > 0) return;

    setEnviando(true);
    try {
      await onEnviar(valores);
    } catch (erro) {
      if (erro?.campos) setErros(erro.campos);
    } finally {
      setEnviando(false);
    }
  }

  function propsDoCampo(nome) {
    return {
      id: `projeto-${nome}`,
      name: nome,
      value: valores[nome],
      onChange: alterarCampo,
      disabled: enviando,
      "aria-invalid": erros[nome] ? true : undefined,
      "aria-describedby": erros[nome] ? `erro-${nome}` : undefined,
      className: `${ui.campo} ${erros[nome] ? ui.campoInvalido : ""}`,
    };
  }

  return (
    <form onSubmit={enviar} noValidate className={estilos.formulario} aria-busy={enviando}>
      <div className={estilos.linha}>
        <label htmlFor="projeto-nome" className={ui.rotulo}>
          Nome do projeto<span className={ui.obrigatorio}>*</span>
        </label>
        <input
          type="text"
          maxLength={120}
          placeholder="Ex.: Site da Semana de Computação"
          autoComplete="off"
          {...propsDoCampo("nome")}
        />
        <MensagemErro campo="nome" erros={erros} />
      </div>

      <div className={estilos.linha}>
        <label htmlFor="projeto-descricao" className={ui.rotulo}>
          Descrição
        </label>
        <textarea
          rows={4}
          maxLength={2000}
          placeholder="Do que se trata o projeto?"
          {...propsDoCampo("descricao")}
        />
        <MensagemErro campo="descricao" erros={erros} />
      </div>

      <div className={estilos.datas}>
        <div>
          <label htmlFor="projeto-dataInicio" className={ui.rotulo}>
            Data de início<span className={ui.obrigatorio}>*</span>
          </label>
          
          <input type="date" {...propsDoCampo("dataInicio")} />
          <MensagemErro campo="dataInicio" erros={erros} />
        </div>
        <div>
          <label htmlFor="projeto-dataPrevistaConclusao" className={ui.rotulo}>
            Data prevista para conclusão<span className={ui.obrigatorio}>*</span>
          </label>

          <input
            type="date"
            min={valores.dataInicio || undefined}
            {...propsDoCampo("dataPrevistaConclusao")}
          />
          <MensagemErro campo="dataPrevistaConclusao" erros={erros} />

        </div>
      </div>

      <fieldset className={estilos.grupoStatus}>
        
        <legend className={ui.rotulo}>
          Status<span className={ui.obrigatorio}>*</span>
        </legend>

        <div className={estilos.opcoesStatus} role="radiogroup" aria-label="Status do projeto">
          {Object.entries(STATUS_PROJETO).map(([valor, rotulo]) => {
            const selecionado = valores.status === valor;

            return (
              <button
                key={valor}
                type="button"
                role="radio"
                aria-checked={selecionado}
                disabled={enviando}
                onClick={() => escolherStatus(valor)}
                className={estilos.opcaoStatus}
              >
                {rotulo}
              </button>

            );
          })}
        </div>
        <MensagemErro campo="status" erros={erros} />
      </fieldset>

      <div className={estilos.acoes}>
        
        <button
          type="button"
          className={`${ui.botao} ${ui.botaoSecundario}`}
          onClick={onCancelar}
          disabled={enviando}
        >
          Cancelar
        </button>

        <button type="submit" className={`${ui.botao} ${ui.botaoPrimario}`} disabled={enviando}>
          {enviando ? textoCarregando : textoBotao}
        </button>

      </div>
    </form>
  );
}
