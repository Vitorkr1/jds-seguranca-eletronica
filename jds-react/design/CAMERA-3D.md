# Câmera 3D interativa

Revisão: 26/11/2026.

## O que foi criado

A câmera do hero é um modelo geométrico real em Three.js, renderizado pelo React Three Fiber. Corpo, cobertura, suporte, face frontal, anéis e lente são malhas tridimensionais, com materiais e iluminação de cena. O movimento muda a rotação dessas malhas; não aplica uma transformação CSS a uma imagem.

É uma representação ilustrativa para apresentação da JDS, não uma fotografia de instalação, certificação, especificação de produto ou promessa de fornecimento de um modelo exato. A marca usada como textura vem da logo já existente no projeto.

## Arquivos

- `src/components/CameraScene.tsx`: geometria, materiais, luzes, suavização da rotação e controle de renderização.
- `src/components/HeroCamera.tsx`: carregamento adiado, rastreamento do ponteiro, teclado, estados e alternativas de compatibilidade.
- `src/components/camera-types.ts`: estado compartilhado da orientação.
- `src/components/hero-camera.css`: apresentação do visor e controles.
- `public/images/camera-3d-poster.webp`: imagem estática capturada da própria cena, 1160 × 850, usada no celular e nos demais modos sem 3D.

Não depende de GLB, modelos externos, HDRI remoto ou API. Os recursos tridimensionais estão no código-fonte e no módulo compilado.

## Comportamento

- Mouse: segue a posição horizontal e vertical do ponteiro quando a cena está visível.
- Teclado: botões Esquerda, Frente e Direita funcionam com Tab e Enter/Espaço.
- Renderização sob demanda: atualiza durante a mudança de posição e para em repouso.
- Fora da tela: desmonta a cena; o módulo já baixado permanece em cache.
- Celular ou ponteiro sem precisão: não baixa a cena 3D.
- Movimento reduzido, economia de dados ou ausência de WebGL 2: usa a imagem estática.
- Perda de contexto WebGL: retorna à imagem sem bloquear os CTAs ou o restante do site.

## Validação

Testes em Chromium confirmam que o conteúdo do canvas muda entre duas posições do mouse, sem transformação CSS no canvas. Também são verificados controles de teclado, pausa em repouso, desmontagem fora da tela e modos sem 3D. A representação estática mantém conteúdo visível mesmo com JavaScript desativado.

As imagens da câmera foram produzidas a partir do próprio renderizador, não por geração de imagem com IA. A ilustração do totem continua sendo a referência separada documentada em `TOTEM-REFERENCIA.md`.

## Referências técnicas

- https://r3f.docs.pmnd.rs/getting-started/introduction
- https://r3f.docs.pmnd.rs/advanced/scaling-performance
- https://threejs.org/docs/
