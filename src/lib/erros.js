
// erro de regra de negócio ou validação, com o status HTTP que a API deve devolver
// "campos" guarda as mensagens de erro de cada campo do formulário, quando houver
export class ErroNegocio extends Error {
  constructor(mensagem, status = 400, campos = undefined) {
    super(mensagem);
    this.name = "ErroNegocio";
    this.status = status;
    this.campos = campos;
  }
}
