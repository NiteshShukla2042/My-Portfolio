export function Card({
  as: Component = 'article',
  interactive = false,
  padding = 'xl',
  className = '',
  children,
  ...props
}) {
  const padClass =
    padding === 'lg'
      ? 'card--pad-lg'
      : padding === 'confirmed'
        ? 'card--pad-confirmed'
        : 'card--pad-xl';

  const classes = `card ${interactive ? 'card--interactive' : ''} ${padClass} ${className}`.trim();

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
