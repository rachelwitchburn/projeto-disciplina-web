import Link from "next/link";
import { IconeGrade, IconeGrafico, IconeLogo, IconePasta, IconeSair } from "@/components/ui/Icones";
import ui from "@/components/ui/ui.module.css";
import estilos from "./AppShell.module.css";

// menu lateral em seções
const SECOES_MENU = [
  {
    titulo: "Geral",
    itens: [{ id: "visao-geral", rotulo: "Visão Geral", href: "/", Icone: IconeGrade }],
  },
  {
    titulo: "Trabalho",
    itens: [{ id: "projetos", rotulo: "Meus Projetos", href: "/projetos", Icone: IconePasta }],
  },
  {
    titulo: "Análises",
    itens: [{ id: "relatorios", rotulo: "Relatórios", href: "/relatorios", Icone: IconeGrafico }],
  },
];

function iniciais(nome) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

/* estrutura das telas internas: menu lateral, barra superior e conteúdo
   - titulo: título da página, mostrado na barra superior
    - menuAtivo: "visao-geral" | "projetos" | "relatorios"
    - caminho: [{ rotulo, href? }] (breadcrumb acima do título)
    - acoes: botões extras na direita da barra superior (ex.: "+ Novo Projeto")
    - usuario: { nome, email } (opcional, até o login do módulo 1 ficar pronto)
 */

export default function AppShell({ titulo, menuAtivo, caminho = [], acoes, usuario, children }) {

  return (
    <div className={`${ui.tema} ${estilos.fundo}`}>
      <div className={estilos.moldura}>
        <aside className={estilos.lateral}>
          <Link href="/" className={estilos.logo}>
            <IconeLogo tamanho={30} />
            <span>Web</span>
          </Link>

          <nav aria-label="Menu principal" className={estilos.navegacao}>
            {SECOES_MENU.map((secao) => (
              <div key={secao.titulo} className={estilos.secao}>
                <span className={estilos.tituloSecao}>{secao.titulo}</span>
                <ul className={estilos.menu}>
                  {secao.itens.map(({ id, rotulo, href, Icone }) => {
                    const ativo = id === menuAtivo;
                    return (
                      <li key={id}>
                        <Link
                          href={href}
                          className={`${estilos.itemMenu} ${ativo ? estilos.itemMenuAtivo : ""}`}
                          aria-current={ativo ? "page" : undefined}
                        >

                          <Icone tamanho={19} />
                          <span>{rotulo}</span>
                        </Link>
                      </li>
                    );

                  })}

                </ul>
              </div>
            ))}

          </nav>

          <div className={estilos.rodapeLateral}>
            <Link href="/login" className={estilos.itemMenu}>
              <IconeSair tamanho={19} />
              <span>Sair do sistema</span>
            </Link>
          </div>
        </aside>

        <div className={estilos.principal}>
          <header className={estilos.topo}>
            <div className={estilos.tituloTopo}>
              {caminho.length > 0 && (
                <nav className={estilos.caminho} aria-label="Você está em">
                  <ol>
                    {caminho.map((item, indice) => {
                      const ultimo = indice === caminho.length - 1;
                      return (
                        <li key={item.rotulo}>
                          {item.href && !ultimo ? (
                            <Link href={item.href}>{item.rotulo}</Link>
                          ) : (
                            <span aria-current={ultimo ? "page" : undefined}>{item.rotulo}</span>
                          )}

                        </li>
                      );

                    })}

                  </ol>
                </nav>
              )}

              {titulo && <h1>{titulo}</h1>}

            </div>

            <div className={estilos.acoesTopo}>
              {acoes}
              {usuario && (
                <span className={estilos.avatar} title={`${usuario.nome} (${usuario.email})`}>
                  {iniciais(usuario.nome)}
                </span>
              )}
            </div>
          </header>

          <main className={estilos.conteudo}>{children}</main>
        </div>
      </div>
    </div>
  );
}
