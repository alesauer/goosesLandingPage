import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { CONSULTING_AREAS, CONSULTING_AUDIENCES, CONSULTING_STAGES } from '@/data/ecosystem';

export function ConsultingHomeSection() {
  return (
    <section className="bg-[#F7F9FC] py-16 sm:py-22 lg:py-26 border-y-2 border-[#E5ECF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#D7F2FF] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E7490]">
              Consultoria em Tecnologia
            </span>
            <h2 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl lg:text-[2.6rem]">
              Tecnologia boa é aquela que resolve.
            </h2>
            <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52607A]">
              Traduzimos desafios complexos em planos claros, arquitetura confiável e entregas
              sustentáveis — com linguagem acessível e parceria técnica de verdade.
            </p>

            {/* Who we serve */}
            <div className="mt-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#52607A]">
                Atendemos organizações em diferentes momentos
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONSULTING_AUDIENCES.map((audience) => (
                  <span
                    key={audience}
                    className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#1CB0F6]/25 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#172033]"
                  >
                    <Building2 className="h-4 w-4 text-[#1CB0F6]" />
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="w-60 sm:w-72">
              <MascotFigure
                variant="consulting"
                speechBubble="Vamos desenhar a solução!"
                bubbleAlign="center"
              />
            </div>
          </Reveal>
        </div>

        {/* 5 Visual Stages */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CONSULTING_STAGES.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 0.06}>
              <div className="card-soft h-full border-[#1CB0F6]/25 p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1CB0F6] font-[var(--font-display)] text-base font-black text-white shadow-[0_3px_0_#1899D6]">
                  {stage.step}
                </span>
                <h3 className="mt-4 text-base font-black text-[#172033]">{stage.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52607A]">{stage.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Practice areas + Commercial CTA */}
        <Reveal className="mt-10">
          <div className="rounded-[2rem] border-2 border-[#1CB0F6]/30 bg-white p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h3 className="text-lg font-black text-[#172033]">Áreas de atuação em consultoria</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONSULTING_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EBF8FF] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#0E7490]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1CB0F6]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <Button to="/contato?fluxo=consultoria" variant="blue" size="lg" className="w-full sm:w-auto">
                Vamos conversar sobre seu projeto?
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
