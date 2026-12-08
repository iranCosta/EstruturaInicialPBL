/** Protocolo único no formato AAAA-NNNNNN (RN01). O número sequencial vem da sequence do PostgreSQL. */
const FORMATO = /^\d{4}-\d{6}$/;

export function formatarProtocolo(ano: number, sequencial: number): string {
  if (!Number.isInteger(ano) || ano < 1000 || ano > 9999) throw new Error('Ano inválido');
  if (!Number.isInteger(sequencial) || sequencial < 1 || sequencial > 999999) {
    throw new Error('Sequencial inválido');
  }
  return `${ano}-${String(sequencial).padStart(6, '0')}`;
}

export function protocoloValido(protocolo: string): boolean {
  return FORMATO.test(protocolo);
}
