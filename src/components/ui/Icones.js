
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
      <rect width="32" height="32" rx="10" fill="#1c1c1c" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#e6f98c" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="2.4" fill="#2a9d8f" />
    </svg>
  );
}


export function IconePasta(props) {
  return (
    <Icone {...props}>
      <path d="M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2h7.4a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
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

export function IconeCalendario(props) {
  return (
    <Icone {...props}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16" />
      <path d="M9 3v4" />
      <path d="M15 3v4" />
    </Icone>
  );
}

export function IconeEscudo(props) {
  return (
    <Icone {...props}>
      <path d="M12 3.5l7 3v5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9v-5z" />
    </Icone>
  );
}

export function IconeUsuario(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
    </Icone>
  );
}
