export const company = {
  name: 'JDS Segurança Eletrônica',
  phone: '+55 81 99386-2672',
  phoneDisplay: '(81) 99386-2672',
  website: 'https://jdseguranca.online',
  instagram: 'https://www.instagram.com/jds.sistemas/',
  instagramHandle: '@jds.sistemas',
  areas: ['Recife', 'Ipojuca', 'Região Metropolitana'],
};

export function whatsappUrl(subject?: string) {
  const message = subject
    ? `Olá, JDS! Gostaria de solicitar um orçamento para ${subject}. Meu imóvel fica em: `
    : 'Olá, JDS! Vim pelo site e gostaria de solicitar um orçamento para segurança eletrônica. Meu imóvel fica em: ';
  return `https://wa.me/5581993862672?text=${encodeURIComponent(message)}`;
}

export const quoteUrl = whatsappUrl();
