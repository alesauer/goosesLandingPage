import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, FileText, GraduationCap, Sparkles, ArrowUpRight } from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { LeadForm } from '@/components/LeadForm';
import { CONTENT_TOPICS, PUBLISHED_ARTICLES, type ContentTopic } from '@/data/articles';

const EDITORIAL_FORMATS = [
  {
    title: 'Artigos',
    description: 'Análises objetivas sobre arquitetura, tecnologia, tendências e decisões técnicas.',
    icon: FileText,
    accent: 'bg-[#EDFEF6] text-[#238636]',
  },
  {
    title: 'Tutoriais',
    description: 'Guias passo a passo com foco prático para aplicar ferramentas e boas práticas.',
    icon: BookOpen,
    accent: 'bg-[#EBF8FF] text-[#0E7490]',
  },
  {
    title: 'Materiais educativos',
    description: 'Roteiros de estudo, checklists técnicos e referências para acelerar sua evolução.',
    icon: GraduationCap,
    accent: 'bg-[#F3EEFF] text-[#6D28D9]',
  },
];

function parseTopicParam(value: string | null): 'Todos' | ContentTopic {
  if (value && (CONTENT_TOPICS as readonly string[]).includes(value)) {
    return value as ContentTopic;
  }
  return 'Todos';
}

export function ContentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedTopic, setSelectedTopic] = useState<'Todos' | ContentTopic>(() =>
    parseTopicParam(searchParams.get('tema')),
  );

  useEffect(() => {
    const param = searchParams.get('tema');
    if (param) {
      setSelectedTopic(parseTopicParam(param));
    }
  }, [searchParams]);

  const handleSelectTopic = (topic: 'Todos' | ContentTopic) => {
    setSelectedTopic(topic);
    if (topic === 'Todos') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tema: topic }, { replace: true });
    }
  };

  const filteredArticles =
    selectedTopic === 'Todos'
      ? PUBLISHED_ARTICLES
      : PUBLISHED_ARTICLES.filter((a) => a.topic === selectedTopic);

  return (
    <>
      <PageHead
        title="Conteúdos e Conhecimento"
        description="Área de conhecimento da GOOSES sobre programação, inteligência artificial, DevOps, cloud, engenharia de software, automação e carreira."
        path="/conteudos"
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#F7F9FC] via-white to-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2FCE3] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
                <Sparkles className="h-3.5 w-3.5" />
                Área de conhecimento GOOSES
              </span>
              <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl leading-tight">
                Conhecimento que merece ser compartilhado.
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52607A]">
                Um espaço dedicado a artigos, tutoriais e materiais educativos claros sobre
                engenharia, inovação e carreira em tecnologia.
              </p>

              {/* Topic filter */}
              <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filtrar por tema">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('Todos')}
                  aria-pressed={selectedTopic === 'Todos'}
                  className={`rounded-2xl border-2 px-4 py-2 text-xs sm:text-sm font-extrabold font-[var(--font-display)] transition-all cursor-pointer ${
                    selectedTopic === 'Todos'
                      ? 'border-[#58CC02] bg-[#58CC02] text-white shadow-[0_3px_0_#46A302]'
                      : 'border-[#E2E8F0] bg-white text-[#52607A] hover:border-[#58CC02]/50'
                  }`}
                >
                  Todos os temas
                </button>
                {CONTENT_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    aria-pressed={selectedTopic === topic}
                    className={`rounded-2xl border-2 px-4 py-2 text-xs sm:text-sm font-extrabold font-[var(--font-display)] transition-all cursor-pointer ${
                      selectedTopic === topic
                        ? 'border-[#58CC02] bg-[#58CC02] text-white shadow-[0_3px_0_#46A302]'
                        : 'border-[#E2E8F0] bg-white text-[#52607A] hover:border-[#58CC02]/50'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-52 sm:w-64">
                <MascotFigure variant="coding" eager />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Formats */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDITORIAL_FORMATS.map((fmt, idx) => {
              const Icon = fmt.icon;
              return (
                <Reveal key={fmt.title} delay={idx * 0.06}>
                  <div className="card-soft h-full p-6">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${fmt.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-4 text-xl font-black text-[#172033]">{fmt.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#52607A]">{fmt.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Published Articles Slot */}
          <div className="mt-12">
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map((article) => (
                  <article key={article.id} className="card-soft card-soft-hover flex flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="rounded-full bg-[#EDFEF6] px-3 py-1 text-[#238636]">
                        {article.topic}
                      </span>
                      <span className="text-[#52607A]">{article.readingTime}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-black text-[#172033]">{article.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-[#52607A]">{article.summary}</p>
                    <div className="mt-5">
                      <Button href={article.url} variant="outline" size="sm">
                        Ler {article.type.toLowerCase()}
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[2rem] border-2 border-dashed border-[#58CC02]/40 bg-[#EDFEF6]/50 p-7 sm:p-10 text-center">
                <h2 className="text-2xl sm:text-3xl font-black text-[#172033]">
                  Primeiras publicações editoriais em produção
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52607A]">
                  {selectedTopic === 'Todos'
                    ? 'Estamos preparando artigos, tutoriais e materiais educativos originais da equipe GOOSES. Não publicamos conteúdos fictícios — cadastre-se abaixo para sugerir um tema e ser avisado nas primeiras publicações.'
                    : `Ainda não há publicações liberadas no tema “${selectedTopic}”. Sugira o assunto que você quer aprender abaixo e avisaremos assim que for publicado.`}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content notification form */}
      <section className="bg-[#F7F9FC] py-14 sm:py-20 border-t-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LeadForm
            flow="conteudos"
            title="Receba os primeiros artigos e tutoriais"
            subtitle="Escolha seu tema favorito e conte o que você gostaria de ver por aqui."
            defaultInterest={selectedTopic !== 'Todos' ? selectedTopic : undefined}
          />
        </div>
      </section>
    </>
  );
}
