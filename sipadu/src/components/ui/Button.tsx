import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const variantClasses: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 focus-visible:ring-navy-900',
  secondary: 'bg-brand-50 text-navy-900 hover:bg-blue-100 focus-visible:ring-brand-500',
  outline: 'border border-line text-navy-900 bg-white hover:bg-slate-50 focus-visible:ring-navy-900',
  ghost: 'text-navy-900 hover:bg-slate-100 focus-visible:ring-navy-900',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-600',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };

type LinkProps = CommonProps & { to: string; href?: undefined; onClick?: () => void; type?: undefined; disabled?: boolean };
type AnchorProps = CommonProps & { href: string; to?: undefined; onClick?: () => void; type?: undefined; disabled?: boolean };

export type Props = ButtonProps | LinkProps | AnchorProps;

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  icon,
  children,
  className = '',
  ...props
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';
  const cls = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  if ('to' in props && props.to) {
    const { to, ...rest } = props as LinkProps;
    return (
      <Link to={to} className={cls} {...rest}>
        {icon}
        {children}
      </Link>
    );
  }
  if ('href' in props && props.href) {
    const { href, ...rest } = props as AnchorProps;
    return (
      <a href={href} className={cls} {...rest}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...(props as ButtonProps)}>
      {icon}
      {children}
    </button>
  );
}
