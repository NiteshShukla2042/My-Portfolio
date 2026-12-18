export function FormField({
  label,
  error,
  errorId,
  children,
  className = '',
}) {
  return (
    <label className={`form-field ${className}`.trim()}>
      <span className="text-label-md form-label">{label}</span>
      {children}
      {error ? (
        <span id={errorId} role="alert" className="text-label-md form-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}
