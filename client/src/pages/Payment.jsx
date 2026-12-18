import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { FocusedLayout } from '../layouts/FocusedLayout';
import {
  createPaymentOrder,
  getBooking,
  reportPaymentFailure,
  verifyPayment,
} from '../services/api';
import { loadRazorpayCheckout } from '../services/razorpay';

function formatStatusLabel(status) {
  if (status === 'paid') return 'Paid';
  if (status === 'failed') return 'Payment Failed';
  return 'Awaiting Payment';
}

export function Payment() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const bookingId = searchParams.get('bookingId') || '';
  const initialBooking =
    location.state?.booking && location.state.booking.id === bookingId
      ? location.state.booking
      : null;

  const [booking, setBooking] = useState(initialBooking);
  const [isLoadingBooking, setIsLoadingBooking] = useState(
    Boolean(bookingId && !initialBooking)
  );
  const [loadError, setLoadError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingLabel, setProcessingLabel] = useState('Pay Now with Razorpay');
  const [statusBadge, setStatusBadge] = useState(
    initialBooking ? formatStatusLabel(initialBooking.paymentStatus) : 'Awaiting Payment'
  );
  const [bannerState, setBannerState] = useState(null);

  const checkoutHandledRef = useRef(false);

  useEffect(() => {
    document.title = 'Payment Summary — MyPortfolio';
  }, []);

  useEffect(() => {
    if (!bookingId) {
      setIsLoadingBooking(false);
      setLoadError('No active booking was found. Please submit the booking form first.');
      return undefined;
    }

    let cancelled = false;
    setIsLoadingBooking(!initialBooking);
    setLoadError('');

    getBooking(bookingId)
      .then((res) => {
        if (cancelled) return;
        const loaded = res.booking;
        setBooking(loaded);
        setStatusBadge(formatStatusLabel(loaded.paymentStatus));

        if (loaded.paymentStatus === 'paid') {
          navigate(`/booking-success?bookingId=${encodeURIComponent(loaded.id)}`, {
            replace: true,
            state: { booking: loaded },
          });
        }
      })
      .catch((error) => {
        if (cancelled) return;
        if (!initialBooking) {
          setLoadError(
            error.message || 'Unable to load booking details from the server.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingBooking(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [bookingId, navigate]);

  async function recordFailureSafely(reason, orderId) {
    if (!booking?.id) return;
    try {
      await reportPaymentFailure({
        bookingId: booking.id,
        reason,
        orderId,
      });
    } catch {
      // Failure logging is best-effort; UI still reflects failure cleanly.
    }
  }

  async function handlePayNow() {
    if (isProcessing || !booking?.id) {
      return;
    }

    setBannerState(null);
    setIsProcessing(true);
    setProcessingLabel('Creating Razorpay Order...');
    checkoutHandledRef.current = false;

    try {
      const orderResponse = await createPaymentOrder(booking.id);
      const { keyId, order, booking: updatedBooking } = orderResponse;
      setBooking(updatedBooking);
      setStatusBadge('Awaiting Payment');

      setProcessingLabel('Loading Razorpay Checkout...');
      const RazorpayCheckout = await loadRazorpayCheckout();

      const options = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'MyPortfolio',
        description: `${updatedBooking.serviceName} (${updatedBooking.bookingReference})`,
        order_id: order.id,
        prefill: {
          name: updatedBooking.fullName,
          email: updatedBooking.email,
          contact: updatedBooking.phone,
        },
        notes: {
          bookingId: updatedBooking.id,
          bookingReference: updatedBooking.bookingReference,
        },
        theme: {
          color: '#ebbf82',
        },
        modal: {
          ondismiss: async () => {
            if (checkoutHandledRef.current) {
              return;
            }
            checkoutHandledRef.current = true;
            await recordFailureSafely(
              'Checkout was closed before completing payment.',
              order.id
            );
            setStatusBadge('Payment Cancelled');
            setBannerState({
              title: 'Payment Cancelled',
              message:
                'Checkout was closed before completing payment. Your booking remains unpaid until you retry.',
            });
            setIsProcessing(false);
            setProcessingLabel('Pay Now with Razorpay');
          },
        },
        handler: async (razorpayResponse) => {
          checkoutHandledRef.current = true;
          setProcessingLabel('Verifying Payment Signature...');

          try {
            const verifyResponse = await verifyPayment({
              bookingId: updatedBooking.id,
              razorpay_order_id: razorpayResponse.razorpay_order_id,
              razorpay_payment_id: razorpayResponse.razorpay_payment_id,
              razorpay_signature: razorpayResponse.razorpay_signature,
            });

            if (verifyResponse.booking?.paymentStatus === 'paid') {
              navigate(
                `/booking-success?bookingId=${encodeURIComponent(verifyResponse.booking.id)}`,
                {
                  replace: true,
                  state: { booking: verifyResponse.booking },
                }
              );
              return;
            }

            setStatusBadge('Payment Unverified');
            setBannerState({
              title: 'Payment Verification Incomplete',
              message:
                'Your payment could not be confirmed by the server. Your booking is not marked as paid.',
            });
          } catch (verifyError) {
            if (verifyError.data?.alreadyPaid && verifyError.data?.booking) {
              navigate(
                `/booking-success?bookingId=${encodeURIComponent(verifyError.data.booking.id)}`,
                {
                  replace: true,
                  state: { booking: verifyError.data.booking },
                }
              );
              return;
            }

            setStatusBadge('Verification Failed');
            setBannerState({
              title: 'Payment Verification Failed',
              message:
                verifyError.message ||
                'Payment signature verification failed. Your booking has not been confirmed.',
            });
          } finally {
            setIsProcessing(false);
            setProcessingLabel('Pay Now with Razorpay');
          }
        },
      };

      const razorpayInstance = new RazorpayCheckout(options);

      razorpayInstance.on('payment.failed', async (failEvent) => {
        if (checkoutHandledRef.current) {
          return;
        }
        checkoutHandledRef.current = true;

        const reason =
          failEvent?.error?.description ||
          failEvent?.error?.reason ||
          'The Razorpay transaction failed.';

        await recordFailureSafely(reason, order.id);
        setStatusBadge('Payment Failed');
        setBannerState({
          title: 'Payment Failed',
          message: `${reason} Your booking is not marked as paid. You can retry payment below.`,
        });
        setIsProcessing(false);
        setProcessingLabel('Pay Now with Razorpay');
      });

      setProcessingLabel('Complete Payment in Razorpay...');
      razorpayInstance.open();
    } catch (error) {
      if (error.data?.alreadyPaid && error.data?.booking) {
        navigate(
          `/booking-success?bookingId=${encodeURIComponent(error.data.booking.id)}`,
          {
            replace: true,
            state: { booking: error.data.booking },
          }
        );
        return;
      }

      const isConfigIssue = error.status === 503;
      setStatusBadge(isConfigIssue ? 'Configuration Required' : 'Payment Error');
      setBannerState({
        title: isConfigIssue
          ? 'Payment Configuration Required'
          : 'Unable to Start Payment',
        message:
          error.message ||
          'Could not initiate Razorpay Checkout. Please verify server configuration and try again.',
      });
      setIsProcessing(false);
      setProcessingLabel('Pay Now with Razorpay');
    }
  }

  const formattedAmount = booking
    ? `₹${Number(booking.amount).toLocaleString('en-IN')}`
    : '₹0';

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
            Verify your booking summary below. Clicking Pay Now creates a server-side order in INR and launches Razorpay Checkout with backend signature verification.
          </p>
        </header>

        {loadError ? (
          <div id="payment-load-error" role="alert" className="alert-error">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-md)' }}>
              <Icon name="error" size="lg" className="alert-error__icon" />
              <div className="flex-col-xs">
                <h2 className="text-title-md alert-error__text">Booking Required</h2>
                <p className="text-body-md alert-error__text">{loadError}</p>
              </div>
            </div>
            <Button to="/booking" variant="secondary-compact">
              <span className="text-label-lg">Go to Booking</span>
            </Button>
          </div>
        ) : null}

        {/* Payment Status Alert Area (Error / Cancelled / Configuration Missing) */}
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
              onClick={handlePayNow}
              disabled={isProcessing || !booking}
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

            {isLoadingBooking ? (
              <p className="text-body-md text-on-surface-variant">
                Loading booking summary...
              </p>
            ) : (
              <dl className="summary-list">
                <div className="summary-row">
                  <dt className="text-label-md text-outline">Booking Reference</dt>
                  <dd className="text-label-sm text-primary tabular-nums" style={{ textAlign: 'right' }}>
                    {booking ? booking.bookingReference : '—'}
                  </dd>
                </div>
                <div className="summary-row">
                  <dt className="text-label-md text-outline">Customer Name</dt>
                  <dd id="pay-name" className="text-body-md text-on-surface" style={{ textAlign: 'right' }}>
                    {booking ? booking.fullName : '—'}
                  </dd>
                </div>
                <div className="summary-row">
                  <dt className="text-label-md text-outline">Selected Service</dt>
                  <dd id="pay-service" className="text-title-md text-on-surface" style={{ textAlign: 'right' }}>
                    {booking ? booking.serviceName : '—'}
                  </dd>
                </div>
                <div className="summary-row">
                  <dt className="text-label-md text-outline">Booking Date</dt>
                  <dd id="pay-date" className="text-body-md text-on-surface tabular-nums" style={{ textAlign: 'right' }}>
                    {booking ? booking.bookingDate : '—'}
                  </dd>
                </div>
                <div className="summary-row">
                  <dt className="text-label-md text-outline">Preferred Time</dt>
                  <dd id="pay-time" className="text-body-md text-on-surface" style={{ textAlign: 'right' }}>
                    {booking ? booking.preferredTime : '—'}
                  </dd>
                </div>
                <div className="summary-row summary-row--last">
                  <dt className="text-label-md text-outline">Payment Status</dt>
                  <dd id="pay-status-badge" className="text-label-md text-primary">
                    {statusBadge}
                  </dd>
                </div>
              </dl>
            )}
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
              disabled={isProcessing || isLoadingBooking || !booking}
              onClick={handlePayNow}
            >
              <Icon name="lock" />
              <span id="pay-btn-label" className="text-label-lg">
                {isProcessing ? processingLabel : 'Pay Now with Razorpay'}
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
    </FocusedLayout>
  );
}
