import type { ImageMetadata } from 'astro';

import heroColinas from '../assets/photos/hero-colinas.jpg';
import apresentacaoVestido from '../assets/photos/apresentacao-vestido.jpg';
import apresentacaoMaos from '../assets/photos/apresentacao-maos-buque.jpg';
import casamentoArco from '../assets/photos/servico-casamento-arco.jpg';
import casamentoBuque from '../assets/photos/servico-casamento-buque.jpg';
import quinzeSalao from '../assets/photos/servico-15anos-salao.jpg';
import quinzeRetrato from '../assets/photos/servico-15anos-retrato.jpg';
import destinationPraia from '../assets/photos/servico-destination-praia.jpg';
import destinationVeu from '../assets/photos/servico-destination-veu.jpg';
import diferenciaisMesa from '../assets/photos/diferenciais-mesa-posta.jpg';
import depoimentosBuque from '../assets/photos/depoimentos-buque.jpg';
import chamadaCerimonia from '../assets/photos/chamada-final-cerimonia.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  position?: string;
}

export const photos = {
  hero: {
    src: heroColinas,
    alt: 'Casal de noivos abraçado no alto de colinas ao entardecer, sob um céu claro',
    position: '52% 22%',
  },
  aboutMain: {
    src: apresentacaoVestido,
    alt: 'Vestido de noiva pendurado diante de uma janela iluminada pela luz natural',
    position: '50% 45%',
  },
  aboutDetail: {
    src: apresentacaoMaos,
    alt: 'Mãos dos noivos com alianças sobre um buquê de rosas em tons de pêssego',
  },
  weddingMain: {
    src: casamentoArco,
    alt: 'Arco de cerimônia com tecido leve e arranjo floral em tons de rosa e verde',
    position: '40% 50%',
  },
  weddingDetail: {
    src: casamentoBuque,
    alt: 'Noiva segurando buquê de rosas claras e flores do campo',
  },
  quinzeMain: {
    src: quinzeSalao,
    alt: 'Salão de festa com tecidos suspensos, lustre e luzes quentes',
  },
  quinzeDetail: {
    src: quinzeRetrato,
    alt: 'Jovem de vestido branco posando em uma escadaria clara',
    position: '50% 30%',
  },
  destinationMain: {
    src: destinationPraia,
    alt: 'Casal de noivos em praia de areia escura diante de formações rochosas no mar',
  },
  destinationDetail: {
    src: destinationVeu,
    alt: 'Noiva com véu longo ao lado do noivo em praia de pedras',
    position: '50% 35%',
  },
  pillars: {
    src: diferenciaisMesa,
    alt: 'Mesa posta com taças, louças claras e arranjos florais delicados',
  },
  testimonials: {
    src: depoimentosBuque,
    alt: 'Noiva segurando buquê de flores sob luz dourada de fim de tarde',
  },
  finalCta: {
    src: chamadaCerimonia,
    alt: 'Corredor de cerimônia ao ar livre ladeado por arranjos de rosas e cadeiras douradas, com altar de tecido ao fundo',
    position: '60% 55%',
  },
} satisfies Record<string, Photo>;
