/** Isolamento de propriedade (RN02): o cliente só acessa os chamados vinculados ao seu identificador. */
export interface ChamadoRef {
  clienteId: string;
}

export function clientePodeAcessar(chamado: ChamadoRef, subDoToken: string): boolean {
  return subDoToken.length > 0 && chamado.clienteId === subDoToken;
}
