import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, GraduationCap, Rocket, Wrench } from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { MascotFigure } from '@/components/MascotFigure';
import { LeadForm } from '@/components/LeadForm';
import type { LeadFlow } from '@/services/leadService';
import type { MascotVariant } from '@/data/mascot';

const FLOW_TABS: Array<{
  id: LeadFlow;
  label: string;
  shortDesc: string;
  icon: typeof GraduationCap;
  mascot: MascotVariant;
  bubble: string;
  activeClass: string;
}> = [
  {
    id: 'educacao',
    label: 'Educação',
    shortDesc: 'Cursos, trilhas e formações em tecnologia',
    icon: GraduationCap,
    mascot: 'studying',
    bubble: 'Vamos começar sua trilha!',
    activeClass: 'border-[#58CC02] bg-[#EDFEF6] shadow-[0_4px_0_#58CC02]',
  },
  {
    id: 'consultoria',
    label: 'Consultoria',
    shortDesc: 'Projetos, arquitetura e transformação digital',
    icon: Wrench,
    mascot: 'consulting',
    bubble: 'Conte seu desafio técnico!',
    activeClass: 'border-[#1CB0F6] bg-[#EBF8FF] shadow-[0_4px_0_#1CB0F6]',
  },
  {
    id: 'produtos',
    label: 'Produtos & Software',
    shortDesc: 'DuoGooses, SaaS e desenvolvimento sob demanda',
    icon: Rocket,
    mascot: 'products',
    bubble: 'Vamos tirar sua ideia do papel!',
    activeClass: 'border-[#8B5CF6] bg-[#F3EEFF] shadow-[0_4px_0_#8B5CF6]',
  },
  {
    id: 'conteudos',
    label: 'Conteúdos',
    shortDesc: 'Sugestões de artigos, tutoriais e avisos',
    icon: BookOpen,
    mascot: 'idea',
    bubble: 'Qual tema você quer ver?',
    activeClass: 'border-[#FFC800] bg-[#FFFBEB] shadow-[0_4px_0_#E0A800]',
  },
];

function parseFlowParam(value: string | null): LeadFlow {
  if (value === 'educacao' || value === 'consultoria' || value === 'produtos' || value === 'conteudos') {
    return value;
  }
  return 'consultoria';
}

export function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFlow, setActiveFlow] = useState<LeadFlow>(() =>
    parseFlowParam(searchParams.get('fluxo')),
  );

  useEffect(() => {
    const param = searchParams.get('fluxo');
    if (param) {
      setActiveFlow(parseFlowParam(param));
    }
  }, [searchParams]);

  const handleSelectFlow = (flow: LeadFlow) => {
    setActiveFlow(flow);
    setSearchParams({ fluxo: flow }, { replace: true });
  };

  const currentTab = FLOW_TABS.find((t) => t.id === activeFlow) ?? FLOW_TABS[0];

  return (
    <>
      <PageHead
        title="Contato — Vamos conversar"
        description="Escolha o fluxo ideal para falar com a GOOSES sobre educação em tecnologia, consultoria especializada ou produtos e soluções digitais."
        path="/contato"
      />

      <section className="bg-gradient-to-b from-[#F7F9FC] via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
              Fale com a GOOSES
            </span>
            <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl">
              Como podemos ajudar você hoje?
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#52607A]">
              Selecione a frente desejada abaixo para direcionar sua mensagem ao fluxo certo.
            </p>
          </div>

          {/* Separated conversion flow selector */}
          <div
            className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label="Escolha o assunto do contato"
          >
            {FLOW_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeFlow === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectFlow(tab.id)}
                  className={`flex items-start gap-3.5 rounded-3xl border-2 p-4 sm:p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? tab.activeClass
                      : 'border-[#E5ECF5] bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#E2E8F0] text-[#172033]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-[var(--font-display)] text-base font-black text-[#172033]">
                      {tab.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#52607A]">{tab.shortDesc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Flow Form + Contextual Mascot */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4 order-2 lg:order-1">
              <div className="rounded-[2rem] border-2 border-[#E5ECF5] bg-[#F7F9FC] p-6 text-center">
                <div className="mx-auto w-48 sm:w-56">
                  <MascotFigure
                    key={currentTab.id}
                    variant={currentTab.mascot}
                    speechBubble={currentTab.bubble}
                    bubbleAlign="center"
                  />
                </div>
                <h2 className="mt-3 text-xl font-black text-[#172033]">
                  Atendimento direcionado
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52607A]">
                  Separamos os fluxos de Educação, Consultoria, Produtos e Conteúdos para que sua
                  solicitação chegue com o contexto certo e tenha um retorno mais objetivo.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 order-1 lg:order-2">
              <LeadForm
                key={activeFlow}
                flow={activeFlow}
                title={`Falar sobre ${currentTab.label}`}
                subtitle={currentTab.shortDesc}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
