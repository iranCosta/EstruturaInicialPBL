/** Estados do chamado e máquina de estados (RN03). */
export enum StatusChamado {
  ABERTO = 'ABERTO',
  EM_ATENDIMENTO = 'EM_ATENDIMENTO',
  RESOLVIDO = 'RESOLVIDO',
  ENCERRADO = 'ENCERRADO',
}

/** ABERTO -> EM_ATENDIMENTO -> RESOLVIDO -> ENCERRADO; RESOLVIDO volta a EM_ATENDIMENTO na reabertura. */
const TRANSICOES: Readonly<Record<StatusChamado, readonly StatusChamado[]>> = {
  [StatusChamado.ABERTO]: [StatusChamado.EM_ATENDIMENTO],
  [StatusChamado.EM_ATENDIMENTO]: [StatusChamado.RESOLVIDO],
  [StatusChamado.RESOLVIDO]: [StatusChamado.ENCERRADO, StatusChamado.EM_ATENDIMENTO],
  [StatusChamado.ENCERRADO]: [], // imutável
};

export function transicaoValida(de: StatusChamado, para: StatusChamado): boolean {
  return TRANSICOES[de].includes(para);
}

export function validarTransicao(de: StatusChamado, para: StatusChamado): void {
  if (!transicaoValida(de, para)) {
    throw new Error(`Transição de status inválida: ${de} -> ${para}`);
  }
}
