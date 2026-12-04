import { ArrowRight, Sparkles, Wrench } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { FEATURED_PRODUCTS } from '@/data/products';

export function ProductsHomeSection() {
  return (
    <section className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#E9DDFF] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
              Produtos SaaS & Software
            </span>
            <h2 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl lg:text-[2.6rem]">
              Apps e plataformas prontos para simplificar o seu dia.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#52607A]">
              Conheça os aplicativos do ecossistema GOOSES em foco — criados para resolver dores
              reais de agenda, finanças, viagens e atendimento.
            </p>
          </div>
          <Button to="/produtos" variant="purple" size="md" className="self-start md:self-auto">
            Explorar todos os produtos
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>

        {/* Featured Apps Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_PRODUCTS.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06} className="flex">
              <ProductCard product={product} actionTo="/contato?fluxo=produtos" />
            </Reveal>
          ))}
        </div>

        {/* Custom Software Commercial Banner */}
        <Reveal delay={0.12} className="mt-8">
          <div className="rounded-[2rem] border-2 border-[#8B5CF6]/40 bg-gradient-to-br from-[#F3EEFF] via-white to-[#EBF8FF] p-6 sm:p-8 lg:p-10 shadow-[0_6px_0_#E9DDFF]">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-[#8B5CF6]/25 px-3.5 py-1 text-xs font-extrabold text-[#6D28D9]">
                  <Wrench className="h-3.5 w-3.5" />
                  Desenvolvimento sob demanda
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-black text-[#172033] leading-tight">
                  Tem uma ideia? Vamos transformá-la em software.
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52607A]">
                  Além dos nossos produtos próprios, projetamos e desenvolvemos plataformas SaaS,
                  automações no WhatsApp, integrações bancárias/APIs e sistemas de gestão sob
                  medida para o seu negócio.
                </p>
                <div className="mt-4 inline-flex items-center gap-2.5 rounded-2xl bg-white/90 border border-[#E2E8F0] px-4 py-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#FFC800]" />
                  <span className="text-xs sm:text-sm font-bold text-[#172033]">
                    Do desenho de arquitetura à publicação com engenharia limpa e evolução contínua.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <Button to="/contato?fluxo=produtos" variant="purple" size="lg" fullWidth className="lg:w-auto">
                  Desenvolva sua solução
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
