import estilos from "./ui.module.css";

const TONS = {
  azul: estilos.badgeAzul,
  lima: estilos.badgeLima,
  violeta: estilos.badgeVioleta,
  noite: estilos.badgeNoite,
  cinza: estilos.badgeCinza,
};

// tom: "azul" | "lima" | "violeta" | "noite" | "cinza"
export default function Badge({ tom = "cinza", icone, children }) {
  return (
    <span className={`${estilos.badge} ${TONS[tom] ?? TONS.cinza}`}>
      {icone}
      {children}
    </span>
  );
}
