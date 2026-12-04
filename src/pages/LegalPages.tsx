import { PageHead } from '@/components/PageHead';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';

export function PrivacyPage() {
  return (
    <>
      <PageHead
        title="Política de Privacidade"
        description="Saiba como a GOOSES trata os dados enviados nos formulários institucionais com transparência e segurança."
        path="/privacidade"
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <span className="inline-block rounded-full bg-[#C2FCE3] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
          Transparência
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl">
          Política de Privacidade
        </h1>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-[#52607A]">
          <p>
            A GOOSES valoriza a privacidade de visitantes, estudantes, clientes e parceiros. Os
            dados fornecidos voluntariamente nos formulários de Educação, Consultoria, Produtos e
            Conteúdos são utilizados exclusivamente para responder às solicitações e enviar avisos
            relacionados ao interesse informado.
          </p>
          <h2 className="text-xl font-black text-[#172033]">1. Dados coletados</h2>
          <p>
            Coletamos apenas as informações preenchidas diretamente por você nos formulários do
            site, como nome, endereço de e-mail, organização (quando aplicável), área de interesse e
            mensagem.
          </p>
          <h2 className="text-xl font-black text-[#172033]">2. Uso e compartilhamento</h2>
          <p>
            Não comercializamos dados pessoais. As informações podem ser processadas por ferramentas
            de atendimento e CRM configuradas pela GOOSES exclusivamente para dar andamento ao seu
            contato.
          </p>
          <h2 className="text-xl font-black text-[#172033]">3. Seus direitos</h2>
          <p>
            Você pode solicitar a atualização ou exclusão dos seus dados a qualquer momento por meio
            da nossa página de contato.
          </p>
        </div>
        <div className="mt-8">
          <Button to="/contato" variant="green" size="sm">
            Ir para Contato
          </Button>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageHead
        title="Termos de Uso"
        description="Termos de uso do site institucional da GOOSES."
        path="/termos"
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <span className="inline-block rounded-full bg-[#C2FCE3] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#238636]">
          Institucional
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl">Termos de Uso</h1>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-[#52607A]">
          <p>
            Este site institucional apresenta informações sobre o ecossistema da GOOSES — incluindo
            suas frentes de Educação, Consultoria em Tecnologia e Produtos SaaS.
          </p>
          <h2 className="text-xl font-black text-[#172033]">1. Propriedade intelectual</h2>
          <p>
            A marca GOOSES, sua identidade visual, textos, ilustrações e mascote oficial são de
            titularidade da GOOSES e não devem ser reproduzidos sem autorização prévia.
          </p>
          <h2 className="text-xl font-black text-[#172033]">2. Informações comerciais</h2>
          <p>
            A disponibilidade de cursos, escopos de consultoria e contratação de produtos digitais
            é formalizada por meio de proposta ou plataforma específica no momento da contratação.
          </p>
        </div>
        <div className="mt-8">
          <Button to="/" variant="outline" size="sm">
            Voltar ao início
          </Button>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Página não encontrada"
        description="A página que você procurou não foi encontrada no site da GOOSES."
        path="/404"
        noIndex
      />
      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:py-24">
        <div className="w-48 sm:w-56">
          <MascotFigure variant="idea" />
        </div>
        <span className="mt-2 rounded-full bg-[#FFFBEB] border border-[#FFC800]/50 px-3.5 py-1 text-xs font-extrabold text-[#B45309]">
          Erro 404
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#172033] sm:text-4xl">
          Ops! Esse caminho ainda não existe.
        </h1>
        <p className="mt-3 text-base text-[#52607A]">
          Que tal voltar para a página inicial e explorar educação, consultoria e produtos da
          GOOSES?
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="green" size="md">
            Voltar para o início
          </Button>
          <Button to="/contato" variant="outline" size="md">
            Falar com a GOOSES
          </Button>
        </div>
      </section>
    </>
  );
}
