import { CheckCircle2, ExternalLink, Users } from 'lucide-react';
import { Button, type ButtonVariant } from '@/components/Button';
import type { ProductItem, ProductStatus } from '@/data/products';

const STATUS_BADGE: Record<ProductStatus, string> = {
  Disponível: 'bg-white/95 text-[#238636] border-[#58CC02]/35',
  'Em desenvolvimento': 'bg-[#FFFBEB]/95 text-[#B45309] border-[#FFC800]/55',
  'Em breve': 'bg-[#F3EEFF]/95 text-[#6D28D9] border-[#8B5CF6]/35',
};

const ACCENT_THEME: Record<
  ProductItem['accent'],
  {
    border: string;
    headerGradient: string;
    categoryBg: string;
    checkColor: string;
    buttonVariant: ButtonVariant;
  }
> = {
  green: {
    border: 'border-[#58CC02]/35',
    headerGradient: 'bg-gradient-to-b from-[#EDFEF6] via-[#C2FCE3]/45 to-white',
    categoryBg: 'bg-white/95 text-[#238636] border border-[#58CC02]/25',
    checkColor: 'text-[#58CC02]',
    buttonVariant: 'green',
  },
  yellow: {
    border: 'border-[#FFC800]/50',
    headerGradient: 'bg-gradient-to-b from-[#FFFBEB] via-[#FEF3C7]/60 to-white',
    categoryBg: 'bg-white/95 text-[#B45309] border border-[#FFC800]/45',
    checkColor: 'text-[#E0A800]',
    buttonVariant: 'yellow',
  },
  purple: {
    border: 'border-[#8B5CF6]/35',
    headerGradient: 'bg-gradient-to-b from-[#F3EEFF] via-[#E9DDFF]/55 to-white',
    categoryBg: 'bg-white/95 text-[#6D28D9] border border-[#8B5CF6]/25',
    checkColor: 'text-[#8B5CF6]',
    buttonVariant: 'purple',
  },
  blue: {
    border: 'border-[#1CB0F6]/35',
    headerGradient: 'bg-gradient-to-b from-[#EBF8FF] via-[#D7F2FF]/55 to-white',
    categoryBg: 'bg-white/95 text-[#0E7490] border border-[#1CB0F6]/25',
    checkColor: 'text-[#1CB0F6]',
    buttonVariant: 'blue',
  },
  teal: {
    border: 'border-[#2DD4BF]/45',
    headerGradient: 'bg-gradient-to-b from-[#ECFEFF] via-[#CCFBF1]/55 to-white',
    categoryBg: 'bg-white/95 text-[#0F766E] border border-[#2DD4BF]/40',
    checkColor: 'text-[#0D9488]',
    buttonVariant: 'green',
  },
};

interface ProductCardProps {
  product: ProductItem;
  actionTo?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function ProductCard({
  product,
  actionTo,
  actionHref,
  onActionClick,
}: ProductCardProps) {
  const theme = ACCENT_THEME[product.accent];

  return (
    <article
      className={`card-soft card-soft-hover flex w-full flex-col overflow-hidden ${theme.border}`}
    >
      {/* Top visual showcase stage */}
      <div className={`relative ${theme.headerGradient} px-6 pt-5 pb-4`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-extrabold shadow-xs ${theme.categoryBg}`}
          >
            {product.category}
          </span>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-extrabold shadow-xs ${STATUS_BADGE[product.status]}`}
          >
            {product.status}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-center">
          <img
            src={product.imageSrc}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            width={1024}
            height={1024}
            className="h-40 w-auto sm:h-44 lg:h-[184px] object-contain drop-shadow-[0_12px_18px_rgba(23,32,51,0.10)] select-none pointer-events-none"
          />
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-6 pt-3 sm:p-7 sm:pt-3">
        <div>
          <h3 className="text-2xl font-black text-[#172033]">{product.name}</h3>
          <p className="mt-0.5 font-[var(--font-display)] text-sm font-extrabold text-[#52607A]">
            {product.tagline}
          </p>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52607A]">
            {product.description}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#F7F9FC] px-3 py-1.5 text-xs font-bold text-[#172033]">
            <Users className="h-3.5 w-3.5 text-[#52607A]" />
            {product.targetAudience}
          </div>

          <ul className="mt-4 space-y-2 text-left">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm font-semibold text-[#172033]"
              >
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${theme.checkColor}`} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-[#F1F5F9] pt-5">
          <Button
            href={product.learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant={theme.buttonVariant}
            size="sm"
          >
            Saiba mais
            <ExternalLink className="h-4 w-4" />
          </Button>
          {actionTo ? (
            <Button to={actionTo} variant="outline" size="sm">
              {product.actionLabel || 'Solicitar contato'}
            </Button>
          ) : (
            <Button href={actionHref || '#'} variant="outline" size="sm" onClick={onActionClick}>
              {product.actionLabel || 'Solicitar informações'}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
