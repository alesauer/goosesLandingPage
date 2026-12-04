import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { LeadForm } from '@/components/LeadForm';
import {
  EDUCATION_ALL_AREAS,
  EDUCATION_CATEGORIES,
  EDUCATION_METHODOLOGY,
  PUBLISHED_COURSES,
} from '@/data/courses';

const CATEGORY_ICONS = {
  programacao: Code2,
  ia: BrainCircuit,
  devops: GitBranch,
  cloud: Cloud,
  sistemas: Layers,
  engenharia: Cpu,
};

export function EducationPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const filteredCourses =
    selectedCategory === 'todas'
      ? PUBLISHED_COURSES
      : PUBLISHED_COURSES.filter(
          (course) => course.category.toLowerCase() === selectedCategory.toLowerCase(),
        );

  return (
    <>
      <PageHead
        title="Educação em Tecnologia"
        description="Aprenda programação, inteligência artificial, DevOps, cloud, desenvolvimento de sistemas e engenharia de software com a metodologia prática da GOOSES."
        path="/educacao"
      />

      {/* Education Hero */}
      <section className="bg-gradient-to-b from-[#EDFEF6] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                <GraduationCap className="h-4 w-4" />
                Educação GOOSES
              </span>
              <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl leading-tight">
                Seu próximo passo começa com conhecimento.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52607A]">
                Desenvolvemos cursos, trilhas e formações para quem deseja aprender tecnologia de
                forma clara, prática e conectada aos desafios reais de engenharia.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {EDUCATION_ALL_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-xl border-2 border-[#58CC02]/25 bg-white px-3 py-1.5 text-xs sm:text-sm font-bold text-[#238636]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#interesse-educacao" variant="green" size="lg">
                  Quero ser avisado das trilhas
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#metodologia" variant="outline" size="lg">
                  Ver metodologia
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-60 sm:w-76">
                <MascotFigure
                  variant="studying"
                  eager
                  speechBubble="Aprenda no seu ritmo!"
                  bubbleAlign="center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Explorer */}
      <section className="bg-white py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-black text-[#172033] sm:text-4xl">
              Áreas de formação em tecnologia
            </h2>
            <p className="mt-2.5 text-base text-[#52607A]">
              Explore as principais trilhas do nosso ecossistema educacional.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EDUCATION_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isActive = selectedCategory === category.title;
              return (
                <Reveal key={category.id} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCategory((prev) =>
                        prev === category.title ? 'todas' : category.title,
                      )
                    }
                    className={`w-full h-full text-left rounded-3xl border-2 p-6 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#58CC02] bg-[#EDFEF6] shadow-[0_5px_0_#58CC02]'
                        : 'border-[#E5ECF5] bg-white shadow-[0_4px_0_#E5ECF5] hover:-translate-y-1'
                    }`}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#58CC02] text-white shadow-[0_3px_0_#46A302]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-xl font-black text-[#172033]">{category.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52607A]">
                      {category.description}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="metodologia" className="bg-[#F7F9FC] py-14 sm:py-20 border-y-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
              <Sparkles className="h-3.5 w-3.5" />
              Metodologia GOOSES
            </span>
            <h2 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl">
              Aprenda no seu ritmo. Evolua na prática.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EDUCATION_METHODOLOGY.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.06}>
                <div className="card-soft h-full border-[#58CC02]/30 p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#58CC02] font-[var(--font-display)] text-lg font-black text-white shadow-[0_3px_0_#46A302]">
                      {step.step}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                      Passo {step.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black text-[#172033]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52607A]">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Real Course Catalog Slot (DuoGooses + Kiwify ready) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-black text-[#172033] sm:text-4xl">
                Catálogo de cursos e trilhas
              </h2>
              <p className="mt-2 text-base text-[#52607A]">
                Estrutura preparada para publicação integrada ao DuoGooses e à Kiwify.
              </p>
            </div>
            {selectedCategory !== 'todas' && (
              <Button variant="outline" size="sm" onClick={() => setSelectedCategory('todas')}>
                Limpar filtro ({selectedCategory})
              </Button>
            )}
          </div>

          {filteredCourses.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <article key={course.id} className="card-soft flex flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#EDFEF6] px-3 py-1 text-xs font-extrabold text-[#238636]">
                      {course.category}
                    </span>
                    <span className="rounded-full bg-[#F7F9FC] px-3 py-1 text-xs font-bold text-[#52607A]">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-black text-[#172033]">{course.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-[#52607A]">{course.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-bold text-[#52607A]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4 text-[#58CC02]" />
                      {course.workload}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-4 w-4 text-[#1CB0F6]" />
                      {course.modality}
                    </span>
                  </div>
                  <div className="mt-5">
                    <Button href={course.enrollUrl} target="_blank" variant="green" fullWidth>
                      Inscrever-se
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[2rem] border-2 border-dashed border-[#58CC02]/45 bg-[#EDFEF6]/60 p-7 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#238636] border border-[#58CC02]/30">
                    <CheckCircle2 className="h-4 w-4 text-[#58CC02]" />
                    Transparência GOOSES
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-black text-[#172033]">
                    Nossas primeiras formações oficiais estão em preparação.
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52607A]">
                    Publicamos aqui somente cursos e turmas oficialmente disponíveis no ecossistema
                    GOOSES (DuoGooses e Kiwify). Deixe seu interesse abaixo para receber aviso em
                    primeira mão quando as inscrições abrirem.
                  </p>
                </div>
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-40 sm:w-44">
                    <MascotFigure variant="coding" float={false} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Education Lead Form */}
      <section id="interesse-educacao" className="bg-[#F7F9FC] py-14 sm:py-20 border-t-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LeadForm
            flow="educacao"
            title="Quer aprender tecnologia com a GOOSES?"
            subtitle="Conte qual área você deseja estudar e receba aviso quando abrirmos novas turmas e trilhas."
            defaultInterest={selectedCategory !== 'todas' ? selectedCategory : undefined}
          />
        </div>
      </section>
    </>
  );
}
