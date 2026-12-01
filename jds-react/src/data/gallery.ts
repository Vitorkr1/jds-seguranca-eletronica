export type GalleryItem = { image: string; category: string; alt: string; caption: string; before?: string; after?: string };
export const gallery: GalleryItem[] = [
  { image: '/images/equipe-instalacao.webp', category: 'INSTALAÇÃO', alt: 'Profissional da JDS trabalhando em uma instalação', caption: 'Atenção em cada etapa da instalação.' },
  { image: '/images/instalacao-cftv.webp', category: 'CÂMERAS E CFTV', alt: 'Profissional durante instalação de câmera', caption: 'Instalação de câmeras pela equipe JDS.' },
  { image: '/images/equipe-manutencao.webp', category: 'MANUTENÇÃO', alt: 'Profissional trabalhando em cabeamento', caption: 'Cuidado técnico com a infraestrutura.' },
];
