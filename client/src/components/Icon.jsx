export function Icon({ name, className = '', size = 'md' }) {
  const sizeClass =
    size === 'lg'
      ? 'icon--lg'
      : size === 'headline'
        ? 'icon--headline'
        : size === 'hero'
          ? 'icon--hero'
          : 'icon--md';

  return (
    <span
      className={`material-symbols-outlined ${sizeClass} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
