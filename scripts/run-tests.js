// Executa os testes compilados (dist/tests/**/*.test.js) com o test runner nativo do Node.
// Portátil: não depende de glob do shell nem da versão do Node (>= 20).
const { readdirSync, statSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');

function listar(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory() ? listar(caminho) : [caminho];
  });
}

const arquivos = listar('dist/tests').filter((f) => f.endsWith('.test.js'));
if (arquivos.length === 0) {
  console.error('Nenhum teste encontrado em dist/tests');
  process.exit(1);
}
const r = spawnSync(process.execPath, ['--test', ...arquivos], { stdio: 'inherit' });
process.exit(r.status ?? 1);
