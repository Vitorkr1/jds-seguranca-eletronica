export const config = {
  name: 'JDS Segurança Eletrônica',
  whatsapp: '5581993862672',
  phone: '(81) 99386-2672',
  instagram: 'https://www.instagram.com/jds.sistemas/',
  instagramHandle: '@jds.sistemas',
  website: 'https://jdseguranca.online',
  cta: { quote: 'Solicitar orçamento', solutions: 'Explorar soluções', contact: 'Contato direto com a JDS.' },
  showTestimonials: false,
  showPartners: false,
};

export function whatsappMessageUrl(message: string) {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrl(subject = 'segurança eletrônica') {
  return whatsappMessageUrl(`Olá, JDS! Gostaria de conversar sobre ${subject}. Meu imóvel fica em: `);
}
