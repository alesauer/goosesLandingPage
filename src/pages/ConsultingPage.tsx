import { ArrowRight, Building2, CheckCircle2, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { LeadForm } from '@/components/LeadForm';
import { CONSULTING_AREAS, CONSULTING_AUDIENCES, CONSULTING_STAGES } from '@/data/ecosystem';

const AREA_DETAILS: Record<(typeof CONSULTING_AREAS)[number], string> = {
  'Arquitetura de Software':
    'Desenho de sistemas resilientes, escaláveis e fáceis de evoluir com o crescimento do negócio.',
  'Desenvolvimento de Sistemas':
    'Construção de aplicações web, portais e sistemas internos com boas práticas de engenharia.',
  'Inteligência Artificial aplicada':
    'Uso prático de IA para apoiar decisões, automatizar fluxos e acelerar operações reais.',
  'Automação de processos':
    'Redução de trabalho repetitivo com fluxos digitais integrados e mais previsibilidade.',
  'DevOps e Cloud':
    'Pipelines automatizados, infraestrutura em nuvem organizada, segurança e observabilidade.',
  'Engenharia de Software':
    'Apoio técnico para elevar qualidade de código, padrões de equipe e ritmo de entrega.',
  'Modernização de sistemas':
    'Evolução planejada de sistemas legados para arquiteturas atuais sem interromper a operação.',
  'Integrações e APIs':
    'Conexão confiável entre plataformas, ERPs, CRMs e serviços digitais da organização.',
};

export function ConsultingPage() {
  return (
    <>
      <PageHead
        title="Consultoria em Tecnologia"
        description="Ajudamos empresas e instituições públicas e privadas a modernizar processos, desenvolver sistemas e transformar operações com tecnologia."
        path="/consultoria"
      />

      {/* Consulting Hero */}
      <section className="bg-gradient-to-b from-[#EBF8FF] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D7F2FF] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E7490]">
                <Wrench className="h-4 w-4" />
                Consultoria GOOSES
              </span>
              <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl leading-tight">
                Tecnologia boa é aquela que resolve.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52607A]">
                Ajudamos organizações a modernizar processos, projetar arquitetura de software e
                implementar soluções tecnológicas com clareza, método e linguagem acessível.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {CONSULTING_AUDIENCES.map((audience) => (
                  <span
                    key={audience}
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1CB0F6]/25 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#172033]"
                  >
                    <Building2 className="h-4 w-4 text-[#1CB0F6]" />
                    {audience}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#formulario-consultoria" variant="blue" size="lg">
                  Vamos conversar sobre seu projeto?
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#etapas" variant="outline" size="lg">
                  Como trabalhamos
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-60 sm:w-76">
                <MascotFigure
                  variant="consulting"
                  eager
                  speechBubble="Cada desafio tem solução!"
                  bubbleAlign="center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Stages Process */}
      <section id="etapas" className="bg-[#F7F9FC] py-14 sm:py-20 border-y-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0E7490]">
              <Layers className="h-4 w-4 text-[#1CB0F6]" />
              Jornada de trabalho
            </span>
            <h2 className="mt-2 text-3xl font-black text-[#172033] sm:text-4xl">
              Cinco etapas claras do diagnóstico à evolução
            </h2>
            <p className="mt-2.5 text-base text-[#52607A]">
              Sem promessas vagas: cada projeto segue uma condução transparente e colaborativa.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CONSULTING_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.06}>
                <div className="card-soft h-full border-[#1CB0F6]/30 p-5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1CB0F6] font-[var(--font-display)] text-lg font-black text-white shadow-[0_3px_0_#1899D6]">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 text-lg font-black text-[#172033]">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52607A]">{stage.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-black text-[#172033] sm:text-4xl">
              Áreas de atuação técnica
            </h2>
            <p className="mt-2.5 text-base text-[#52607A]">
              Atuação prática para apoiar decisões de engenharia e acelerar entregas.
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSULTING_AREAS.map((area, idx) => (
              <Reveal key={area} delay={idx * 0.04}>
                <div className="card-soft card-soft-hover h-full p-5">
                  <CheckCircle2 className="h-6 w-6 text-[#1CB0F6]" />
                  <h3 className="mt-3 text-lg font-black text-[#172033]">{area}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52607A]">
                    {AREA_DETAILS[area]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="flex items-start gap-3.5 rounded-3xl border-2 border-[#1CB0F6]/25 bg-[#EBF8FF]/70 p-5 sm:p-6">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#1899D6]" />
              <p className="text-sm sm:text-base font-semibold text-[#172033]">
                Compromisso com transparência: avaliamos escopo, viabilidade e prioridades reais
                junto à sua equipe antes de propor qualquer implementação.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Commercial Lead Form */}
      <section
        id="formulario-consultoria"
        className="bg-[#F7F9FC] py-14 sm:py-20 border-t-2 border-[#E5ECF5]"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LeadForm
            flow="consultoria"
            title="Vamos conversar sobre seu projeto?"
            subtitle="Conte o desafio da sua empresa ou instituição para agendarmos uma conversa inicial."
          />
        </div>
      </section>
    </>
  );
}
