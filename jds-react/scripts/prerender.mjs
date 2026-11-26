import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  const markup = renderToString(createElement(App));
  if (!template.includes('<!--app-html-->')) throw new Error('Marcador de pré-renderização ausente.');
  await writeFile('dist/index.html', template.replace('<!--app-html-->', markup));
  console.log('HTML completo pré-renderizado: conteúdo e links disponíveis antes do JavaScript.');
} finally {
  await server.close();
}
