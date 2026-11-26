import { cp, readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const build = path.join(root, 'jds-react', 'dist');
const markup = await readFile(path.join(build, 'index.html'), 'utf8');

if (!markup.includes('id="root"') || markup.includes('/src/main.tsx')) {
  throw new Error('Execute o build de produção do projeto React antes de sincronizar.');
}

for (const entry of await readdir(build, { withFileTypes: true })) {
  await cp(path.join(build, entry.name), path.join(root, entry.name), { recursive: true });
}

console.log('Build sincronizado na raiz. CNAME e materiais originais preservados.');
