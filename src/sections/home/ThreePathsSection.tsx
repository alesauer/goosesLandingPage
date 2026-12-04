import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button, type ButtonVariant } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { EDUCATION_ALL_AREAS } from '@/data/courses';
import { CONSULTING_AREAS } from '@/data/ecosystem';
import { PRODUCT_CAPABILITIES } from '@/data/products';
import type { MascotVariant } from '@/data/mascot';

interface PillarCardData {
  id: string;
  badge: string;
  title: string;
  description: string;
  items: readonly string[];
  ctaLabel: string;
  ctaTo: string;
  buttonVariant: ButtonVariant;
  mascot: MascotVariant;
  theme: {
    border: string;
    shadow: string;
    headerBg: string;
    badgeBg: string;
    badgeText: string;
    pillBg: string;
    pillText: string;
    checkColor: string;
  };
}

const THREE_PILLARS: PillarCardData[] = [
  {
    id: 'educacao',
    badge: 'Caminho 1 · Educação',
    title: 'Aprenda algo novo. Vá mais longe.',
    description:
      'Desenvolvemos cursos, trilhas e formações para quem deseja aprender tecnologia, desenvolver habilidades e evoluir profissionalmente.',
    items: EDUCATION_ALL_AREAS,
    ctaLabel: 'Explore nossas formações',
    ctaTo: '/educacao',
    buttonVariant: 'green',
    mascot: 'studying',
    theme: {
      border: 'border-[#58CC02]/40',
      shadow: 'shadow-[0_6px_0_#C2FCE3]',
      headerBg: 'bg-gradient-to-b from-[#EDFEF6] to-white',
      badgeBg: 'bg-[#C2FCE3]',
      badgeText: 'text-[#238636]',
      pillBg: 'bg-[#EDFEF6]',
      pillText: 'text-[#238636]',
      checkColor: 'text-[#58CC02]',
    },
  },
  {
    id: 'consultoria',
    badge: 'Caminho 2 · Consultoria',
    title: 'Seu desafio pode virar uma solução.',
    description:
      'Ajudamos empresas e instituições a utilizar tecnologia para modernizar processos, desenvolver sistemas e transformar operações.',
    items: CONSULTING_AREAS,
    ctaLabel: 'Conheça nossa consultoria',
    ctaTo: '/consultoria',
    buttonVariant: 'blue',
    mascot: 'consulting',
    theme: {
      border: 'border-[#1CB0F6]/40',
      shadow: 'shadow-[0_6px_0_#D2F0FF]',
      headerBg: 'bg-gradient-to-b from-[#EBF8FF] to-white',
      badgeBg: 'bg-[#D7F2FF]',
      badgeText: 'text-[#0E7490]',
      pillBg: 'bg-[#EBF8FF]',
      pillText: 'text-[#0E7490]',
      checkColor: 'text-[#1CB0F6]',
    },
  },
  {
    id: 'produtos',
    badge: 'Caminho 3 · Produtos',
    title: 'Tecnologia que resolve problemas reais.',
    description:
      'Desenvolvemos e comercializamos produtos SaaS e soluções digitais para simplificar processos e aumentar a produtividade.',
    items: PRODUCT_CAPABILITIES,
    ctaLabel: 'Conheça nossos produtos',
    ctaTo: '/produtos',
    buttonVariant: 'purple',
    mascot: 'products',
    theme: {
      border: 'border-[#8B5CF6]/40',
      shadow: 'shadow-[0_6px_0_#E9DDFF]',
      headerBg: 'bg-gradient-to-b from-[#F3EEFF] to-white',
      badgeBg: 'bg-[#E9DDFF]',
      badgeText: 'text-[#6D28D9]',
      pillBg: 'bg-[#F3EEFF]',
      pillText: 'text-[#6D28D9]',
      checkColor: 'text-[#8B5CF6]',
    },
  },
];

export function ThreePathsSection() {
  return (
    <section id="tres-caminhos" className="bg-[#F7F9FC] bg-soft-dots py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-white border-2 border-[#E2E8F0] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#172033]">
            Três caminhos, uma única marca
          </span>
          <h2 className="mt-4 text-3xl font-black text-[#172033] sm:text-4xl lg:text-5xl">
            Escolha como a GOOSES caminha com você
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#52607A]">
            Educação, consultoria e produtos tecnológicos integrados com a mesma base de engenharia
            e propósito.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {THREE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.08} className="flex">
              <article
                className={`flex w-full flex-col overflow-hidden rounded-[2rem] border-2 ${pillar.theme.border} bg-white ${pillar.theme.shadow} transition-transform duration-200 hover:-translate-y-1.5`}
              >
                {/* Mascot illustration stage */}
                <div className={`${pillar.theme.headerBg} px-6 pt-6 pb-2 text-center`}>
                  <span
                    className={`inline-block rounded-full ${pillar.theme.badgeBg} px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide ${pillar.theme.badgeText}`}
                  >
                    {pillar.badge}
                  </span>
                  <div className="mx-auto mt-3 w-48 sm:w-52">
                    <MascotFigure variant={pillar.mascot} float={false} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 pt-2 sm:p-7 sm:pt-3">
                  <h3 className="text-2xl font-black text-[#172033] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52607A]">
                    {pillar.description}
                  </p>

                  <div className="mt-5 flex-1">
                    <ul className="flex flex-wrap gap-2">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className={`inline-flex items-center gap-1.5 rounded-xl ${pillar.theme.pillBg} px-2.5 py-1.5 text-xs font-bold ${pillar.theme.pillText}`}
                        >
                          <Check className={`h-3.5 w-3.5 shrink-0 ${pillar.theme.checkColor}`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <Button to={pillar.ctaTo} variant={pillar.buttonVariant} size="md" fullWidth>
                      {pillar.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
