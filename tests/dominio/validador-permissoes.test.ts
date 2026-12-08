import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clientePodeAcessar } from '../../src/dominio/permissoes/validador-permissoes';

test('RN02: cliente acessa apenas o próprio chamado', () => {
  assert.ok(clientePodeAcessar({ clienteId: 'cli-1' }, 'cli-1'));
  assert.equal(clientePodeAcessar({ clienteId: 'cli-1' }, 'cli-2'), false);
  assert.equal(clientePodeAcessar({ clienteId: 'cli-1' }, ''), false);
});
