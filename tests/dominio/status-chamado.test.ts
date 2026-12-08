import { test } from 'node:test';
import assert from 'node:assert/strict';
import { StatusChamado as S, transicaoValida, validarTransicao } from '../../src/dominio/entidades/status-chamado';

test('RN03: fluxo normal ABERTO -> EM_ATENDIMENTO -> RESOLVIDO -> ENCERRADO', () => {
  assert.ok(transicaoValida(S.ABERTO, S.EM_ATENDIMENTO));
  assert.ok(transicaoValida(S.EM_ATENDIMENTO, S.RESOLVIDO));
  assert.ok(transicaoValida(S.RESOLVIDO, S.ENCERRADO));
});

test('RN03: reabertura RESOLVIDO -> EM_ATENDIMENTO', () => {
  assert.ok(transicaoValida(S.RESOLVIDO, S.EM_ATENDIMENTO));
});

test('RN03: transições inválidas são bloqueadas', () => {
  assert.equal(transicaoValida(S.ABERTO, S.RESOLVIDO), false);
  assert.equal(transicaoValida(S.ABERTO, S.ENCERRADO), false);
  assert.throws(() => validarTransicao(S.ABERTO, S.ENCERRADO), /inválida/);
});

test('RN03: ENCERRADO é imutável', () => {
  for (const destino of Object.values(S)) {
    assert.equal(transicaoValida(S.ENCERRADO, destino), false);
  }
});
