import { BookOpen, RefreshCw, Rocket } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { MascotFigure } from '@/components/MascotFigure';

const CORE_CONCEPTS = [
  {
    title: 'Aprender',
    description:
      'Desenvolver habilidades reais em tecnologia com clareza, curiosidade e prática constante.',
    icon: BookOpen,
    bg: 'bg-[#EDFEF6]',
    border: 'border-[#58CC02]/35',
    iconBg: 'bg-[#58CC02]',
  },
  {
    title: 'Transformar',
    description:
      'Aplicar engenharia e visão tecnológica para modernizar processos e potencializar organizações.',
    icon: RefreshCw,
    bg: 'bg-[#EBF8FF]',
    border: 'border-[#1CB0F6]/35',
    iconBg: 'bg-[#1CB0F6]',
  },
  {
    title: 'Desenvolver',
    description:
      'Criar produtos SaaS e soluções digitais pensadas para simplificar o dia a dia e gerar valor.',
    icon: Rocket,
    bg: 'bg-[#F3EEFF]',
    border: 'border-[#8B5CF6]/35',
    iconBg: 'bg-[#8B5CF6]',
  },
];

export function AboutPreviewSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-[2.25rem] bg-[#F7F9FC] border-2 border-[#E5ECF5]"
              />
              <MascotFigure
                variant="coding"
                speechBubble="Um só ecossistema conectado!"
                className="p-4"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-block rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                Sobre a GOOSES
              </span>
              <h2 className="mt-4 text-3xl font-black text-[#172033] sm:text-4xl lg:text-[2.6rem] leading-tight">
                Somos movidos por conhecimento e tecnologia.
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52607A]">
                Acreditamos que aprender, inovar e desenvolver soluções são partes de um mesmo
                movimento.
              </p>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#52607A]">
                Por isso, a GOOSES reúne educação, consultoria e desenvolvimento de produtos
                tecnológicos em um ecossistema conectado.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CORE_CONCEPTS.map((concept, idx) => {
                const Icon = concept.icon;
                return (
                  <Reveal key={concept.title} delay={idx * 0.08}>
                    <div
                      className={`h-full rounded-3xl border-2 ${concept.border} ${concept.bg} p-5 transition-transform duration-200 hover:-translate-y-1`}
                    >
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${concept.iconBg} text-white shadow-sm`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-lg font-black text-[#172033]">{concept.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52607A]">
                        {concept.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
