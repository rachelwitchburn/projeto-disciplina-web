import { IconeCalendario, IconeEscudo, IconePasta, IconeUsuario } from "@/components/ui/Icones";
import Badge from "@/components/ui/Badge";
import { PAPEL_PROJETO, STATUS_PROJETO, TOM_STATUS_PROJETO } from "@/lib/constantes";
import estilos from "./CartaoProjeto.module.css";

const MAXIMO_AVATARES = 5;
const CORES_AVATAR = ["#e6f98c", "#d8f0ec", "#fde5d8", "#1c1c1c", "#2a9d8f"];
const CORES_TEXTO_AVATAR = ["#1c1c1c", "#1d6f65", "#9a4a22", "#ffffff", "#ffffff"];

// datas salvas à meia-noite UTC, formatar em UTC evita mostrar um dia antes
const formatadorData = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

function iniciais(nome) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

export default function CartaoProjeto({ projeto }) {
  const admin = projeto.papel === "ADMINISTRADOR";
  const avataresVisiveis = projeto.participantes.slice(0, MAXIMO_AVATARES);
  const avataresRestantes = projeto.participantes.length - avataresVisiveis.length;

  return (
    <article className={estilos.cartao}>
      <div className={estilos.topo}>
        <span className={estilos.iconePasta}>
          <IconePasta tamanho={20} />
        </span>
        <Badge
          tom={admin ? "noite" : "cinza"}
          icone={admin ? <IconeEscudo tamanho={13} /> : <IconeUsuario tamanho={13} />}
        >
          {PAPEL_PROJETO[projeto.papel]}
        </Badge>
      </div>

      <h2 className={estilos.nome}>{projeto.nome}</h2>
      <p className={estilos.descricao}>{projeto.descricao || "Sem descrição."}</p>

      <div className={estilos.detalhes}>
        <Badge tom={TOM_STATUS_PROJETO[projeto.status]}>{STATUS_PROJETO[projeto.status]}</Badge>
        <span className={estilos.datas}>
          <IconeCalendario tamanho={14} />
          {formatadorData.format(new Date(projeto.dataInicio))} –{" "}
          {formatadorData.format(new Date(projeto.dataPrevistaConclusao))}
        </span>
      </div>

      <div className={estilos.progresso}>
        <div className={estilos.textoProgresso}>
          <span>
            {projeto.tarefasConcluidas} de {projeto.totalTarefas} tarefas concluídas
          </span>
          <strong>{projeto.progresso}%</strong>
        </div>
        <div
          className={estilos.barra}
          role="progressbar"
          aria-valuenow={projeto.progresso}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progresso de ${projeto.nome}`}
        >
          <span style={{ width: `${projeto.progresso}%` }} />
        </div>
      </div>

      <div className={estilos.rodape}>
        <div className={estilos.avatares} aria-label={`${projeto.participantes.length} participantes`}>
          {avataresVisiveis.map((participante, indice) => (
            <span
              key={participante.id}
              className={estilos.avatar}
              title={participante.nome}
              style={{
                background: CORES_AVATAR[indice % CORES_AVATAR.length],
                color: CORES_TEXTO_AVATAR[indice % CORES_TEXTO_AVATAR.length],
              }}
            >
              {iniciais(participante.nome)}
            </span>
          ))}
          {avataresRestantes > 0 && (
            <span className={`${estilos.avatar} ${estilos.avatarMais}`}>+{avataresRestantes}</span>
          )}
        </div>
        <span className={estilos.admin}>Admin: {projeto.administradores.join(", ")}</span>
      </div>
    </article>
  );
}
