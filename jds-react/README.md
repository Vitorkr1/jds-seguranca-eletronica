# JDS Segurança Eletrônica

Site institucional em **React + TypeScript + Vite**, preparado para publicação como site estático no Render. Identidade azul-marinho, azul e vermelho, logo original, fotografias da equipe e mídias do projeto de origem.

## O que está incluído

- Apresentação principal, seis soluções, diferenciais, totem JDS, galeria, processo, empresa, região, FAQ e contato.
- Menu móvel, indicação da seção, serviços expansíveis, apresentação interativa do totem e galeria com navegação por teclado.
- Hero com câmera 3D real em Three.js + React Three Fiber: a geometria acompanha o mouse, com controles de direção por teclado. Não é apenas inclinação de uma foto.
- Catálogo em composição bento, destaque visual para CFTV e manutenção, navegação com logo mais legível e nova hierarquia tipográfica.
- Vídeo original carregado somente quando solicitado; não há reprodução automática.
- Animações de entrada, movimentos discretos e transparências com desfoque. A preferência do dispositivo por movimento reduzido é respeitada.
- HTML completo gerado na compilação, depois hidratado pelo React. O conteúdo e os links de contato ficam disponíveis mesmo sem JavaScript.
- Metadados, dados estruturados da organização, imagem de compartilhamento, sitemap e robots.txt.
- Fontes hospedadas no próprio projeto, imagens WebP, imagens secundárias com carregamento adiado e dimensões reservadas.

**Não há backend, banco de dados, painel, CRM, simulador, formulário de orçamento, PDFs, login ou gerenciamento de clientes.**

## Rodar no computador

Requisito: Node.js 22.12 ou superior. A versão usada na validação foi 22.23.4.

```sh
npm ci
npm run dev
```

Para verificar os tipos, compilar e visualizar o resultado de produção:

```sh
npm run typecheck
npm run build
npm run preview
```

O build gera `dist/` com HTML pré-renderizado, CSS, JavaScript e arquivos públicos. O servidor usado em `scripts/prerender.mjs` é uma ferramenta de compilação e não é publicado. O site hospedado não precisa de servidor Node nem de API.

## Publicar no Render

1. Extraia o ZIP e envie **o conteúdo da pasta `jds-react`** para um repositório GitHub. O arquivo `package.json` deve ficar na raiz desse repositório.
2. No Render, escolha **New → Static Site** e conecte o repositório.
3. Use estas configurações:

| Campo | Valor |
| --- | --- |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| NODE_VERSION | `22.23.4` |
| SKIP_INSTALL_DEPS | `true` |

4. Publique e confira o site no endereço `onrender.com` fornecido pelo Render.
5. Para usar `jdseguranca.online`, adicione o domínio em **Settings → Custom Domains** e siga os registros DNS indicados pelo Render. Só altere o DNS quando quiser substituir a hospedagem atual.

Se o repositório contiver a pasta `jds-react`, em vez de seu conteúdo na raiz, defina **Root Directory: `jds-react`**. Não use `npm run dev` como comando de produção.

### Publicação por Blueprint

O `render.yaml` configura um site estático, build, pasta pública, versão do Node, cabeçalhos de segurança e cache. Alternativamente, escolha **New → Blueprint** no Render e selecione o repositório que contém esse arquivo na raiz.

Este site usa uma única página com âncoras. Não precisa de reescrita de todas as URLs para `index.html`; evite fazê-la, para que arquivos inexistentes retornem 404 corretamente.

## Destino dos orçamentos

Os links do projeto original e do site oficial usam o WhatsApp **+55 81 99386-2672**. Não foi encontrado um endereço de orçamento separado. Por isso, os botões direcionam para:

`https://wa.me/5581993862672?text=...`

Cada link leva uma mensagem preenchida; os links dos serviços identificam a solução escolhida. Não há armazenamento de dados nem orçamento gerado neste site.

A configuração central fica em `src/config.ts`. Se futuramente houver uma página oficial específica para orçamentos, ajuste `quoteUrl` e, se necessário, os links específicos de serviço. Não aponte `quoteUrl` para a página inicial deste próprio site, pois isso criaria um retorno sem iniciar o atendimento.

## Editar conteúdo e marca

| Arquivo | Conteúdo |
| --- | --- |
| `src/config.ts` | Contatos, destino principal e áreas confirmadas |
| `src/App.tsx` | Seções, serviços, FAQ e interações |
| `src/styles.css` | Cores, tipografia, animações e responsividade |
| `index.html` | Título, descrição, canonical, Open Graph e dados estruturados |
| `public/images/` | Imagens otimizadas e logo original |
| `public/video/` | Vídeo de instalação original |
| `public/robots.txt` e `public/sitemap.xml` | Referências do domínio de produção |

O domínio canônico é `https://jdseguranca.online/`, preservando a identidade oficial. Antes de publicar definitivamente em outro domínio, atualize as referências absolutas em `index.html`, `src/config.ts`, `public/robots.txt` e `public/sitemap.xml`. A imagem de compartilhamento do novo layout só estará disponível no domínio oficial depois da publicação desta versão nele.

O conteúdo principal da página não depende de serviços de terceiros. Fontes, imagens e vídeo são locais. WhatsApp e Instagram só são acessados quando o visitante segue os respectivos links. Não foram adicionados analytics, cookies de rastreamento ou formulários que coletam informações.

## Origem e cuidados com as informações

O arquivo `/mnt/data/jds-seguranca-eletronica-main.zip` citado na conversa anterior **não estava disponível nesta sessão**. Para não inventar nem substituir a marca por imagens genéricas, foi recuperado o repositório público correspondente:

- Fonte: https://github.com/Vitorkr1/jds-seguranca-eletronica
- Revisão consultada: `22417a7fd3245eb152a1bc2a0cd0e925acffb411`
- Site consultado: https://jdseguranca.online/
- Data da consulta: 25/11/2026.

Não é possível afirmar que esse repositório seja byte a byte igual ao ZIP anteriormente enviado. Foram reaproveitados a logo, os contatos, as mídias e os serviços presentes na fonte pública.

O totem foi incluído porque há material específico no projeto de origem. Na revisão de 26/11/2026, a apresentação anterior foi substituída por uma visualização ilustrativa baseada nas duas novas referências enviadas pelo responsável: corpo cilíndrico vermelho, branco e azul, quatro câmeras laterais e sinalizador azul no topo. A imagem gerada é identificada como ilustração na seção e na ampliação, nunca como fotografia de instalação. Pontos interativos e seletores compartilham a mesma seleção; a imagem pode ser ampliada sem se misturar à galeria de projetos reais.

As fotos da galeria continuam sendo as dos profissionais presentes no repositório original. Na revisão seguinte, a pedido do responsável, o hero ganhou um modelo 3D ilustrativo criado em código e a foto de câmera original passou para o destaque de CFTV no catálogo. O modelo não representa uma especificação ou modelo de equipamento confirmado. O totem de referência foi preservado sem alteração de componentes. Não foram incluídos assistente interno de recomendações, simulação de monitoramento, cadastro ou outras funções de sistema.

A nova arte promocional contém um telefone diferente, `(81) 97913-6654`, além de mensagens de monitoramento 24 horas. Esses textos não foram incorporados ao site: foi preservado o WhatsApp confirmado `(81) 99386-2672`, sem acrescentar alegações de monitoramento, emergência ou atendimento 24 horas. Veja a origem e o prompt em `design/TOTEM-REFERENCIA.md`.

Estão confirmados na fonte o telefone, Instagram, domínio e atendimento em Recife, Ipojuca e Região Metropolitana. Não foram acrescentados “mais de 12 anos” nem áreas específicas adicionais — Nossa Senhora do Ó, Porto de Galinhas, Suape e Camaragibe — porque não havia confirmação explícita desses dados no material recuperado. Eles podem ser incluídos após validação do responsável pela empresa.

Também não foram reutilizadas as alegações de monitoramento/emergência 24 horas, contadores, simulações de câmeras ao vivo ou garantias presentes no layout anterior. Não há preços, depoimentos, avaliações, certificações ou estatísticas inventadas.

## Fontes de publicação

### Câmera 3D e desempenho

A câmera acompanha o movimento do mouse no desktop e também pode ser girada pelos botões Esquerda, Frente e Direita. O módulo 3D é separado do JavaScript principal e só é carregado em telas a partir de 900 pixels, com ponteiro preciso, movimento permitido e WebGL 2 disponível. No celular, com movimento reduzido, economia de dados ou sem WebGL, fica visível uma imagem WebP de aproximadamente 19 KB, renderizada a partir do mesmo modelo.

A renderização usa `frameloop="demand"`: para quando o modelo chega à posição desejada. Ao sair da área visível, a cena é desmontada. Perda do contexto WebGL retorna à imagem estática. Não há rotação automática contínua nem recursos 3D baixados no fluxo mobile testado.

O build informa um aviso de tamanho para o módulo 3D separado, de aproximadamente 927 KB sem compressão / 246 KB gzip. Ele não faz parte do carregamento mobile e não bloqueia o HTML pré-renderizado. A dependência atual do renderizador também pode emitir um aviso de depreciação de `THREE.Clock`; isso não impede o funcionamento. Veja `design/CAMERA-3D.md`.

No repositório GitHub da JDS, o código React fica em `jds-react/`. A raiz mantém uma cópia do build de produção para continuar compatível com o GitHub Pages já configurado em `main` e `/`, preservando `CNAME`. O README da raiz explica como recompilar e sincronizar futuras alterações. Para o Render usando esse repositório, use **Root Directory: `jds-react`**; no ZIP independente, pode usar o conteúdo da pasta como raiz de um novo repositório.

- Render Static Sites: https://render.com/docs/static-sites
- Render Blueprint: https://render.com/docs/blueprint-spec
- Vite: https://vite.dev/guide/
- React: https://react.dev/learn

A publicação no Render não foi realizada: esta entrega é o projeto local, com build de produção e instruções de implantação.
