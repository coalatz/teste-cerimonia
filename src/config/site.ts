export const site = {
  name: 'Aurora Cerimonial',
  tagline: 'Cerimonial e assessoria de eventos',
  description:
    'Aurora Cerimonial — site modelo para cerimonial e assessoria de eventos. Casamentos, festas de 15 anos e destination weddings planejados com cuidado em cada detalhe.',
  locale: 'pt_BR',
  whatsapp: '5588997090330',
  whatsappMessage: 'Olá! Vi o site modelo de cerimonial e quero um assim.',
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
  return {
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`,
    channel: 'WhatsApp',
  };
}
