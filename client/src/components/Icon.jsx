export function Icon({ name, className = '', size = 'md' }) {
  const sizeClass =
    size === 'lg'
      ? 'text-title-lg'
      : size === 'headline'
        ? 'text-headline-md'
        : size === 'hero'
          ? 'text-headline-lg'
          : 'text-title-md';

  return (
    <span
      className={`material-symbols-outlined ${sizeClass} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
