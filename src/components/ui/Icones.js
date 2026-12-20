
function Icone({ tamanho = 20, children, ...resto }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...resto}
    >
      {children}
    </svg>
  );
}

export function IconeLogo({ tamanho = 32 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="#006ee9" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#d0ffa4" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="2.4" fill="#e8a0ff" />
    </svg>
  );
}

export function IconeGrade(props) {
  return (
    <Icone {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </Icone>
  );
}

export function IconePasta(props) {
  return (
    <Icone {...props}>
      <path d="M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2h7.4a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    </Icone>
  );
}

export function IconeGrafico(props) {
  return (
    <Icone {...props}>
      <path d="M4 20h16" />
      <path d="M7 16v-4" />
      <path d="M12 16V8" />
      <path d="M17 16v-6" />
    </Icone>
  );
}

export function IconeSair(props) {
  return (
    <Icone {...props}>
      <path d="M14 4h3.5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14" />
      <path d="M10 16l-4-4 4-4" />
      <path d="M6 12h9" />
    </Icone>
  );
}

export function IconeInfo(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </Icone>
  );
}

export function IconeCheck(props) {
  return (
    <Icone {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icone>
  );
}

export function IconeAlerta(props) {
  return (
    <Icone {...props}>
      <path d="M12 8v5" />
      <path d="M12 16.5h.01" />
      <circle cx="12" cy="12" r="8.5" />
    </Icone>
  );
}

export function IconeFechar(props) {
  return (
    <Icone {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Icone>
  );
}

export function IconeVoltar(props) {
  return (
    <Icone {...props}>
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </Icone>
  );
}

export function IconeMais(props) {
  return (
    <Icone {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Icone>
  );
}
