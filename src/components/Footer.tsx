import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#E5ECF5] bg-[#F7F9FC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="GOOSES — Página inicial" className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#52607A]">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-3 font-[var(--font-display)] text-sm font-extrabold text-[#238636]">
              “{SITE_CONFIG.slogan}”
            </p>

            {SITE_CONFIG.socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {SITE_CONFIG.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#172033] hover:border-[#58CC02] hover:text-[#238636] transition-colors"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Institucional */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-display)] text-sm font-black uppercase tracking-wider text-[#172033]">
              Institucional
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#52607A]">
              <li>
                <Link to="/" className="hover:text-[#238636] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-[#238636] transition-colors">
                  Sobre a GOOSES
                </Link>
              </li>
              <li>
                <Link to="/conteudos" className="hover:text-[#238636] transition-colors">
                  Conteúdos
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-[#238636] transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecossistema */}
          <div className="lg:col-span-3">
            <h2 className="font-[var(--font-display)] text-sm font-black uppercase tracking-wider text-[#172033]">
              Ecossistema
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#52607A]">
              <li>
                <Link to="/educacao" className="hover:text-[#238636] transition-colors">
                  Educação e Formações
                </Link>
              </li>
              <li>
                <Link to="/consultoria" className="hover:text-[#1899D6] transition-colors">
                  Consultoria em Tecnologia
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="hover:text-[#7C3AED] transition-colors">
                  Produtos SaaS e Software
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-display)] text-sm font-black uppercase tracking-wider text-[#172033]">
              Transparência
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#52607A]">
              <li>
                <Link to="/privacidade" className="hover:text-[#238636] transition-colors">
                  Política de privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos" className="hover:text-[#238636] transition-colors">
                  Termos de uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t-2 border-[#E5ECF5] pt-6 text-center text-xs font-semibold text-[#52607A] sm:flex-row sm:text-left">
          <p>© {currentYear} GOOSES. Todos os direitos reservados.</p>
          <p>Educação · Consultoria · Produtos Tecnológicos</p>
        </div>
      </div>
    </footer>
  );
}
