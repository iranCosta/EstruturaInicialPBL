import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularPrazoSla, deveAlertarSla, percentualSla, podeEncerrarAutomaticamente,
} from '../../src/dominio/sla/regras-sla';

const abertura = new Date('2026-12-01T08:00:00Z');
const limite = calcularPrazoSla(abertura, 10); // 10 h

test('RF05: prazo limite calculado pela categoria', () => {
  assert.equal(limite.toISOString(), '2026-12-01T18:00:00.000Z');
});

test('RF08: alerta preventivo a partir de 80% do prazo', () => {
  assert.equal(deveAlertarSla(abertura, limite, new Date('2026-12-01T15:59:00Z')), false); // 79,8%
  assert.equal(deveAlertarSla(abertura, limite, new Date('2026-12-01T16:00:00Z')), true);  // 80%
  assert.equal(percentualSla(abertura, limite, new Date('2026-12-01T13:00:00Z')), 0.5);
});

test('RN05: encerramento automático após 72 h', () => {
  const resolvido = new Date('2026-12-01T10:00:00Z');
  assert.equal(podeEncerrarAutomaticamente(resolvido, new Date('2026-12-04T09:59:00Z')), false);
  assert.equal(podeEncerrarAutomaticamente(resolvido, new Date('2026-12-04T10:00:00Z')), true);
});
