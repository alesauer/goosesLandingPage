import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'green' | 'blue' | 'purple' | 'yellow' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps =
  | (SharedProps & { to: string; href?: never } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>)
  | (SharedProps & { href: string; to?: never } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'>)
  | (SharedProps & { to?: never; href?: never } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>);

const variantMap: Record<ButtonVariant, string> = {
  green: 'btn-green',
  blue: 'btn-blue',
  purple: 'btn-purple',
  yellow: 'btn-yellow',
  outline: 'btn-outline',
};

const sizeMap: Record<ButtonSize, string> = {
  sm: 'min-h-[42px] px-4 py-2 text-sm',
  md: 'min-h-[48px] px-6 py-3 text-base',
  lg: 'min-h-[54px] px-7 py-3.5 text-base sm:text-lg',
};

export function Button(props: ButtonProps) {
  const { variant = 'green', size = 'md', fullWidth = false, className, children } = props;

  const classes = cn(
    'btn-tactile',
    variantMap[variant],
    sizeMap[size],
    fullWidth && 'w-full',
    className,
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _cn,
      children: _ch,
      to: _to,
      href,
      target,
      rel,
      ...anchorRest
    } = props;
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    to: _to,
    href: _href,
    type = 'button',
    ...rest
  } = props;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
