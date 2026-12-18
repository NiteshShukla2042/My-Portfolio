export function AvailabilityBadge({ text = 'Available for Freelance Projects' }) {
  return (
    <span role="status" className="badge-availability">
      <span className="badge-availability__dot" aria-hidden="true" />
      <span className="text-label-md text-on-surface">{text}</span>
    </span>
  );
}

export function TechBadge({ label }) {
  return (
    <span className="badge-tech">
      <span className="text-label-sm">{label}</span>
    </span>
  );
}

export function PaidBadge({ label = 'Paid' }) {
  return (
    <span className="badge-paid">
      <span className="badge-paid__dot" aria-hidden="true" />
      <span className="text-label-md">{label}</span>
    </span>
  );
}
