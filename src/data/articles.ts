export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  topic: ContentTopic;
  type: 'Artigo' | 'Tutorial' | 'Material Educativo';
  publishedAt: string;
  readingTime: string;
  url: string;
}

export const CONTENT_TOPICS = [
  'Programação',
  'Inteligência Artificial',
  'DevOps',
  'Cloud',
  'Engenharia de Software',
  'Automação',
  'Carreira em tecnologia',
] as const;

export type ContentTopic = (typeof CONTENT_TOPICS)[number];

/**
 * Estrutura preparada para artigos, tutoriais e materiais educativos reais (CMS/API).
 * Regra editorial GOOSES: nunca exibir artigos fictícios como conteúdo publicado.
 */
export const PUBLISHED_ARTICLES: ArticleItem[] = [];
