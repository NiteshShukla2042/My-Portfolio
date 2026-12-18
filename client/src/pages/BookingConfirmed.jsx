import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PaidBadge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';

export function BookingConfirmed() {
  const [searchParams] = useSearchParams();

  const refCode = searchParams.get('ref') || 'MP-2026-8419';
  const serviceName = searchParams.get('service') || 'Web Development';
  const dateStr = searchParams.get('date') || '2026-12-22';
  const timeStr = searchParams.get('time') || '10:00 AM IST';
  const rawAmount = searchParams.get('amount') || '15000';
  const formattedAmount = `₹${Number(rawAmount).toLocaleString('en-IN')}`;

  useEffect(() => {
    document.title = 'Booking Confirmed — MyPortfolio';
  }, []);

  return (
    <div className="page-shell page-shell--centered">
      <main className="container-confirmed">
        <Card padding="confirmed">
          <div className="success-ring">
            <Icon name="check_circle" size="hero" className="text-success" />
          </div>

          <header className="flex-col-xs">
            <h1 className="text-headline-lg text-on-surface">
              Booking Confirmed!
            </h1>
            <p className="text-body-md text-on-surface-variant text-pretty">
              Thank you for booking with MyPortfolio. Your payment signature has been verified and your slot is reserved.
            </p>
          </header>

          <dl className="summary-list summary-panel">
            <div className="summary-row">
              <dt className="text-label-md text-outline">Booking Reference</dt>
              <dd id="conf-ref" className="text-label-sm text-primary tabular-nums">
                {refCode}
              </dd>
            </div>
            <div className="summary-row">
              <dt className="text-label-md text-outline">Selected Service</dt>
              <dd id="conf-service" className="text-title-md text-on-surface">
                {serviceName}
              </dd>
            </div>
            <div className="summary-row">
              <dt className="text-label-md text-outline">Date &amp; Time</dt>
              <dd id="conf-datetime" className="text-body-md text-on-surface tabular-nums">
                {dateStr} · {timeStr}
              </dd>
            </div>
            <div className="summary-row">
              <dt className="text-label-md text-outline">Payment Status</dt>
              <dd>
                <PaidBadge />
              </dd>
            </div>
            <div className="summary-row summary-row--last">
              <dt className="text-label-md text-outline">Amount Paid</dt>
              <dd id="conf-amount" className="text-title-lg text-primary tabular-nums">
                {formattedAmount}
              </dd>
            </div>
          </dl>

          <Button to="/" variant="primary" size="wide">
            <span className="text-label-lg">Back to Home</span>
          </Button>
        </Card>
      </main>
    </div>
  );
}
