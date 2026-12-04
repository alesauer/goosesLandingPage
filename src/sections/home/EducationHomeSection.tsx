import { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { EDUCATION_CATEGORIES, EDUCATION_METHODOLOGY, PUBLISHED_COURSES } from '@/data/courses';

const CATEGORY_ICONS = {
  programacao: Code2,
  ia: BrainCircuit,
  devops: GitBranch,
  cloud: Cloud,
  sistemas: Layers,
  engenharia: Cpu,
};

const ACCENT_STYLES = {
  green: 'bg-[#EDFEF6] text-[#238636] border-[#58CC02]/30',
  purple: 'bg-[#F3EEFF] text-[#6D28D9] border-[#8B5CF6]/30',
  blue: 'bg-[#EBF8FF] text-[#0E7490] border-[#1CB0F6]/30',
  yellow: 'bg-[#FFFBEB] text-[#B45309] border-[#FFC800]/50',
};

export function EducationHomeSection() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
              Educação GOOSES
            </span>
            <h2 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl lg:text-[2.6rem]">
              Seu próximo passo começa com conhecimento.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#52607A]">
              Trilhas pensadas para transformar curiosidade em domínio técnico real, com clareza
              didática e foco na prática.
            </p>
          </div>
          <Button to="/educacao" variant="green" size="md" className="self-start md:self-auto">
            Ver página de Educação
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>

        {/* 6 Category cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EDUCATION_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="card-soft card-soft-hover h-full p-6">
                  <div className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 ${ACCENT_STYLES[category.accent]}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-black text-[#172033]">{category.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#52607A]">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Methodology Block */}
        <Reveal className="mt-12">
          <div className="rounded-[2rem] border-2 border-[#58CC02]/30 bg-gradient-to-br from-[#EDFEF6] via-white to-[#F7F9FC] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                  <Sparkles className="h-4 w-4 text-[#58CC02]" />
                  Nossa metodologia
                </span>
                <h3 className="mt-1 text-2xl sm:text-3xl font-black text-[#172033]">
                  Aprenda no seu ritmo. Evolua na prática.
                </h3>
              </div>
              <div className="text-xs font-extrabold text-[#238636] bg-white border-2 border-[#C2FCE3] rounded-full px-3.5 py-1.5 self-start sm:self-auto">
                Etapa {activeStep} de {EDUCATION_METHODOLOGY.length}
              </div>
            </div>

            {/* Interactive progress bar */}
            <div
              className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#58CC02] transition-all duration-300"
                style={{ width: `${(activeStep / EDUCATION_METHODOLOGY.length) * 100}%` }}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {EDUCATION_METHODOLOGY.map((item) => {
                const isSelected = activeStep === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-2xl border-2 p-4 sm:p-5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#58CC02] bg-white shadow-[0_4px_0_#58CC02]'
                        : 'border-[#E2E8F0] bg-white/80 hover:border-[#58CC02]/50'
                    }`}
                  >
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-[var(--font-display)] text-base font-black ${
                        isSelected
                          ? 'bg-[#58CC02] text-white'
                          : 'bg-[#EDFEF6] text-[#238636]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h4 className="mt-3 text-base font-black text-[#172033]">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#52607A]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {PUBLISHED_COURSES.length === 0 && (
              <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-dashed border-[#58CC02]/45 bg-white/90 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-[var(--font-display)] text-base font-extrabold text-[#172033]">
                    Novas turmas e trilhas integradas ao DuoGooses e Kiwify em preparação
                  </p>
                  <p className="mt-1 text-sm text-[#52607A]">
                    Cadastre seu interesse para ser avisado assim que as primeiras formações forem
                    abertas.
                  </p>
                </div>
                <Button to="/contato?fluxo=educacao" variant="green" size="sm" className="shrink-0">
                  Avise-me do lançamento
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
