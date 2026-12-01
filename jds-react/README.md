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

Os arquivos estão em `public/videos/`: `hero-jds.mp4`, `hero-jds-mobile.mp4` e `poster-jds.webp`. Substitua os três arquivos mantendo os nomes ou atualize os caminhos em `src/components/Hero.tsx`. O vídeo toca continuamente em loop, sem som. O visitante pode pausar e retomar pelo controle visível. Se o navegador bloquear a reprodução automática, o controle permite iniciar manualmente. A cena de abertura foi gerada por IA e a logo é aplicada separadamente no site. O poster é exibido quando o vídeo falha, quando o movimento reduzido está ativo ou quando o JavaScript está desativado. A galeria usa imagens reais do projeto anterior.

Exemplo de otimização com ffmpeg instalado separadamente:

```bash
ffmpeg -i original.mp4 -an -vf 'scale=1280:-2' -c:v libx264 -crf 27 -preset slow -movflags +faststart hero-jds.mp4
ffmpeg -i original.mp4 -an -vf 'scale=720:-2' -c:v libx264 -crf 30 -preset slow -movflags +faststart hero-jds-mobile.mp4
ffmpeg -sseof -0.1 -i original.mp4 -frames:v 1 poster-jds.webp
```

Confira duração, peso e enquadramento após exportar. O material original enviado tem 1,28 MB no MP4 de desktop, 0,79 MB no WebM e 0,12 MB no MP4 de celular. Os três arquivos inspecionados não contêm faixa de áudio e têm duração de 5,5 segundos.

## Câmera interativa e galeria

A seção de câmera usa a fotografia real `public/images/camera.webp`, recortada por CSS e movimentada com o ponteiro em `src/components/CameraSpotlight.tsx`. Para trocar a câmera, substitua a fotografia e ajuste as proporções e o recorte em `src/styles/main.css`. A animação é reduzida quando o visitante prefere menos movimento.

Os filtros da galeria são gerados a partir do campo `category` em `src/data/gallery.ts`. Adicione somente fotos reais autorizadas; categorias iguais aparecem juntas. A visualização ampliada acompanha o filtro escolhido.

## Totem

O modelo anterior do totem foi restaurado em `src/components/Totem.tsx`: imagem ilustrativa baseada nas referências da JDS, com pontos interativos, seleção por teclado e visualização ampliada. A instalação e a configuração são avaliadas pela JDS.

## Fontes das imagens de serviços

As imagens de câmeras e manutenção já estavam no projeto da JDS. A foto de manutenção é do acervo da empresa; as demais fotos de serviços são ilustrativas e não representam instalações da JDS. As novas fotos são arquivos locais otimizados, disponíveis sob a [licença Pexels](https://www.pexels.com/license/):

- Alarmes: [Brett Sayles / Pexels](https://www.pexels.com/photo/black-combination-alarm-system-1990764/).
- Concertina: [David Levinson / Pexels](https://www.pexels.com/photo/close-up-shot-of-barbed-wires-14439232/).
- Controle de acesso: [Kampus Production / Pexels](https://www.pexels.com/photo/a-person-using-a-gate-keypad-6682880/).
- Portões e interfones: [Bingqian Li / Pexels](https://www.pexels.com/photo/security-gate-with-no-pedestrian-sign-and-intercom-32574417/).

## Publicar

**Vercel ou Netlify:** conecte o repositório e configure o diretório raiz para a pasta do projeto, comando de build `npm run build` e diretório publicado `dist`. Defina Node.js 22. O `render.yaml` fornece configuração equivalente para o Render.

**GitHub Pages existente:** no repositório JDS, mantenha `CNAME` e a configuração atual. Coloque este projeto em `jds-react/`, compile com `npm ci --prefix jds-react && npm --prefix jds-react run build` e execute `node scripts/sync-pages.mjs` na raiz antes de publicar a branch configurada. O script copia o build para a raiz sem mudar o domínio.

## Acessibilidade e desempenho

O site oferece navegação por teclado, links externos identificados, movimento reduzido, conteúdo pré-renderizado e imagens com dimensões. Vídeo e galeria possuem descrições apropriadas. As bibliotecas de rolagem são separadas do código principal. A verificação automatizada não substitui avaliação com leitores de tela e aparelhos físicos.
