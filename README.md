# JDS Segurança Eletrônica — Site editorial

Site institucional da JDS em React 18 + TypeScript + Vite. A raiz contém o build estático compatível com o GitHub Pages existente; o projeto completo e suas instruções ficam em `jds-react/`.

## Organização

- **`jds-react/`**: projeto React completo, imagens, vídeo, fontes, configuração Render e documentação de validação.
- **Raiz do repositório**: versão compilada, pronta para o GitHub Pages que já publica a branch `main` a partir de `/`.
- **`CNAME`**: mantém `jdseguranca.online`; não é preciso mudar o DNS para atualizar esta hospedagem.
- **`scripts/sync-pages.mjs`**: copia o build React para a raiz sem apagar materiais originais nem alterar o domínio.

O site não contém backend, login, CRM ou orçamento financeiro interno. Os CTAs abrem o WhatsApp confirmado `(81) 99386-2672`.

## Abertura e produto

A abertura usa o vídeo ilustrativo enviado, em reprodução única, com controles de pausa e replay. A logo é um elemento separado. A galeria apresenta apenas fotos reais. O Totem JDS tem uma representação 3D ilustrativa carregada sob demanda e alternativa estática para celular e movimento reduzido.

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
