import { photos, type Photo } from './photos';
import type { Category } from './portfolio';

export interface Service {
  id: string;
  index: string;
  label: string;
  title: string;
  accent: string;
  text: string;
  cta: string;
  filter: Category;
  main: Photo;
  detail: Photo;
}

export const services: Service[] = [
  {
    id: 'casamentos',
    index: '01',
    label: 'Cerimônia & recepção',
    title: 'Casamentos',
    accent: 'o dia que vocês sonharam',
    text: 'Da escolha dos fornecedores ao último detalhe do roteiro, conduzimos cada etapa do planejamento para que vocês vivam o próprio casamento com leveza, presença e tranquilidade.',
    cta: 'Ver casamentos',
    filter: 'casamentos',
    main: photos.weddingMain,
    detail: photos.weddingDetail,
  },
  {
    id: 'quinze-anos',
    index: '02',
    label: 'Celebração',
    title: 'Festas de 15 anos',
    accent: 'uma noite para lembrar',
    text: 'Uma festa que traduz a personalidade de quem celebra. Organizamos a experiência com sensibilidade e precisão, para que a família aproveite cada momento ao lado de quem ama.',
    cta: 'Ver festas de 15 anos',
    filter: '15-anos',
    main: photos.quinzeMain,
    detail: photos.quinzeDetail,
  },
  {
    id: 'destination',
    index: '03',
    label: 'Destination & elopement',
    title: 'Destination Weddings',
    accent: 'celebrar em outro lugar',
    text: 'Casar longe de casa pede planejamento cuidadoso. Acompanhamos logística, roteiro e convidados para que a celebração aconteça com a mesma atenção em qualquer destino.',
    cta: 'Ver destination weddings',
    filter: 'destination',
    main: photos.destinationMain,
    detail: photos.destinationDetail,
  },
];

export const pillars = [
  {
    title: 'Planejamento cuidadoso',
    text: 'Cronogramas, orçamentos e decisões organizados com antecedência, para que nada fique para a última hora.',
  },
  {
    title: 'Organização de cada etapa',
    text: 'Do primeiro encontro ao encerramento da festa, cada fase do evento acompanhada de perto.',
  },
  {
    title: 'Atenção aos detalhes',
    text: 'Os pequenos gestos fazem a grande experiência — e são eles que os convidados levam na memória.',
  },
  {
    title: 'Acompanhamento personalizado',
    text: 'Cada celebração é única. Ouvimos a sua história para construir um evento com a sua identidade.',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  event: string;
}

// Inserir apenas depoimentos reais, autorizados pelos clientes.
export const testimonials: Testimonial[] = [];
