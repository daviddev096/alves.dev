// Confere a regra de dependência entre as camadas (veja ARQUITETURA.md).
// Uso: npm run check:camadas
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve('src');

// Quem cada camada pode importar (de dentro do projeto) e se pode usar pacotes externos.
const REGRAS = {
  domain: { pode: ['domain'], externos: false },
  application: { pode: ['application', 'domain'], externos: false },
  infrastructure: { pode: ['infrastructure', 'application', 'domain', 'config'], externos: true },
  presentation: { pode: ['presentation', 'domain', 'config'], externos: true },
  config: { pode: ['config'], externos: false },
  app: { pode: ['app', 'presentation', 'application', 'domain', 'infrastructure', 'config'], externos: true },
};

function arquivos(pasta) {
  return fs.readdirSync(pasta, { withFileTypes: true }).flatMap((e) => {
    const caminho = path.join(pasta, e.name);
    if (e.isDirectory()) return arquivos(caminho);
    return /\.(ts|tsx)$/.test(e.name) ? [caminho] : [];
  });
}

function camadaDe(caminhoAbsoluto) {
  const rel = path.relative(RAIZ, caminhoAbsoluto);
  if (rel.startsWith('..')) return null;
  return rel.split(path.sep)[0];
}

function importsDe(texto) {
  const achados = [];
  const re = /(?:^|\n)\s*(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|(?:^|\n)\s*import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const m of texto.matchAll(re)) achados.push(m[1] ?? m[2] ?? m[3]);
  return achados;
}

const erros = [];
let total = 0;

for (const arquivo of arquivos(RAIZ)) {
  const camada = camadaDe(arquivo);
  const regra = REGRAS[camada];
  const nome = path.relative(process.cwd(), arquivo);

  if (!regra) {
    erros.push(`${nome}: pasta "${camada}" não é uma camada conhecida`);
    continue;
  }

  for (const alvo of importsDe(fs.readFileSync(arquivo, 'utf8'))) {
    total += 1;
    let destino = null; // caminho dentro de src, se for import interno

    if (alvo.startsWith('@/')) destino = path.join(RAIZ, alvo.slice(2));
    else if (alvo.startsWith('.')) destino = path.resolve(path.dirname(arquivo), alvo);

    if (destino === null) {
      if (!regra.externos) {
        erros.push(`${nome}: a camada "${camada}" não pode usar o pacote externo "${alvo}"`);
      }
      continue;
    }

    const camadaAlvo = camadaDe(destino);
    if (!regra.pode.includes(camadaAlvo)) {
      erros.push(`${nome}: "${camada}" não pode importar "${camadaAlvo}" (${alvo})`);
    }
    if (path.relative(RAIZ, destino).startsWith(path.join('infrastructure', 'container')) && camada !== 'app') {
      erros.push(`${nome}: só a camada "app" pode importar o container (${alvo})`);
    }
  }
}

if (erros.length > 0) {
  console.error(`✗ ${erros.length} violação(ões) de camada:\n`);
  for (const e of erros) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ Camadas respeitadas (${total} imports conferidos).`);
