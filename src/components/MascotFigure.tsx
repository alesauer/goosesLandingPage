import { motion } from 'motion/react';
import { MASCOT_ASSETS, type MascotVariant } from '@/data/mascot';
import { cn } from '@/utils/cn';

interface MascotFigureProps {
  variant: MascotVariant;
  className?: string;
  imgClassName?: string;
  float?: boolean;
  eager?: boolean;
  speechBubble?: string;
  bubbleAlign?: 'left' | 'right' | 'center';
}

export function MascotFigure({
  variant,
  className,
  imgClassName,
  float = true,
  eager = false,
  speechBubble,
  bubbleAlign = 'center',
}: MascotFigureProps) {
  const asset = MASCOT_ASSETS[variant];

  const alignClasses = {
    left: 'left-2 sm:left-4',
    right: 'right-2 sm:right-4',
    center: 'left-1/2 -translate-x-1/2',
  };

  return (
    <div className={cn('relative inline-flex flex-col items-center justify-center', className)}>
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className={cn(
            'absolute -top-3 z-20 rounded-2xl border-2 border-[#E2E8F0] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#172033] shadow-[0_4px_0_#E2E8F0] whitespace-nowrap',
            alignClasses[bubbleAlign],
          )}
        >
          <span>{speechBubble}</span>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#E2E8F0] bg-white"
          />
        </motion.div>
      )}

      <motion.img
        src={asset.src}
        alt={asset.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : 'auto'}
        width={512}
        height={512}
        animate={float ? { y: [0, -7, 0] } : undefined}
        transition={
          float
            ? {
                duration: 4.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
        className={cn(
          'relative z-10 h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(23,32,51,0.12)] select-none pointer-events-none',
          imgClassName,
        )}
      />
    </div>
  );
}
