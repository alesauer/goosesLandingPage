export type MascotVariant =
  | 'hero'
  | 'studying'
  | 'consulting'
  | 'products'
  | 'idea'
  | 'coding';

export interface MascotAsset {
  id: MascotVariant;
  src: string;
  alt: string;
  role: string;
}

export const MASCOT_ASSETS: Record<MascotVariant, MascotAsset> = {
  hero: {
    id: 'hero',
    src: '/assets/mascot/mascot-hero.png',
    alt: 'Mascote ganso tecnológico da GOOSES acenando com óculos verdes modernos',
    role: 'Apresentação principal e boas-vindas',
  },
  studying: {
    id: 'studying',
    src: '/assets/mascot/mascot-studying.png',
    alt: 'Mascote da GOOSES estudando com notebook e livros de tecnologia',
    role: 'Educação e trilhas de aprendizado',
  },
  consulting: {
    id: 'consulting',
    src: '/assets/mascot/mascot-consulting.png',
    alt: 'Mascote da GOOSES apresentando arquitetura e painel tecnológico azul',
    role: 'Consultoria especializada e transformação digital',
  },
  products: {
    id: 'products',
    src: '/assets/mascot/mascot-products.png',
    alt: 'Mascote da GOOSES exibindo aplicações e soluções digitais SaaS',
    role: 'Produtos SaaS e desenvolvimento de software',
  },
  idea: {
    id: 'idea',
    src: '/assets/mascot/mascot-idea.png',
    alt: 'Mascote da GOOSES segurando uma lâmpada amarela brilhante representando uma ideia',
    role: 'Inovação, chamada final e novos projetos',
  },
  coding: {
    id: 'coding',
    src: '/assets/mascot/mascot-coding.png',
    alt: 'Mascote da GOOSES programando com elementos de código e inteligência artificial',
    role: 'Engenharia, código e conteúdos técnicos',
  },
};
