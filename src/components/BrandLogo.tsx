import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className, size = 'md' }: BrandLogoProps) {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'relative inline-flex items-center justify-center rounded-2xl bg-[#58CC02] shadow-[0_3px_0_#46A302] shrink-0',
          iconSizes[size],
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="h-[82%] w-[82%]" fill="none">
          <circle cx="32" cy="35" r="19" fill="#FFFFFF" />
          <path
            d="M27 13C29 8 35 8 36 14.5C39.5 11.5 43.5 15 40 20H26C22.5 16 24.5 12 27 13Z"
            fill="#FFFFFF"
          />
          <circle cx="24.5" cy="31.5" r="6.8" fill="#C2FCE3" stroke="#238636" strokeWidth="3" />
          <circle cx="39.5" cy="31.5" r="6.8" fill="#C2FCE3" stroke="#238636" strokeWidth="3" />
          <line x1="31.3" y1="31.5" x2="32.7" y2="31.5" stroke="#238636" strokeWidth="3" />
          <circle cx="25" cy="31.5" r="2.7" fill="#172033" />
          <circle cx="40" cy="31.5" r="2.7" fill="#172033" />
          <circle cx="26.1" cy="30.3" r="1" fill="#FFFFFF" />
          <circle cx="41.1" cy="30.3" r="1" fill="#FFFFFF" />
          <path
            d="M23.5 40.5C23.5 38.3 27.3 37.2 32 37.2C36.7 37.2 40.5 38.3 40.5 40.5C40.5 43.7 36.7 45.8 32 45.8C27.3 45.8 23.5 43.7 23.5 40.5Z"
            fill="#FF9F1C"
          />
          <path
            d="M26.5 41.5C28.8 43 35.2 43 37.5 41.5"
            stroke="#D97706"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          'font-[var(--font-display)] font-black tracking-tight text-[#172033]',
          textSizes[size],
        )}
      >
        GOO<span className="text-[#58CC02]">SES</span>
      </span>
    </span>
  );
}
