# Tarefa: Criar o arquivo STACK.md — GOOSES

Atue como um arquiteto de software sênior especializado em aplicações React, TypeScript e interfaces modernas.

Sua tarefa é criar o arquivo `STACK.md` na raiz do projeto do site institucional da GOOSES.

Esse documento será a referência técnica oficial do projeto. Todas as decisões de implementação deverão respeitar as tecnologias, os padrões e as diretrizes definidos nele.

## 1. Contexto do projeto

A GOOSES é um ecossistema de educação e soluções tecnológicas com três frentes de atuação:

1. **Educação:** cursos, formação profissional e capacitação em tecnologia.
2. **Consultoria:** serviços especializados em tecnologia para empresas e instituições públicas e privadas.
3. **Produtos:** produtos SaaS próprios e desenvolvimento de soluções de software sob demanda.

Slogan:

"Conhecimento para aprender. Tecnologia para transformar."

O site deverá ter uma experiência visual moderna, amigável, dinâmica e memorável, inspirada em aspectos da experiência do Duolingo, mas com identidade visual original da GOOSES.

O projeto deverá ser Mobile First.

## 2. Stack tecnológica oficial

Documente a seguinte stack:

### Frontend
- React
- TypeScript
- Vite

### Estilização
- Tailwind CSS
- CSS moderno
- Design tokens centralizados
- Componentes reutilizáveis

### Componentes de interface
- shadcn/ui, quando aplicável
- Radix UI como base de componentes acessíveis
- Lucide React para ícones

### Animações
- Motion (Framer Motion) para animações e microinterações
- Transições suaves
- Animações responsivas e com atenção à preferência `prefers-reduced-motion`

### Navegação
- React Router DOM

### Formulários e validação
- React Hook Form
- Zod

### Gerenciamento de estado
- React Context API para estados globais simples.
- Zustand somente quando houver necessidade real de gerenciamento global mais complexo.
- Evitar introduzir bibliotecas desnecessárias.

### SEO
- React Helmet Async para gerenciamento de metadados.
- Sitemap XML.
- Robots.txt.
- URLs amigáveis.
- Open Graph.
- Dados estruturados Schema.org quando aplicáveis.
- Estratégia de renderização e pré-renderização a ser avaliada conforme a evolução do conteúdo e a necessidade de SEO.

### Qualidade e desenvolvimento
- ESLint
- Prettier
- TypeScript em modo strict
- Vitest para testes unitários.
- React Testing Library para testes de componentes.
- Playwright para testes end-to-end, quando aplicável.

### Gerenciador de pacotes
- npm.

## 3. Arquitetura do projeto

Defina uma estrutura modular, organizada e escalável.

Estrutura de referência:

```text
gooses-site/
├── public/
│   ├── images/
│   ├── mascot/
│   ├── icons/
│   └── favicon/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── navigation/
│   │   └── sections/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Sobre/
│   │   ├── Educacao/
│   │   ├── Consultoria/
│   │   ├── Produtos/
│   │   ├── Conteudos/
│   │   └── Contato/
│   │
│   ├── hooks/
│   ├── contexts/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── constants/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
│
├── tests/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── STACK.md
```

A estrutura poderá ser adaptada conforme a necessidade real do projeto, mantendo separação de responsabilidades e organização.

## 4. Diretrizes de identidade visual

O sistema visual deverá utilizar como referência a identidade GOOSES:

| Elemento | Cor |
|---|---|
| Verde principal | #58CC02 |
| Verde suave | #C2FCE3 |
| Verde escuro | #238636 |
| Azul | #1CB0F6 |
| Amarelo | #FFC800 |
| Coral | #FF6B6B |
| Roxo | #8B5CF6 |
| Branco | #FFFFFF |
| Fundo | #F7F9FC |
| Texto | #172033 |

Tipografia:
- Nunito ou Nunito Sans como primeira opção.
- Inter como alternativa.

Diretrizes:
- Bordas arredondadas.
- Gradientes sutis.
- Cards com identidade visual própria.
- Ilustrações e elementos 3D.
- Hierarquia visual clara.
- Botões com estados interativos.
- Microinterações.
- Design consistente em todas as páginas.

O mascote oficial será um ganso tecnológico original, simpático e carismático, com óculos tecnológicos e detalhes verdes.

Não copiar personagens, ilustrações, logotipos ou elementos proprietários do Duolingo.

## 5. Responsividade

Adotar abordagem Mobile First.

Todos os componentes deverão ser desenvolvidos considerando:

- 360 × 800
- 390 × 844
- 430 × 932
- 768 × 1024
- 1024 × 768
- 1366 × 768
- 1920 × 1080

Requisitos:
- Menu mobile funcional.
- Navegação acessível por toque.
- Tipografia adaptável.
- Imagens responsivas.
- Cards adaptáveis.
- Ausência de rolagem horizontal indesejada.
- Boa experiência em smartphones e tablets.

## 6. Padrões de desenvolvimento

Documente as seguintes regras:

1. Utilizar TypeScript em todos os componentes e módulos.
2. Evitar o uso de `any`.
3. Criar componentes pequenos e reutilizáveis.
4. Separar apresentação, lógica e serviços.
5. Evitar componentes excessivamente grandes.
6. Centralizar cores, tipografia e espaçamentos em tokens.
7. Não duplicar estilos e componentes.
8. Utilizar nomes claros e consistentes.
9. Implementar tratamento de erros.
10. Garantir acessibilidade básica em todos os componentes.
11. Não inserir dados fictícios como se fossem informações reais da empresa.
12. Não adicionar dependências sem justificativa técnica.

## 7. Performance e acessibilidade

Estabeleça como requisitos:

- Lazy loading de páginas e componentes quando apropriado.
- Otimização de imagens.
- Utilização de formatos modernos, como WebP e AVIF.
- Evitar bibliotecas pesadas sem necessidade.
- Carregamento eficiente de fontes.
- HTML semântico.
- Contraste adequado.
- Navegação por teclado.
- Textos alternativos para imagens.
- Respeito à preferência de movimento reduzido.
- Meta de boas pontuações no Lighthouse.

## 8. SEO

O projeto deverá estar preparado para indexação nos mecanismos de busca.

Documente:
- Metadados individuais por página.
- Titles e descriptions.
- URLs semânticas.
- Sitemap.
- Robots.txt.
- Open Graph.
- Canonical URLs.
- Dados estruturados quando aplicáveis.
- Conteúdo semântico e acessível.

Importante: React + Vite utiliza renderização no cliente por padrão. Avalie as limitações dessa abordagem para SEO e documente uma estratégia de pré-renderização ou evolução para renderização no servidor caso o crescimento do conteúdo justifique.

## 9. Deploy e infraestrutura

Considerar a infraestrutura já utilizada no ecossistema:

- VPS Hostinger.
- Docker.
- Dokploy.
- Cloudflare para DNS e proteção.
- HTTPS.

A aplicação deverá ser preparada para deploy por meio de Docker.

Documentar:
- Build de produção.
- Dockerfile.
- Configuração de servidor web para SPA.
- Redirecionamento de rotas para `index.html`.
- Variáveis de ambiente.
- Boas práticas de segurança.
- Health check, quando aplicável.

Não inserir credenciais, tokens ou segredos no repositório.

## 10. Regras de evolução

O STACK.md deverá ser considerado a referência técnica principal do projeto.

Sempre que uma nova biblioteca ou tecnologia for adicionada:

1. Avaliar se realmente é necessária.
2. Verificar compatibilidade com a stack existente.
3. Considerar impacto em performance.
4. Considerar impacto na manutenção.
5. Atualizar o STACK.md quando houver mudança relevante.

Não alterar a stack principal sem justificativa técnica.

## 11. O que fazer agora

Execute as seguintes etapas:

1. Analise a estrutura atual do repositório.
2. Verifique se já existe um arquivo STACK.md.
3. Caso exista, avalie seu conteúdo antes de modificá-lo.
4. Crie ou atualize o arquivo `STACK.md` na raiz.
5. Adapte a documentação à estrutura real do projeto.
6. Não instale dependências nesta tarefa.
7. Não altere arquivos de implementação.
8. Não modifique configurações de produção.
9. Apresente um resumo do documento criado.

O resultado esperado é um `STACK.md` completo, organizado e objetivo, que funcione como contrato técnico para o desenvolvimento e a evolução do site institucional da GOOSES.