import Link from "next/link";
import { IconeLogo, IconePasta } from "@/components/ui/Icones";
import ui from "@/components/ui/ui.module.css";
import estilos from "./AppShell.module.css";

const ITENS_MENU = [{ id: "projetos", rotulo: "Meus Projetos", href: "/projetos", Icone: IconePasta }];

// caminho: [{ rotulo, href? }], o último item é a página atual
export default function AppShell({ titulo, menuAtivo, caminho = [], acoes, children }) {
  return (
    <div className={`${ui.tema} ${estilos.fundo}`}>
      <div className={estilos.moldura}>
        <aside className={estilos.lateral}>
          <span className={estilos.logo}>
            <IconeLogo tamanho={30} />
            <span>Web</span>
          </span>

          <nav aria-label="Menu principal">
            <ul className={estilos.menu}>
              {ITENS_MENU.map(({ id, rotulo, href, Icone }) => {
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
          </nav>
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

            {acoes && <div className={estilos.acoesTopo}>{acoes}</div>}
          </header>

          <main className={estilos.conteudo}>{children}</main>
        </div>
      </div>
    </div>
  );
}
