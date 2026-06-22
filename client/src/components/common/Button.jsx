import { Link } from 'react-router-dom';

// Variants: primary (bronze), dark (charcoal), outline, ghost.
const variants = {
  primary:
    'bg-bronze text-soft-white border border-bronze hover:bg-bronze-dark hover:border-bronze-dark',
  dark:
    'bg-charcoal text-soft-white border border-charcoal hover:bg-black',
  outline:
    'bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-soft-white',
  ghost:
    'bg-transparent text-charcoal border border-sand hover:border-charcoal',
};

const sizes = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-xs',
  lg: 'px-9 py-4 text-xs',
};

function classes({ variant = 'primary', size = 'md', full, className = '' }) {
  return [
    'inline-flex items-center justify-center gap-2 font-medium uppercase tracking-wide',
    'transition-colors duration-300 ease-soft-out select-none',
    'disabled:opacity-50 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    full ? 'w-full' : '',
    className,
  ].join(' ');
}

export default function Button({
  as,
  to,
  href,
  variant,
  size,
  full,
  className,
  children,
  ...rest
}) {
  const cls = classes({ variant, size, full, className });
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  const Tag = as || 'button';
  return <Tag className={cls} {...rest}>{children}</Tag>;
}
