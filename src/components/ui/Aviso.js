
"use client";

import { useEffect } from "react";
import { IconeAlerta, IconeCheck, IconeFechar } from "./Icones";
import estilos from "./ui.module.css";

const DURACAO_MS = 6000;

/*aviso pra mensagem de sucesso ou erro */
export default function Aviso({ tipo = "sucesso", titulo, mensagem, onFechar }) {
  useEffect(() => {
    const temporizador = setTimeout(onFechar, DURACAO_MS);
    return () => clearTimeout(temporizador);
  }, [onFechar]);

  const erro = tipo === "erro";

  return (
    <div
      className={`${estilos.aviso} ${erro ? estilos.avisoErro : estilos.avisoSucesso}`}
      role={erro ? "alert" : "status"}
    >
      <span className={estilos.avisoIcone}>
        {erro ? <IconeAlerta tamanho={18} /> : <IconeCheck tamanho={18} />}
      </span>
      <div className={estilos.avisoTexto}>
        <strong>{titulo}</strong>
        {mensagem && <p>{mensagem}</p>}
      </div>
      <button type="button" className={estilos.avisoFechar} onClick={onFechar} aria-label="Fechar aviso">
        <IconeFechar tamanho={16} />
      </button>
    </div>
  );
}
