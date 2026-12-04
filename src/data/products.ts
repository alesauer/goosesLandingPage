export type ProductStatus = 'Disponível' | 'Em desenvolvimento' | 'Em breve';

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  featured?: boolean;
  targetAudience: string;
  description: string;
  benefits: string[];
  imageSrc: string;
  imageAlt: string;
  accent: 'green' | 'blue' | 'purple' | 'yellow' | 'teal';
  learnMoreUrl: string;
  actionLabel?: string;
}

/**
 * Catálogo de produtos do ecossistema GOOSES.
 * As URLs de "Saiba mais" podem ser sobrescritas via variáveis VITE_PRODUCT_* no .env.
 */
export const ECOSYSTEM_PRODUCTS: ProductItem[] = [
  {
    id: 'barbeiros-app',
    name: 'Barbeiros.app',
    tagline: 'Agenda cheia, zero furo no WhatsApp.',
    category: 'Gestão para Barbearias',
    status: 'Disponível',
    featured: true,
    targetAudience: 'Para barbeiros e barbearias',
    description:
      'Resolve agendamento, CRM de clientes e notificações automáticas no WhatsApp em um só lugar — aproximando a barbearia do cliente com praticidade.',
    benefits: [
      'Agendamento online simples direto para o cliente',
      'Lembretes e confirmações automáticas via WhatsApp',
      'CRM com histórico de atendimentos e recorrência',
    ],
    imageSrc: '/assets/products/barbeiros-app.png',
    imageAlt:
      'Ilustração 3D do mascote GOOSES interagindo com calendário digital, agendamentos e notificações do Barbeiros.app',
    accent: 'green',
    learnMoreUrl: import.meta.env.VITE_PRODUCT_BARBEIROS_URL || 'https://barbeiros.app',
    actionLabel: 'Quero para minha barbearia',
  },
  {
    id: 'meu-cofrinho',
    name: 'Meu Cofrinho',
    tagline: 'Suas finanças pessoais no piloto automático.',
    category: 'Finanças Pessoais',
    status: 'Disponível',
    featured: true,
    targetAudience: 'Para quem quer clareza financeira',
    description:
      'Sistema financeiro pessoal integrado aos bancos e ao WhatsApp para acompanhar gastos, metas e saldo sem planilhas complicadas.',
    benefits: [
      'Integração bancária para visão unificada das contas',
      'Registros e alertas rápidos direto pelo WhatsApp',
      'Controle de metas, categorias e planejamento mensal',
    ],
    imageSrc: '/assets/products/meu-cofrinho.png',
    imageAlt:
      'Ilustração 3D do mascote GOOSES ao lado de um cofrinho moderno com gráficos financeiros e moedas do Meu Cofrinho',
    accent: 'yellow',
    learnMoreUrl:
      import.meta.env.VITE_PRODUCT_MEUCOFRINHO_URL || 'https://meucofrinho.gooses.com.br',
    actionLabel: 'Conhecer o Meu Cofrinho',
  },
  {
    id: 'nao-e-uma-trip',
    name: 'Não é uma Trip',
    tagline: 'Planeje cada destino sem dor de cabeça.',
    category: 'Viagens & Roteiros',
    status: 'Disponível',
    featured: true,
    targetAudience: 'Para viajantes e grupos',
    description:
      'Crie, organize e gerencie suas viagens e roteiros completos em um só lugar — do planejamento do dia a dia até reservas e passeios.',
    benefits: [
      'Roteiros organizados dia a dia com clareza visual',
      'Centralização de passeios, checklists e despesas',
      'Ideal para viagens solo, em casal ou em grupo',
    ],
    imageSrc: '/assets/products/nao-e-uma-trip.png',
    imageAlt:
      'Ilustração 3D do mascote GOOSES explorando um mapa com mala de viagem, marcadores de destino e roteiros do Não é uma Trip',
    accent: 'purple',
    learnMoreUrl:
      import.meta.env.VITE_PRODUCT_NAOEUMA_TRIP_URL || 'https://naoeumatrip.gooses.com.br',
    actionLabel: 'Organizar minha viagem',
  },
  {
    id: 'agenda-facil',
    name: 'Agenda Fácil',
    tagline: 'Sua agenda e seus clientes na palma da mão.',
    category: 'Agenda para Autônomos',
    status: 'Disponível',
    featured: true,
    targetAudience: 'Para profissionais autônomos',
    description:
      'Qualquer autônomo tem controle total da agenda e da base de clientes. Seus clientes agendam, você confirma e tudo fica organizado.',
    benefits: [
      'Link próprio para clientes escolherem o melhor horário',
      'Confirmação com um toque e controle de disponibilidade',
      'Cadastro organizado de clientes e histórico de serviços',
    ],
    imageSrc: '/assets/products/agenda-facil.png',
    imageAlt:
      'Ilustração 3D do mascote GOOSES organizando um calendário com compromissos e horários confirmados do Agenda Fácil',
    accent: 'blue',
    learnMoreUrl:
      import.meta.env.VITE_PRODUCT_AGENDAFACIL_URL || 'https://agendafacil.gooses.com.br',
    actionLabel: 'Organizar minha agenda',
  },
  {
    id: 'duogooses',
    name: 'DuoGooses',
    tagline: 'Aprenda tecnologia de forma leve e contínua.',
    category: 'Plataforma Educacional',
    status: 'Em desenvolvimento',
    featured: false,
    targetAudience: 'Para estudantes e equipes',
    description:
      'Plataforma interativa de aprendizagem em tecnologia do ecossistema GOOSES, em preparação para apresentar uma jornada prática e envolvente.',
    benefits: [
      'Integrado à proposta educacional da GOOSES',
      'Experiência interativa focada em evolução contínua',
      'Acesso antecipado para interessados',
    ],
    imageSrc: '/assets/products/duo-gooses.png',
    imageAlt:
      'Ilustração 3D do mascote GOOSES interagindo com trilha de aprendizagem, livros, medalhas e conquistas do DuoGooses',
    accent: 'teal',
    learnMoreUrl: import.meta.env.VITE_DUOGOOSES_URL || 'https://duogooses.gooses.com.br',
    actionLabel: 'Quero saber quando lançar',
  },
];

export const FEATURED_PRODUCTS = ECOSYSTEM_PRODUCTS.filter((p) => p.featured);

export const PRODUCT_CAPABILITIES = [
  'Produtos próprios',
  'Plataformas SaaS',
  'Sistemas de gestão',
  'Automação empresarial',
  'Soluções sob demanda',
] as const;
