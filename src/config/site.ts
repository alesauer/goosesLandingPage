export interface SocialLink {
  id: 'linkedin' | 'instagram' | 'youtube' | 'github';
  label: string;
  url: string;
}

export const SITE_CONFIG = {
  brandName: 'GOOSES',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://gooses.com.br',
  slogan: 'Conhecimento para aprender. Tecnologia para transformar.',
  positioning: 'Ecossistema de educação e soluções tecnológicas.',
  description:
    'A GOOSES conecta educação em tecnologia, consultoria especializada e desenvolvimento de produtos SaaS e soluções digitais para transformar pessoas, organizações e negócios.',
  /**
   * Configure URLs oficiais via variáveis de ambiente quando disponíveis.
   * Redes sociais não configuradas não são exibidas no rodapé.
   */
  socials: [
    import.meta.env.VITE_SOCIAL_LINKEDIN && {
      id: 'linkedin' as const,
      label: 'LinkedIn',
      url: String(import.meta.env.VITE_SOCIAL_LINKEDIN),
    },
    import.meta.env.VITE_SOCIAL_INSTAGRAM && {
      id: 'instagram' as const,
      label: 'Instagram',
      url: String(import.meta.env.VITE_SOCIAL_INSTAGRAM),
    },
    import.meta.env.VITE_SOCIAL_YOUTUBE && {
      id: 'youtube' as const,
      label: 'YouTube',
      url: String(import.meta.env.VITE_SOCIAL_YOUTUBE),
    },
    import.meta.env.VITE_SOCIAL_GITHUB && {
      id: 'github' as const,
      label: 'GitHub',
      url: String(import.meta.env.VITE_SOCIAL_GITHUB),
    },
  ].filter(Boolean) as SocialLink[],
  integrations: {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
    crmWebhookUrl: import.meta.env.VITE_CRM_WEBHOOK_URL || '',
    duoGoosesUrl: import.meta.env.VITE_DUOGOOSES_URL || '',
    kiwifyCatalogUrl: import.meta.env.VITE_KIWIFY_URL || '',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Início', path: '/' },
  { label: 'Educação', path: '/educacao' },
  { label: 'Produtos', path: '/produtos' },
  { label: 'Consultoria', path: '/consultoria' },
  { label: 'Conteúdos', path: '/conteudos' },
  { label: 'Sobre', path: '/sobre' },
] as const;
