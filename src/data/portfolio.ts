import type { ImageMetadata } from 'astro';

import saidaConfete from '../assets/photos/port-saida-confete.jpg';
import mesaLonga from '../assets/photos/port-mesa-longa.jpg';
import beijoPb from '../assets/photos/port-beijo-pb.jpg';
import cerimoniaOutono from '../assets/photos/port-cerimonia-outono.jpg';
import aliancasPeonias from '../assets/photos/port-aliancas-peonias.jpg';
import casalFloresta from '../assets/photos/port-casal-floresta.jpg';
import mesaFlores from '../assets/photos/port-mesa-flores.jpg';
import casalMontanhas from '../assets/photos/port-casal-montanhas.jpg';
import centroMesa from '../assets/photos/port-centro-mesa.jpg';
import casalPampas from '../assets/photos/port-casal-pampas.jpg';
import brinde from '../assets/photos/port-brinde.jpg';
import casalPalmeiras from '../assets/photos/port-casal-palmeiras.jpg';
import veuCampo from '../assets/photos/port-veu-campo.jpg';
import buqueCasal from '../assets/photos/port-buque-casal.jpg';
import noivaEstrada from '../assets/photos/port-noiva-estrada.jpg';
import salaoFesta from '../assets/photos/port-salao-festa.jpg';
import porDoSol from '../assets/photos/port-por-do-sol.jpg';
import casalLago from '../assets/photos/port-casal-lago.jpg';

export type Category = 'casamentos' | '15-anos' | 'destination' | 'detalhes';

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'casamentos', label: 'Casamentos' },
  { id: '15-anos', label: '15 anos' },
  { id: 'destination', label: 'Destination' },
  { id: 'detalhes', label: 'Detalhes' },
];

export interface PortfolioItem {
  src: ImageMetadata;
  alt: string;
  caption: string;
  categories: Category[];
  tone?: 'mono';
}

export const portfolio: PortfolioItem[] = [
  { src: saidaConfete, alt: 'Noivos saindo da cerimônia sob chuva de pétalas entre os convidados', caption: 'A saída da cerimônia', categories: ['casamentos'] },
  { src: mesaLonga, alt: 'Mesa longa decorada com flores do campo e guardanapos azuis', caption: 'Mesa de recepção', categories: ['casamentos', 'detalhes'] },
  { src: casalMontanhas, alt: 'Casal de noivos caminhando por um campo com montanhas ao fundo', caption: 'Celebração entre montanhas', categories: ['destination'] },
  { src: beijoPb, alt: 'Fotografia em preto e branco de noivos se beijando sob o véu ao vento', caption: 'Sob o véu', categories: ['casamentos'], tone: 'mono' },
  { src: cerimoniaOutono, alt: 'Cerimônia ao ar livre em bosque de outono com convidados dos dois lados', caption: 'Cerimônia no bosque', categories: ['casamentos', 'destination'] },
  { src: aliancasPeonias, alt: 'Alianças douradas apoiadas sobre peônias rosadas', caption: 'As alianças', categories: ['detalhes'] },
  { src: brinde, alt: 'Convidados brindando em festa com luzes penduradas', caption: 'O brinde', categories: ['15-anos'] },
  { src: casalFloresta, alt: 'Noivos abraçados entre rochas e vegetação de floresta', caption: 'Entre rochas e mata', categories: ['casamentos'] },
  { src: mesaFlores, alt: 'Mesa posta com flores coloridas, taças e luz quente', caption: 'Flores à mesa', categories: ['detalhes', '15-anos'] },
  { src: casalPalmeiras, alt: 'Noivos caminhando sob palmeiras ao entardecer', caption: 'Sob as palmeiras', categories: ['destination'] },
  { src: centroMesa, alt: 'Centro de mesa com rosas claras e velas altas', caption: 'Centro de mesa', categories: ['detalhes'] },
  { src: casalPampas, alt: 'Casal sorrindo de rosto colado, com buquê de capim-dos-pampas', caption: 'Um instante', categories: ['casamentos'] },
  { src: salaoFesta, alt: 'Salão de festas com mesas redondas, cadeiras douradas e lustres', caption: 'O salão', categories: ['15-anos'] },
  { src: veuCampo, alt: 'Noivos envoltos no véu em um campo de capim dourado', caption: 'No campo', categories: ['casamentos'] },
  { src: noivaEstrada, alt: 'Mulher de vestido florido em estrada cercada por montanhas', caption: 'Pela estrada', categories: ['destination'] },
  { src: buqueCasal, alt: 'Noiva segurando buquê de rosas e folhagens ao lado do noivo', caption: 'O buquê', categories: ['casamentos', 'detalhes'] },
  { src: porDoSol, alt: 'Noivos caminhando de mãos dadas em direção ao pôr do sol', caption: 'Ao pôr do sol', categories: ['destination'] },
  { src: casalLago, alt: 'Noivos sorrindo à beira de um lago cercado de árvores', caption: 'À beira do lago', categories: ['casamentos'] },
];
