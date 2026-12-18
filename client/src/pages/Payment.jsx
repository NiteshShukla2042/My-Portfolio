import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { FocusedLayout } from '../layouts/FocusedLayout';

export function Payment() {
  const [searchParams] = useSearchParams();

  const customerName = searchParams.get('name') || 'Aarav Mehta';
  const serviceName = searchParams.get('service') || 'Web Development';
  const bookingDate = searchParams.get('date') || '2026-12-22';
  const preferredTime = searchParams.get('time') || '10:00 AM IST';
  const rawAmount = searchParams.get('amount') || '15000';
  const formattedAmount = `₹${Number(rawAmount).toLocaleString('en-IN')}`;

  const [modalOpen, setModalOpen] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [statusBadge, setStatusBadge] = useState('Awaiting Payment');
  const [bannerState, setBannerState] = useState(null);

  useEffect(() => {
    document.title = 'Payment Summary — MyPortfolio';
  }, []);

  function openCheckout() {
    setBannerState(null);
    setIsCreatingOrder(true);
    setTimeout(() => {
      setIsCreatingOrder(false);
      setModalOpen(true);
    }, 300);
  }

  function showFailure(title, message, badge = 'Payment Unverified') {
    setModalOpen(false);
    setStatusBadge(badge);
    setBannerState({ title, message });
  }

  return (
    <FocusedLayout>
      <section className="container-narrow section-page-py section-stack-xl">
        <header className="flex-col-xs">
          <span className="text-label-md text-primary">
            Razorpay Checkout Integration
          </span>
          <h1 className="text-headline-lg text-on-surface">
            Review &amp; Complete Payment
          </h1>
          <p className="text-body-md text-on-surface-variant max-w-prose">
            Verify your booking summary below. Clicking Pay Now requests a server-side order from the Node.js backend and launches Razorpay Checkout.
          </p>
        </header>

        {/* Payment Status Alert Area (Error / Cancelled / Pending Integration) */}
        {bannerState ? (
          <div id="payment-status-banner" role="alert" className="alert-error">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-md)' }}>
              <Icon name="error" size="lg" className="alert-error__icon" />
              <div className="flex-col-xs">
                <h2 id="status-title" className="text-title-md alert-error__text">
                  {bannerState.title}
                </h2>
                <p id="status-message" className="text-body-md alert-error__text">
                  {bannerState.message}
                </p>
              </div>
            </div>
            <button
              id="retry-payment-btn"
              type="button"
              onClick={openCheckout}
              className="alert-error__btn text-label-lg"
            >
              Retry Payment
            </button>
          </div>
        ) : null}

        <div className="grid-12-md grid-12-md--xl">
          {/* Booking & Customer Summary */}
          <Card padding="xl" className="col-md-7 flex-col-lg">
            <h2 className="text-title-lg text-on-surface">Booking Details</h2>

            <dl className="summary-list">
              <div className="summary-row">
                <dt className="text-label-md text-outline">Customer Name</dt>
                <dd id="pay-name" className="text-body-md text-on-surface" style={{ textAlign: 'right' }}>
                  {customerName}
                </dd>
              </div>
              <div className="summary-row">
                <dt className="text-label-md text-outline">Selected Service</dt>
                <dd id="pay-service" className="text-title-md text-on-surface" style={{ textAlign: 'right' }}>
                  {serviceName}
                </dd>
              </div>
              <div className="summary-row">
                <dt className="text-label-md text-outline">Booking Date</dt>
                <dd id="pay-date" className="text-body-md text-on-surface tabular-nums" style={{ textAlign: 'right' }}>
                  {bookingDate}
                </dd>
              </div>
              <div className="summary-row">
                <dt className="text-label-md text-outline">Preferred Time</dt>
                <dd id="pay-time" className="text-body-md text-on-surface" style={{ textAlign: 'right' }}>
                  {preferredTime}
                </dd>
              </div>
              <div className="summary-row summary-row--last">
                <dt className="text-label-md text-outline">Payment Status</dt>
                <dd id="pay-status-badge" className="text-label-md text-primary">
                  {statusBadge}
                </dd>
              </div>
            </dl>
          </Card>

          {/* Razorpay Checkout Action Card */}
          <Card as="aside" padding="xl" className="col-md-5 flex-col-lg">
            <div className="flex-col-xs pb-md border-b-subtle">
              <span className="text-label-md text-outline">Total Payable Amount</span>
              <span id="pay-amount" className="text-headline-md text-primary tabular-nums">
                {formattedAmount}
              </span>
            </div>

            <Button
              id="pay-now-btn"
              variant="primary"
              size="block"
              disabled={isCreatingOrder}
              onClick={openCheckout}
            >
              <Icon name="lock" />
              <span id="pay-btn-label" className="text-label-lg">
                {isCreatingOrder
                  ? 'Preparing Razorpay Checkout UI...'
                  : 'Pay Now with Razorpay'}
              </span>
            </Button>

            <div className="flex-col-sm" style={{ paddingTop: 'var(--gutter-xs)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-sm)' }}>
                <Icon name="verified_user" className="text-primary" />
                <p className="text-label-md text-on-surface-variant">
                  Secured by Razorpay. Payment signatures are verified on the Node.js backend before confirming your booking in MongoDB.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Razorpay Checkout Interactive UI Overlay */}
      {modalOpen ? (
        <div
          id="razorpay-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rzp-modal-title"
          className="modal-backdrop"
        >
          <div className="modal-dialog">
            <header className="flex-between-start pb-md border-b-subtle">
              <div className="flex-col-xs">
                <span className="text-label-md text-primary">Razorpay Test Mode</span>
                <h2 id="rzp-modal-title" className="text-title-lg text-on-surface">
                  MyPortfolio Checkout
                </h2>
              </div>
              <button
                id="rzp-cancel-x"
                type="button"
                aria-label="Close Razorpay Checkout"
                onClick={() =>
                  showFailure(
                    'Payment Cancelled',
                    'Checkout was closed before completing payment. Your booking remains unpaid until you retry.'
                  )
                }
                className="modal-close-btn"
              >
                <Icon name="close" size="lg" />
              </button>
            </header>

            <div className="channel-card flex-between" style={{ alignItems: 'baseline' }}>
              <span className="text-label-md text-on-surface-variant">Order Amount</span>
              <span id="rzp-modal-amount" className="text-title-lg text-primary tabular-nums">
                {formattedAmount}
              </span>
            </div>

            <p className="text-body-md text-on-surface-variant">
              Frontend UI preview only: Razorpay order creation and signature verification will be connected in the backend integration phase.
            </p>

            <div className="flex-col-sm">
              <Button
                id="rzp-pending-btn"
                variant="primary"
                style={{ width: '100%' }}
                onClick={() =>
                  showFailure(
                    'Backend Integration Required',
                    'Live Razorpay order creation and signature verification are not connected yet. Your booking has not been charged or confirmed.',
                    'Awaiting Backend'
                  )
                }
              >
                <span className="text-label-lg">Razorpay Order Pending Backend</span>
              </Button>
              <Button
                id="rzp-fail-btn"
                variant="danger-outline"
                onClick={() =>
                  showFailure(
                    'Payment Failed',
                    'The Razorpay transaction failed or signature verification did not succeed. Your booking is not marked as paid.'
                  )
                }
              >
                <span className="text-label-lg">Simulate Payment Failure</span>
              </Button>
              <Button
                id="rzp-cancel-btn"
                variant="ghost"
                onClick={() =>
                  showFailure(
                    'Payment Cancelled',
                    'Checkout was closed before completing payment. Your booking remains unpaid until you retry.'
                  )
                }
              >
                <span className="text-label-lg">Cancel Checkout</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </FocusedLayout>
  );
}
