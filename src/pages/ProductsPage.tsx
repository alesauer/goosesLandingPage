import { useState } from 'react';
import { ArrowRight, Layers, Rocket, Sparkles, Wrench } from 'lucide-react';
import { PageHead } from '@/components/PageHead';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { ProductCard } from '@/components/ProductCard';
import { LeadForm } from '@/components/LeadForm';
import {
  ECOSYSTEM_PRODUCTS,
  PRODUCT_CAPABILITIES,
  type ProductStatus,
} from '@/data/products';

const STATUS_OPTIONS: Array<'Todos' | ProductStatus> = [
  'Todos',
  'Disponível',
  'Em desenvolvimento',
  'Em breve',
];

export function ProductsPage() {
  const [statusFilter, setStatusFilter] = useState<'Todos' | ProductStatus>('Todos');
  const [selectedInterest, setSelectedInterest] = useState<string | undefined>(undefined);

  const visibleProducts =
    statusFilter === 'Todos'
      ? ECOSYSTEM_PRODUCTS
      : ECOSYSTEM_PRODUCTS.filter((p) => p.status === statusFilter);

  return (
    <>
      <PageHead
        title="Produtos SaaS e Soluções Digitais"
        description="Conheça os aplicativos do ecossistema GOOSES — Barbeiros.app, Meu Cofrinho, Não é uma Trip, Agenda Fácil e DuoGooses — além de software sob demanda."
        path="/produtos"
      />

      {/* Products Hero */}
      <section className="bg-gradient-to-b from-[#F3EEFF] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9DDFF] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
                <Rocket className="h-4 w-4" />
                Produtos GOOSES
              </span>
              <h1 className="mt-4 text-3xl font-black text-[#172033] sm:text-5xl leading-tight">
                Conheça nossas soluções digitais.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52607A]">
                Desenvolvemos aplicativos próprios focados em problemas reais do dia a dia — como
                agendamento, finanças pessoais, roteiros de viagem e gestão para autônomos — além de
                software sob medida para empresas.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {PRODUCT_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-xl border-2 border-[#8B5CF6]/25 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#6D28D9]"
                  >
                    {cap}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#catalogo-produtos" variant="purple" size="lg">
                  Ver aplicativos em foco
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#sob-demanda" variant="outline" size="lg">
                  Software sob demanda
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-60 sm:w-76">
                <MascotFigure
                  variant="products"
                  eager
                  speechBubble="Software feito para resolver!"
                  bubbleAlign="center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase with Status Filter */}
      <section id="catalogo-produtos" className="bg-white py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-black text-[#172033] sm:text-4xl">
                Aplicativos do ecossistema GOOSES
              </h2>
              <p className="mt-1.5 text-base text-[#52607A]">
                Explore cada solução, acesse a landing page oficial em nova janela ou fale com nossa
                equipe.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por status">
              {STATUS_OPTIONS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={statusFilter === status}
                  className={`rounded-2xl border-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold font-[var(--font-display)] transition-all cursor-pointer ${
                    statusFilter === status
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white shadow-[0_3px_0_#7C3AED]'
                      : 'border-[#E2E8F0] bg-white text-[#52607A] hover:border-[#8B5CF6]/50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleProducts.map((product, idx) => (
                <Reveal key={product.id} delay={idx * 0.05} className="flex">
                  <ProductCard
                    product={product}
                    actionHref="#formulario-produtos"
                    onActionClick={() => setSelectedInterest(product.name)}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border-2 border-dashed border-[#8B5CF6]/35 bg-[#F3EEFF]/50 p-8 text-center">
              <Layers className="mx-auto h-10 w-10 text-[#8B5CF6]" />
              <h3 className="mt-3 text-xl font-black text-[#172033]">
                Nenhum produto com status “{statusFilter}” no momento
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#52607A]">
                Publicamos aqui apenas produtos oficiais do ecossistema GOOSES. Selecione “Todos”
                para ver nossos aplicativos ou fale conosco sobre desenvolvimento sob demanda.
              </p>
              <div className="mt-5">
                <Button variant="outline" size="sm" onClick={() => setStatusFilter('Todos')}>
                  Mostrar todos os status
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Custom Software Development Highlight */}
      <section id="sob-demanda" className="bg-[#F7F9FC] py-14 sm:py-20 border-y-2 border-[#E5ECF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.25rem] border-2 border-[#8B5CF6]/35 bg-white p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
                  <Wrench className="h-3.5 w-3.5" />
                  Soluções sob demanda
                </span>
                <h2 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl">
                  Tem uma ideia? Vamos transformá-la em software.
                </h2>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#52607A]">
                  Além dos nossos produtos próprios, desenvolvemos aplicações web, plataformas SaaS,
                  automações no WhatsApp, sistemas de gestão e integrações sob medida para
                  organizações que precisam de software alinhado ao seu processo.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    'Arquitetura pensada para crescer',
                    'Experiência clara para quem usa todos os dias',
                    'Integrações com WhatsApp, bancos e APIs',
                    'Evolução contínua com qualidade de engenharia',
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 rounded-2xl bg-[#F7F9FC] p-3.5 text-sm font-bold text-[#172033]"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="w-56 sm:w-68">
                  <MascotFigure variant="idea" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Lead Form */}
      <section id="formulario-produtos" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LeadForm
            flow="produtos"
            title="Desenvolva sua solução ou teste nossos apps"
            subtitle="Escolha o aplicativo de interesse ou conte sua ideia de software sob demanda."
            defaultInterest={selectedInterest}
          />
        </div>
      </section>
    </>
  );
}
