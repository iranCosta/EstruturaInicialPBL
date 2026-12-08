/** Regras de SLA: percentual decorrido e alerta preventivo a partir de 80% do prazo (RF08). */
export const LIMITE_ALERTA_SLA = 0.8;

export function percentualSla(dataAbertura: Date, dataLimiteSla: Date, agora: Date): number {
  const total = dataLimiteSla.getTime() - dataAbertura.getTime();
  if (total <= 0) throw new Error('O prazo de SLA deve ser posterior à abertura');
  const decorrido = agora.getTime() - dataAbertura.getTime();
  return Math.max(0, decorrido / total);
}

export function deveAlertarSla(dataAbertura: Date, dataLimiteSla: Date, agora: Date): boolean {
  return percentualSla(dataAbertura, dataLimiteSla, agora) >= LIMITE_ALERTA_SLA;
}

/** Calcula o prazo limite a partir do prazo (em horas) da categoria. */
export function calcularPrazoSla(dataAbertura: Date, prazoSlaHoras: number): Date {
  if (!(prazoSlaHoras > 0)) throw new Error('prazoSlaHoras deve ser positivo');
  return new Date(dataAbertura.getTime() + prazoSlaHoras * 3_600_000);
}

/** RN05: encerramento automático após 72 h em RESOLVIDO sem contestação. */
export const HORAS_ENCERRAMENTO_AUTOMATICO = 72;

export function podeEncerrarAutomaticamente(resolvidoEm: Date, agora: Date): boolean {
  return agora.getTime() - resolvidoEm.getTime() >= HORAS_ENCERRAMENTO_AUTOMATICO * 3_600_000;
}
