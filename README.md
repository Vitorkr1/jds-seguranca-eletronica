# JDS Segurança Eletrônica — React

Site institucional da JDS, com código-fonte React + TypeScript + Vite e build estático compatível com a configuração existente do GitHub Pages.

## Organização

- **`jds-react/`**: projeto React completo, imagens, vídeo, fontes, configuração Render e documentação de validação.
- **Raiz do repositório**: versão compilada, pronta para o GitHub Pages que já publica a branch `main` a partir de `/`.
- **`CNAME`**: mantém `jdseguranca.online`; não é preciso mudar o DNS para atualizar esta hospedagem.
- **`scripts/sync-pages.mjs`**: copia o build React para a raiz sem apagar materiais originais nem alterar o domínio.

O site não contém backend, login, CRM ou orçamento financeiro interno. Os CTAs abrem o WhatsApp confirmado `(81) 99386-2672`.

## Hero com câmera 3D

A abertura tem uma câmera tridimensional real, renderizada com Three.js e React Three Fiber. No computador, a geometria acompanha o mouse e também responde aos controles Esquerda, Frente e Direita. O modelo é identificado como ilustrativo, sem representar especificações de um equipamento exato.

No celular, em modo de movimento reduzido ou sem WebGL 2, uma imagem leve do próprio modelo substitui a cena. O módulo 3D só é baixado nos dispositivos compatíveis; a renderização para em repouso e a cena é desmontada fora da tela. O catálogo usa uma nova composição bento, com destaque visual para CFTV e manutenção. Documentação em `jds-react/design/CAMERA-3D.md`.

## Desenvolvimento

Com Node.js 22.12 ou superior:

```sh
cd jds-react
npm ci
npm run dev
```

## Atualizar o site no GitHub Pages

Na raiz do repositório:

```sh
npm ci --prefix jds-react
npm --prefix jds-react run build
node scripts/sync-pages.mjs
```

Depois de revisar, envie as alterações do código-fonte **e** do build estático para `main`. O GitHub Pages existente publica a raiz. Não edite diretamente o `index.html` compilado ou os arquivos com nomes hash em `assets/`.

## Publicar no Render

Use o `render.yaml` da raiz como Blueprint, ou crie um **Static Site** com:

- **Root Directory:** `jds-react`
- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`
- **NODE_VERSION:** `22.23.4`
- **SKIP_INSTALL_DEPS:** `true`

Isso não altera automaticamente o domínio existente. Somente associe `jdseguranca.online` ao Render e altere DNS se desejar migrar a hospedagem.

## Revisão do totem

A apresentação foi corrigida com base nas referências fornecidas em 26/11/2026: corpo cilíndrico vermelho, branco e azul, quatro câmeras laterais e sinalizador azul. A seção tem pontos acessíveis por teclado e ampliação. A nova imagem é uma **visualização ilustrativa**, não uma fotografia de instalação.

A arte de referência exibe outro telefone e mensagens de monitoramento 24 horas. Esses textos não foram incorporados: contatos confirmados e limites comerciais anteriores foram mantidos.

Detalhes em `jds-react/README.md`, `jds-react/VALIDACAO.txt` e `jds-react/design/TOTEM-REFERENCIA.md`.
