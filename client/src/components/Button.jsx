import { Link } from 'react-router-dom';

export function Button({
  children,
  variant = 'primary',
  size = 'default',
  to,
  href,
  external = false,
  className = '',
  type = 'button',
  ...props
}) {
  const variantClass =
    variant === 'secondary'
      ? 'btn--secondary'
      : variant === 'secondary-surface'
        ? 'btn--secondary-surface'
        : variant === 'secondary-compact'
          ? 'btn--secondary-compact'
          : variant === 'danger-outline'
            ? 'btn--danger-outline'
            : variant === 'ghost'
              ? 'btn--ghost'
              : variant === 'icon'
                ? 'btn--icon'
                : 'btn--primary';

  const sizeClass =
    size === 'sm'
      ? 'btn--primary-sm'
      : size === 'compact'
        ? 'btn--primary-compact'
        : size === 'wide'
          ? 'btn--primary-wide'
          : size === 'block'
            ? 'btn--primary-block'
            : '';

  const classes = `btn ${variantClass} ${sizeClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
