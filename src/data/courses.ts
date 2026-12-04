export interface CourseItem {
  id: string;
  name: string;
  description: string;
  category: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  workload: string;
  modality: 'Online' | 'Ao vivo' | 'Híbrido';
  imageUrl?: string;
  enrollUrl: string;
  provider?: 'DuoGooses' | 'Kiwify' | 'GOOSES';
}

/**
 * Catálogo de cursos preparados para integração futura com DuoGooses e Kiwify.
 * Regra editorial GOOSES: exibir cursos somente quando existirem dados reais publicados.
 */
export const PUBLISHED_COURSES: CourseItem[] = [];

export const EDUCATION_CATEGORIES = [
  {
    id: 'programacao',
    title: 'Programação',
    description: 'Lógica, fundamentos sólidos e linguagens modernas com foco em prática real.',
    accent: 'green',
  },
  {
    id: 'ia',
    title: 'Inteligência Artificial',
    description: 'IA aplicada, automação inteligente e ferramentas generativas no dia a dia.',
    accent: 'purple',
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'Automação de entregas, pipelines CI/CD, observabilidade e cultura de confiabilidade.',
    accent: 'blue',
  },
  {
    id: 'cloud',
    title: 'Cloud',
    description: 'Arquiteturas escaláveis em nuvem, infraestrutura moderna e segurança.',
    accent: 'blue',
  },
  {
    id: 'sistemas',
    title: 'Desenvolvimento de Sistemas',
    description: 'Construção ponta a ponta de aplicações web, APIs e integrações robustas.',
    accent: 'green',
  },
  {
    id: 'engenharia',
    title: 'Engenharia de Software',
    description: 'Boas práticas, arquitetura limpa, testes, qualidade e evolução de código.',
    accent: 'yellow',
  },
] as const;

export const EDUCATION_ALL_AREAS = [
  'Programação',
  'Desenvolvimento de Sistemas',
  'Inteligência Artificial',
  'Engenharia de Software',
  'DevOps',
  'Cloud Computing',
  'Automação',
  'Banco de Dados',
  'Qualidade de Software',
] as const;

export const EDUCATION_METHODOLOGY = [
  {
    step: 1,
    title: 'Aprenda conceitos',
    description: 'Explicações claras, objetivas e sem jargões desnecessários para construir base sólida.',
  },
  {
    step: 2,
    title: 'Pratique',
    description: 'Exercícios guiados e desafios progressivos para transformar teoria em domínio.',
  },
  {
    step: 3,
    title: 'Desenvolva projetos',
    description: 'Construção de soluções concretas próximas aos cenários reais do mercado.',
  },
  {
    step: 4,
    title: 'Evolua suas habilidades',
    description: 'Trilhas contínuas para avançar de nível com autonomia e visão tecnológica.',
  },
] as const;
