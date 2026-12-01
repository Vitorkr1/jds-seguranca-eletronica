# JDS Segurança Eletrônica

Site institucional em React 18, TypeScript e Vite, com Tailwind CSS, Framer Motion, GSAP, Lenis, React Three Fiber e drei. Não há servidor de dados, contas, CRM nem geração automática de valores.

## Executar

Use Node.js 22.12 ou superior.

```bash
npm install
npm run dev
npm run build
npm run preview
```

O build gera `dist/` e pré-renderiza o conteúdo, inclusive as perguntas frequentes. O endereço de produção, canonical, sitemap e imagem de compartilhamento usam `https://jdseguranca.online/`. Se publicar definitivamente em outro endereço, revise esses arquivos.

## Editar informações

- `src/config.ts`: WhatsApp, Instagram, telefone, textos principais dos botões e flags para depoimentos e parceiros.
- `src/data/content.ts`: títulos, textos institucionais, etapas, perguntas e respostas e opções do configurador.
- `src/data/services.ts`: lista de soluções, descrições, imagens e temas das mensagens.
- `src/data/gallery.ts`: imagens reais, categorias e legendas. Ao fornecer um par real `before` e `after` no mesmo projeto, o comparador aparece automaticamente na ampliação.
- `src/data/testimonials.ts` e `src/data/partners.ts`: modelos com `[SUBSTITUIR]`. Preencha somente com dados autorizados e ative as flags correspondentes em `src/config.ts`.
- `src/sections/` e `src/components/`: organização visual e interações; `src/styles/main.css` contém o desenho visual.

Os botões abrem o WhatsApp com mensagem contextualizada terminando em “Meu imóvel fica em: ”. O configurador gera recomendações gerais e encaminha escolhas para o WhatsApp; o formulário final abre a conversa. Nenhum dos dois salva dados ou calcula orçamento.

## Vídeo principal

Os arquivos estão em `public/videos/`: `hero.webm`, `hero.mp4`, `hero-mobile.mp4` e `poster.webp`. Substitua os quatro arquivos mantendo os nomes ou atualize os caminhos em `src/components/Hero.tsx`. O vídeo toca uma vez, sem som e sem loop; o último quadro permanece na tela. O visitante pode pausar e usar **Rever vídeo** para assisti-lo novamente. Se o navegador bloquear a reprodução automática, o controle permite iniciar manualmente. A cena é identificada como ilustrativa, pois foi gerada por IA. O poster é exibido quando o vídeo falha, quando o movimento reduzido está ativo ou quando o JavaScript está desativado. A galeria usa imagens reais do projeto anterior.

Exemplo de otimização com ffmpeg instalado separadamente:

```bash
ffmpeg -i original.mp4 -an -vf 'scale=1280:-2' -c:v libx264 -crf 27 -preset slow -movflags +faststart hero.mp4
ffmpeg -i original.mp4 -an -vf 'scale=720:-2' -c:v libx264 -crf 30 -preset slow -movflags +faststart hero-mobile.mp4
ffmpeg -i original.mp4 -an -vf 'scale=1280:-2' -c:v libvpx-vp9 -crf 33 -b:v 0 hero.webm
ffmpeg -sseof -0.1 -i original.mp4 -frames:v 1 poster.webp
```

Confira duração, peso e enquadramento após exportar. O material original enviado tem 1,28 MB no MP4 de desktop, 0,79 MB no WebM e 0,12 MB no MP4 de celular. Os três arquivos inspecionados não contêm faixa de áudio e têm duração de 5,5 segundos.

## Totem

O modelo 3D é uma visualização procedural ilustrativa, construída no projeto em `src/components/Totem3D.tsx`. O módulo é carregado sob demanda em desktops compatíveis. Controles e pontos interativos mostram detalhes das câmeras, sinalização e estrutura. Em dispositivos móveis, com movimento reduzido ou sem WebGL, é usada a imagem estática ilustrativa. A instalação e a configuração são avaliadas pela JDS.

## Publicar

**Vercel ou Netlify:** conecte o repositório e configure o diretório raiz para a pasta do projeto, comando de build `npm run build` e diretório publicado `dist`. Defina Node.js 22. O `render.yaml` fornece configuração equivalente para o Render.

**GitHub Pages existente:** no repositório JDS, mantenha `CNAME` e a configuração atual. Coloque este projeto em `jds-react/`, compile com `npm ci --prefix jds-react && npm --prefix jds-react run build` e execute `node scripts/sync-pages.mjs` na raiz antes de publicar a branch configurada. O script copia o build para a raiz sem mudar o domínio.

## Acessibilidade e desempenho

O site oferece navegação por teclado, links externos identificados, movimento reduzido, conteúdo pré-renderizado e imagens com dimensões. Vídeo e galeria possuem descrições apropriadas. O módulo 3D e as bibliotecas de rolagem são separados do código principal; o 3D não é carregado no celular. A verificação automatizada não substitui avaliação com leitores de tela e aparelhos físicos.
