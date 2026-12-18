import { Link } from 'react-router-dom';
import { Button } from './Button';
import { Card } from './Card';
import { Icon } from './Icon';

export function ServiceCard({ service, mode = 'services' }) {
  if (mode === 'home') {
    return (
      <Card interactive padding="xl" className="flex-col-lg">
        <div className="flex-col-md">
          <header className="flex-between-start">
            <div className="flex-col-xs">
              <h3 className="text-title-lg text-on-surface">{service.name}</h3>
              <p className="text-label-sm text-primary tabular-nums">
                Sample Estimate · {service.priceDisplay}
              </p>
            </div>
            <Icon name={service.icon} size="headline" className="text-primary" />
          </header>

          <p className="text-body-md text-on-surface-variant text-pretty">
            {service.homeSummary}
          </p>

          <ul className="flex-col-sm" style={{ paddingTop: 'var(--gutter-xs)' }}>
            {service.homeDeliverables.map((item) => (
              <li
                key={item}
                className="text-body-md text-on-surface-variant"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--gutter-sm)' }}
              >
                <Icon name="check" className="text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="flex-between pt-md border-t-subtle">
          <Button to="/booking" variant="primary" size="sm">
            <span className="text-label-lg">Book Now</span>
          </Button>
          <Link to="/services" className="text-label-lg muted-link">
            <span>Details</span>
          </Link>
        </footer>
      </Card>
    );
  }

  return (
    <Card interactive padding="xl" className="flex-col-xl">
      <div className="flex-col-lg">
        <header className="flex-between-start">
          <div className="flex-col-xs">
            <span className="text-label-md text-primary">{service.code}</span>
            <h2 className="text-headline-md text-on-surface">{service.name}</h2>
          </div>
          <Icon name={service.icon} size="headline" className="text-primary" />
        </header>

        <p className="text-body-md text-on-surface-variant text-pretty">
          {service.summary}
        </p>

        <div className="flex-col-sm pt-sm border-t-subtle">
          <span className="text-label-md text-on-surface">Key Deliverables</span>
          <ul className="flex-col-sm">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="text-body-md text-on-surface-variant"
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--gutter-sm)' }}
              >
                <Icon name="check" className="text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="flex-between-wrap pt-lg border-t-subtle">
        <div className="flex-col-xs" style={{ gap: 0 }}>
          <span className="text-label-md text-outline">Sample Price</span>
          <span className="text-headline-md text-on-surface tabular-nums">
            {service.priceDisplay}
          </span>
        </div>
        <Button to={`/booking?service=${service.id}`} variant="primary">
          <span className="text-label-lg">Book Now</span>
          <Icon name="arrow_forward" />
        </Button>
      </footer>
    </Card>
  );
}
