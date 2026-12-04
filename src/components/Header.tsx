import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/Button';
import { NAV_ITEMS } from '@/config/site';
import { cn } from '@/utils/cn';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200',
        scrolled ? 'border-b-2 border-[#E5ECF5] shadow-sm' : 'border-b-2 border-transparent',
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="GOOSES — Ir para a página inicial"
          className="inline-flex items-center focus-visible:outline-offset-4"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3.5 py-2 text-[15px] font-extrabold font-[var(--font-display)] transition-colors',
                  isActive
                    ? 'bg-[#EDFEF6] text-[#238636]'
                    : 'text-[#52607A] hover:bg-[#F7F9FC] hover:text-[#172033]',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button to="/contato" variant="green" size="sm">
            <MessageCircle className="h-4 w-4" />
            Vamos conversar
          </Button>
        </div>

        {/* Mobile compact actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button to="/contato" variant="green" size="sm" className="px-3.5 text-xs sm:text-sm">
            Conversar
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#E2E8F0] bg-white text-[#172033] shadow-[0_3px_0_#E2E8F0] active:translate-y-[2px] active:shadow-none"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile accessible full-height drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[72px] z-40 bg-[#172033]/35 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Menu mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-x-0 top-[72px] z-50 max-h-[calc(100dvh-72px)] overflow-y-auto border-b-2 border-[#E2E8F0] bg-white px-4 pt-4 pb-6 shadow-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-[50px] items-center justify-between rounded-2xl px-4 text-base font-extrabold font-[var(--font-display)] transition-colors',
                          isActive
                            ? 'bg-[#EDFEF6] text-[#238636] border-2 border-[#58CC02]/30'
                            : 'text-[#172033] hover:bg-[#F7F9FC]',
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t-2 border-[#F1F5F9] pt-5">
                <Button to="/contato" variant="green" size="md" fullWidth>
                  <MessageCircle className="h-4 w-4" />
                  Vamos conversar
                </Button>
                <p className="mt-3 text-center text-xs font-semibold text-[#52607A]">
                  Conhecimento para aprender. Tecnologia para transformar.
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
