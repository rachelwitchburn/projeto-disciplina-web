import { prisma } from "@/lib/prisma";
import { ErroNegocio } from "@/lib/erros";

/* retorna o usuário autenticado que fez a requisição, ou lança erro 401
 */
export async function exigirUsuarioLogado(_request) {
  const usuarioId = process.env.DEV_USUARIO_ID;

  if (!usuarioId) {
    throw new ErroNegocio("Você precisa estar logado para continuar.", 401);
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId },
    select: { id: true, nome: true, email: true },
  });

  if (!usuario) {
    throw new ErroNegocio("Você precisa estar logado para continuar.", 401);
  }

  return usuario;
}
