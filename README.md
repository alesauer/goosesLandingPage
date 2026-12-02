# GOOSES — Site Institucional

> **"Conhecimento para aprender. Tecnologia para transformar."**

Site institucional responsivo (*Mobile First*) da **GOOSES**, reunindo em uma única identidade as três frentes do ecossistema:

1. **Educação** — Aprender
2. **Consultoria em Tecnologia** — Transformar
3. **Produtos SaaS e Soluções Digitais** — Desenvolver

## Stack Tecnológica

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion** (`motion/react`) com suporte automático a `prefers-reduced-motion`
- **Lucide React**
- **React Router v7** (com lazy loading das rotas internas)

## Rotas Implementadas

- `/` — Experiência narrativa completa da página inicial
- `/sobre` — Posicionamento, ecossistema unificado e identidade da marca
- `/educacao` — Categorias, metodologia interativa e catálogo preparado para DuoGooses e Kiwify
- `/consultoria` — Públicos atendidos, jornada em 5 etapas, áreas técnicas e captação comercial
- `/produtos` — Ecossistema de produtos (incluindo DuoGooses em desenvolvimento) e software sob demanda
- `/conteudos` — Área de conhecimento com filtro por tema e estrutura editorial pronta para CMS/API
- `/contato` — Fluxos separados de conversão (`?fluxo=educacao|consultoria|produtos|conteudos`)
- `/privacidade` e `/termos` — Transparência institucional

## Como Executar

```bash
npm install
npm run dev
```

Para validar tipos e gerar o build de produção:

```bash
npm run typecheck
npm run build
npm run preview
```

## Integrações Preparadas

Copie `.env.example` para `.env.local` e configure as variáveis quando os serviços estiverem disponíveis:

- `VITE_CRM_WEBHOOK_URL` ou `VITE_API_BASE_URL`: envio real dos formulários (`src/services/leadService.ts`).
- `VITE_DUOGOOSES_URL` / `VITE_KIWIFY_URL`: links para integrações educacionais.
- `VITE_SOCIAL_*`: redes sociais oficiais no rodapé (exibidas somente quando configuradas).

## Ativos do Mascote

Todos os ativos 3D do mascote oficial estão em `public/assets/mascot/` e documentados em [`docs/MASCOT_GUIDE.md`](docs/MASCOT_GUIDE.md).
