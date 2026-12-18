import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { PaidBadge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { getBooking } from '../services/api';

export function BookingConfirmed() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const bookingId = searchParams.get('bookingId') || '';
  const stateBooking =
    location.state?.booking &&
    location.state.booking.id === bookingId &&
    location.state.booking.paymentStatus === 'paid'
      ? location.state.booking
      : null;

  const [booking, setBooking] = useState(stateBooking);
  const [isLoading, setIsLoading] = useState(Boolean(bookingId && !stateBooking));
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    document.title = 'Booking Confirmed — MyPortfolio';
  }, []);

  useEffect(() => {
    if (!bookingId) {
      setIsLoading(false);
      setErrorMessage(
        'No verified booking reference was provided. Please complete a booking and payment first.'
      );
      return undefined;
    }

    let cancelled = false;
    setIsLoading(!stateBooking);
    setErrorMessage('');

    getBooking(bookingId)
      .then((res) => {
        if (cancelled) return;
        const loaded = res.booking;
        if (loaded.paymentStatus !== 'paid') {
          setBooking(null);
          setErrorMessage(
            'Payment for this booking has not been verified yet. Please complete payment to confirm your slot.'
          );
          return;
        }
        setBooking(loaded);
      })
      .catch((error) => {
        if (cancelled) return;
        if (!stateBooking) {
          setErrorMessage(
            error.message || 'Unable to verify your booking confirmation from the server.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [bookingId]);

  if (isLoading) {
    return (
      <div className="page-shell page-shell--centered">
        <main className="container-confirmed">
          <Card padding="confirmed">
            <h1 className="text-headline-lg text-on-surface">
              Verifying Confirmation...
            </h1>
            <p className="text-body-md text-on-surface-variant">
              Checking your verified payment status with the server.
            </p>
          </Card>
        </main>
      </div>
    );
  }

  if (errorMessage || !booking || booking.paymentStatus !== 'paid') {
    return (
      <div className="page-shell page-shell--centered">
        <main className="container-confirmed">
          <Card padding="confirmed">
            <div className="alert-error" style={{ width: '100%', textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-md)' }}>
                <Icon name="error" size="lg" className="alert-error__icon" />
                <div className="flex-col-xs">
                  <h1 className="text-title-md alert-error__text">
                    Booking Not Confirmed
                  </h1>
                  <p className="text-body-md alert-error__text">
                    {errorMessage || 'Payment has not been verified for this booking.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-wrap-md" style={{ justifyContent: 'center' }}>
              {bookingId ? (
                <Button
                  to={`/payment?bookingId=${encodeURIComponent(bookingId)}`}
                  variant="primary"
                  size="wide"
                >
                  <span className="text-label-lg">Return to Payment</span>
                </Button>
              ) : (
                <Button to="/booking" variant="primary" size="wide">
                  <span className="text-label-lg">Book a Service</span>
                </Button>
              )}
              <Button to="/" variant="secondary">
                <span className="text-label-lg">Back to Home</span>
              </Button>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  const formattedAmount = `₹${Number(booking.amount).toLocaleString('en-IN')}`;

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
                {booking.bookingReference}
              </dd>
            </div>
            <div className="summary-row">
              <dt className="text-label-md text-outline">Selected Service</dt>
              <dd id="conf-service" className="text-title-md text-on-surface">
                {booking.serviceName}
              </dd>
            </div>
            <div className="summary-row">
              <dt className="text-label-md text-outline">Date &amp; Time</dt>
              <dd id="conf-datetime" className="text-body-md text-on-surface tabular-nums">
                {booking.bookingDate} · {booking.preferredTime}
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
