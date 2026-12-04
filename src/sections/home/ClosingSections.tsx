import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Compass,
  Lightbulb,
  Sliders,
  Sparkles,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { DIFFERENTIALS } from '@/data/ecosystem';
import { CONTENT_TOPICS } from '@/data/articles';

const DIFF_ICONS = {
  'conhecimento-aplicado': BookOpen,
  'aprendizagem-pratica': Sparkles,
  'visao-tecnologica': Compass,
  'solucoes-personalizadas': Sliders,
  'inovacao-continua': Lightbulb,
  'compromisso-qualidade': Award,
};

const DIFF_COLORS = {
  green: 'bg-[#EDFEF6] text-[#238636] border-[#58CC02]/30',
  yellow: 'bg-[#FFFBEB] text-[#B45309] border-[#FFC800]/50',
  blue: 'bg-[#EBF8FF] text-[#0E7490] border-[#1CB0F6]/30',
  purple: 'bg-[#F3EEFF] text-[#6D28D9] border-[#8B5CF6]/30',
  coral: 'bg-[#FFF1F1] text-[#DC2626] border-[#FF6B6B]/35',
};

export function DifferentialsSection() {
  return (
    <section className="bg-[#F7F9FC] py-16 sm:py-22 lg:py-26 border-t-2 border-[#E5ECF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#FFFBEB] border-2 border-[#FFC800]/50 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
            Nossos diferenciais
          </span>
          <h2 className="mt-4 text-3xl font-black text-[#172033] sm:text-4xl lg:text-5xl">
            Por que GOOSES?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#52607A]">
            Unimos proximidade humana, didática clara e rigor técnico em cada entrega.
          </p>
        </Reveal>

        <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = DIFF_ICONS[item.id];
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="card-soft card-soft-hover h-full p-6">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 ${DIFF_COLORS[item.color]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-black text-[#172033]">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#52607A]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContentsHomeSection() {
  return (
    <section className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[2.25rem] border-2 border-[#E5ECF5] bg-[#F7F9FC] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-[#E2E8F0] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                  <FileText className="h-3.5 w-3.5 text-[#58CC02]" />
                  Área de conhecimento
                </span>
                <h2 className="mt-4 text-3xl font-black text-[#172033] sm:text-4xl">
                  Conhecimento que merece ser compartilhado.
                </h2>
                <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#52607A]">
                  Estamos estruturando nossa biblioteca aberta de artigos, tutoriais e materiais
                  educativos práticos sobre tecnologia e carreira.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {CONTENT_TOPICS.map((topic) => (
                    <Link
                      key={topic}
                      to={`/conteudos?tema=${encodeURIComponent(topic)}`}
                      className="rounded-2xl border-2 border-[#E2E8F0] bg-white px-4 py-2 text-xs sm:text-sm font-extrabold font-[var(--font-display)] text-[#172033] transition-colors hover:border-[#58CC02] hover:text-[#238636]"
                    >
                      {topic}
                    </Link>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button to="/conteudos" variant="green" size="md">
                    Explorar área de Conteúdos
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-52 sm:w-60">
                  <MascotFigure variant="studying" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-[#58CC02]/40 bg-gradient-to-br from-[#EDFEF6] via-[#C2FCE3]/55 to-[#EBF8FF] px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
                <h2 className="text-3xl font-black text-[#172033] sm:text-4xl lg:text-5xl leading-tight">
                  O futuro começa com uma boa ideia.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#334155] lg:mx-0">
                  Quer aprender, transformar seu negócio ou desenvolver uma nova solução? Vamos
                  construir o próximo passo juntos.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
                  <Button to="/educacao" variant="green" size="lg" className="w-full sm:w-auto">
                    Comece a aprender
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                  <Button to="/contato" variant="outline" size="lg" className="w-full sm:w-auto">
                    Fale com a GOOSES
                  </Button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
                <div className="w-56 sm:w-72">
                  <MascotFigure
                    variant="idea"
                    speechBubble="Vamos construir juntos!"
                    bubbleAlign="center"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
