import { ArrowRight, BookOpen, Compass, Layers, RefreshCw, Rocket, Sparkles } from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { DIFFERENTIALS } from '@/data/ecosystem';

const ECOSYSTEM_LOOP = [
  {
    title: 'Educação — Aprender',
    color: 'border-[#58CC02]/40 bg-[#EDFEF6]',
    badge: 'text-[#238636]',
    icon: BookOpen,
    description:
      'Formamos pessoas e equipes com foco em clareza conceitual, prática orientada e autonomia tecnológica.',
  },
  {
    title: 'Consultoria — Transformar',
    color: 'border-[#1CB0F6]/40 bg-[#EBF8FF]',
    badge: 'text-[#0E7490]',
    icon: RefreshCw,
    description:
      'Levamos a mesma base de engenharia para resolver gargalos reais, modernizar sistemas e estruturar arquitetura.',
  },
  {
    title: 'Produtos — Desenvolver',
    color: 'border-[#8B5CF6]/40 bg-[#F3EEFF]',
    badge: 'text-[#6D28D9]',
    icon: Rocket,
    description:
      'Transformamos aprendizado de campo e visão de produto em plataformas SaaS e software útil no dia a dia.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHead
        title="Sobre a GOOSES"
        description="Conheça o posicionamento da GOOSES: um ecossistema que une educação em tecnologia, consultoria especializada e produtos digitais."
        path="/sobre"
      />

      {/* Editorial Hero */}
      <section className="bg-gradient-to-b from-[#EDFEF6]/70 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                <Sparkles className="h-3.5 w-3.5" />
                Nossa essência
              </span>
              <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl leading-tight">
                Uma única marca para aprender, transformar e desenvolver.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52607A]">
                A GOOSES não é apenas uma escola de cursos, uma consultoria ou uma desenvolvedora de
                sistemas. Somos um ecossistema que conecta conhecimento, educação e tecnologia para
                impulsionar pessoas, organizações e negócios.
              </p>
              <div className="mt-6 rounded-3xl border-2 border-[#58CC02]/30 bg-white p-5 shadow-[0_4px_0_#C2FCE3]">
                <p className="font-[var(--font-display)] text-lg sm:text-xl font-black text-[#238636]">
                  “Conhecimento para aprender. Tecnologia para transformar.”
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-60 sm:w-76">
                <MascotFigure
                  variant="hero"
                  eager
                  speechBubble="Prazer, somos a GOOSES!"
                  bubbleAlign="center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Ecosystem */}
      <section className="bg-[#F7F9FC] py-14 sm:py-20 border-y-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
              <Layers className="h-4 w-4 text-[#58CC02]" />
              Como nossas frentes se conectam
            </span>
            <h2 className="mt-2 text-3xl font-black text-[#172033] sm:text-4xl">
              Três frentes com a mesma importância e o mesmo DNA
            </h2>
            <p className="mt-3 text-base text-[#52607A]">
              Cada frente fortalece as outras: ensinar mantém nossa base nítida, atuar em consultoria
              traz desafios reais do mercado e criar produtos amplia o alcance das nossas soluções.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ECOSYSTEM_LOOP.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className={`h-full rounded-[2rem] border-2 ${pillar.color} p-6 sm:p-7`}>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <Icon className={`h-6 w-6 ${pillar.badge}`} />
                    </span>
                    <h3 className="mt-4 text-2xl font-black text-[#172033]">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52607A]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Principles + Mascot Identity */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-[2.25rem] border-2 border-[#E5ECF5] bg-[#F7F9FC] p-6 text-center">
                <div className="mx-auto w-52 sm:w-64">
                  <MascotFigure variant="coding" float={false} />
                </div>
                <span className="mt-2 inline-block rounded-full bg-[#C2FCE3] px-3.5 py-1 text-xs font-extrabold text-[#238636]">
                  Mascote oficial GOOSES
                </span>
                <p className="mt-3 text-sm text-[#52607A]">
                  Curioso, amigável e conectado à tecnologia — nosso ganso representa a união entre
                  leveza para aprender e seriedade para construir.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1899D6]">
                  <Compass className="h-4 w-4" />
                  Princípios que guiam nosso trabalho
                </span>
                <h2 className="mt-2 text-3xl font-black text-[#172033] sm:text-4xl">
                  Clareza, engenharia sólida e proximidade real
                </h2>
              </Reveal>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DIFFERENTIALS.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.04}>
                    <div className="card-soft p-5 h-full">
                      <h3 className="text-base font-black text-[#172033]">{item.title}</h3>
                      <p className="mt-1.5 text-sm text-[#52607A]">{item.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/educacao" variant="green" size="md">
                  Explorar Educação
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contato" variant="outline" size="md">
                  Falar com a equipe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
