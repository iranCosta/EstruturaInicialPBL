import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatarProtocolo, protocoloValido } from '../../src/dominio/entidades/protocolo';

test('RN01: protocolo no formato AAAA-NNNNNN', () => {
  assert.equal(formatarProtocolo(2026, 123), '2026-000123');
  assert.ok(protocoloValido('2026-000123'));
});

test('RN01: rejeita formato e valores inválidos', () => {
  assert.equal(protocoloValido('2026-123'), false);
  assert.throws(() => formatarProtocolo(2026, 0));
  assert.throws(() => formatarProtocolo(2026, 1_000_000));
});
