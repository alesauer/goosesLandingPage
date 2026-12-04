import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
  Cloud,
  Wrench,
} from 'lucide-react';
import { Button } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';

const ECOSYSTEM_STRIP = [
  { label: 'Programação', to: '/educacao', icon: Code2, color: 'text-[#238636]' },
  { label: 'Inteligência Artificial', to: '/educacao', icon: BrainCircuit, color: 'text-[#7C3AED]' },
  { label: 'DevOps & Cloud', to: '/consultoria', icon: Cloud, color: 'text-[#1899D6]' },
  { label: 'Consultoria Tech', to: '/consultoria', icon: Wrench, color: 'text-[#1899D6]' },
  { label: 'Produtos SaaS', to: '/produtos', icon: Layers, color: 'text-[#7C3AED]' },
  { label: 'Formações Práticas', to: '/educacao', icon: GraduationCap, color: 'text-[#238636]' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
      {/* Subtle decorative geometric shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C2FCE3]/45 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 h-64 w-64 rounded-full bg-[#1CB0F6]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mascot Visual Composition — first on mobile for joyful instant identity, right on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto flex max-w-[340px] items-center justify-center sm:max-w-[440px] lg:max-w-[500px]">
              {/* Soft rounded stage */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#EDFEF6] via-[#C2FCE3]/55 to-[#EBF8FF] border-2 border-[#C2FCE3]"
              />

              {/* Floating tech badges interacting visually with the mascot */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="absolute top-3 left-0 sm:top-6 sm:-left-4 z-20 flex items-center gap-2 rounded-2xl border-2 border-[#58CC02]/30 bg-white px-3 py-2 shadow-[0_4px_0_#E2E8F0]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EDFEF6] text-[#238636]">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="font-[var(--font-display)] text-xs sm:text-sm font-extrabold text-[#172033]">
                  Programação
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 }}
                className="absolute top-12 right-0 sm:top-16 sm:-right-4 z-20 flex items-center gap-2 rounded-2xl border-2 border-[#8B5CF6]/30 bg-white px-3 py-2 shadow-[0_4px_0_#E2E8F0]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#7C3AED]">
                  <BrainCircuit className="h-4 w-4" />
                </span>
                <span className="font-[var(--font-display)] text-xs sm:text-sm font-extrabold text-[#172033]">
                  IA Aplicada
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.4 }}
                className="absolute bottom-6 left-1 sm:bottom-10 sm:-left-2 z-20 flex items-center gap-2 rounded-2xl border-2 border-[#1CB0F6]/30 bg-white px-3 py-2 shadow-[0_4px_0_#E2E8F0]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EBF8FF] text-[#1899D6]">
                  <Cpu className="h-4 w-4" />
                </span>
                <span className="font-[var(--font-display)] text-xs sm:text-sm font-extrabold text-[#172033]">
                  Tecnologia
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="absolute bottom-3 right-2 sm:bottom-6 sm:right-0 z-20 hidden xs:flex sm:flex items-center gap-2 rounded-2xl border-2 border-[#FFC800]/45 bg-white px-3 py-2 shadow-[0_4px_0_#E2E8F0]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="font-[var(--font-display)] text-xs sm:text-sm font-extrabold text-[#172033]">
                  Inovação
                </span>
              </motion.div>

              <div className="relative z-10 w-[260px] sm:w-[340px] lg:w-[390px] py-4">
                <MascotFigure variant="hero" eager />
              </div>
            </div>
          </div>

          {/* Hero Copy & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#58CC02]/30 bg-[#EDFEF6] px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#238636]">
                <GraduationCap className="h-4 w-4" />
                Ecossistema de educação e soluções tecnológicas
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-5 text-[2rem] leading-[1.12] font-black text-[#172033] sm:text-5xl lg:text-[3.35rem]"
            >
              Conhecimento para{' '}
              <span className="relative inline-block text-[#58CC02]">
                aprender.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  className="absolute -bottom-1 left-0 w-full h-3 text-[#C2FCE3]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 9C55 2 165 2 217 9"
                    stroke="#58CC02"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.35"
                  />
                </svg>
              </span>{' '}
              Tecnologia para{' '}
              <span className="text-[#1CB0F6]">transformar.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#52607A] sm:text-lg lg:mx-0"
            >
              Aprenda novas habilidades, descubra soluções e transforme ideias em tecnologia. A
              GOOSES conecta educação, inovação e desenvolvimento para criar novas possibilidades.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Button to="/educacao" variant="green" size="lg" className="w-full sm:w-auto">
                Quero aprender
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                href="#tres-caminhos"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Conheça nossas soluções
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Playful tactile navigation strip inspired by interactive discovery bars */}
      <div className="mt-12 border-y-2 border-[#E5ECF5] bg-[#F7F9FC]/80 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {ECOSYSTEM_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#E2E8F0] bg-white px-3.5 py-2 text-xs sm:text-sm font-extrabold font-[var(--font-display)] text-[#172033] shadow-[0_3px_0_#E2E8F0] transition-all hover:-translate-y-0.5 hover:border-[#58CC02] active:translate-y-0.5"
                >
                  <Icon className={`h-4 w-4 ${item.color}`} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
