export const site = {
  name: 'SG Eventos',
  tagline: 'Cerimonial e assessoria de eventos',
  description:
    'SG Eventos — cerimonial e assessoria de eventos. Casamentos, festas de 15 anos e destination weddings planejados com cuidado em cada detalhe.',
  locale: 'pt_BR',
  instagram: {
    handle: 'sandragomeseventos',
    url: 'https://www.instagram.com/sandragomeseventos/',
    direct: 'https://ig.me/m/sandragomeseventos',
  },
  // Preencher com o número oficial confirmado pela empresa, apenas dígitos com DDI e DDD (ex.: 5582900000000).
  whatsapp: '',
  whatsappMessage: 'Olá! Vim pelo site da SG Eventos e gostaria de conversar sobre o meu evento.',
  // Preencher somente quando a cidade/endereço for confirmado.
  location: '',
  // Enquanto true, exibe avisos de conteúdo demonstrativo (fotos e depoimentos).
  previewMode: true,
};

export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiências', href: '#experiencias' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
];

export function contactLink() {
  if (site.whatsapp) {
    return {
      href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`,
      channel: 'WhatsApp',
    };
  }
  return { href: site.instagram.direct, channel: 'Instagram' };
}
