import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FormField } from '../components/FormField';
import { Icon } from '../components/Icon';
import { MainLayout } from '../layouts/MainLayout';
import { createBooking } from '../services/api';
import { SERVICES_BY_ID, TIME_SLOTS } from '../services/catalog';

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const todayStr = getTodayIsoDate();

  const paramService = searchParams.get('service');
  const initialService =
    paramService && SERVICES_BY_ID[paramService] ? paramService : 'web-development';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: initialService,
    bookingDate: '',
    preferredTime: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Book Service — MyPortfolio';
  }, []);

  useEffect(() => {
    if (paramService && SERVICES_BY_ID[paramService]) {
      setForm((prev) => ({ ...prev, service: paramService }));
    }
  }, [paramService]);

  const selectedService = SERVICES_BY_ID[form.service];

  function handleChange(field) {
    return (e) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: '' }));
      }
      if (submitError) {
        setSubmitError('');
      }
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }

    const nextErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Valid phone number is required.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.bookingDate || form.bookingDate < todayStr) {
      nextErrors.bookingDate = 'Booking date cannot be in the past.';
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Preferred time slot is required.';
    }

    setErrors(nextErrors);
    setSubmitError('');
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await createBooking({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: selectedService.id,
        bookingDate: form.bookingDate,
        preferredTime: form.preferredTime,
        description: form.description.trim(),
      });

      const booking = response.booking;
      navigate(`/payment?bookingId=${encodeURIComponent(booking.id)}`, {
        state: { booking },
      });
    } catch (error) {
      if (error.errors) {
        setErrors((prev) => ({ ...prev, ...error.errors }));
      }
      setSubmitError(
        error.message || 'Unable to save your booking right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <MainLayout>
      <section className="container-main section-page-py section-stack-xl">
        <header className="flex-col-sm">
          <Link to="/services" className="text-label-lg back-link back-link--primary">
            <Icon name="arrow_back" />
            <span>Back to Services</span>
          </Link>
          <h1 className="text-headline-lg text-on-surface">Book Your Service</h1>
          <p className="text-body-md text-on-surface-variant max-w-prose">
            Complete the details below to reserve your slot and continue to Razorpay payment.
          </p>
        </header>

        <div className="grid-12-lg">
          <form
            id="booking-form"
            noValidate
            onSubmit={handleSubmit}
            className="col-lg-8 card card--pad-xl flex-col-lg"
          >
            {submitError ? (
              <div role="alert" className="alert-error">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-md)' }}>
                  <Icon name="error" size="lg" className="alert-error__icon" />
                  <div className="flex-col-xs">
                    <h2 className="text-title-md alert-error__text">
                      Unable to Save Booking
                    </h2>
                    <p className="text-body-md alert-error__text">{submitError}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="grid-form-2 grid-form-2--md">
              <FormField
                label="Full Name *"
                error={errors.fullName}
                errorId="error-full-name"
              >
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  placeholder="Aarav Mehta"
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  required
                  className="form-input"
                />
              </FormField>

              <FormField
                label="Email Address *"
                error={errors.email}
                errorId="error-email"
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="aarav@studio.in"
                  inputMode="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  required
                  className="form-input"
                />
              </FormField>

              <FormField
                label="Phone Number *"
                error={errors.phone}
                errorId="error-phone"
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  inputMode="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  required
                  className="form-input"
                />
              </FormField>

              <FormField
                label="Select Service *"
                error={errors.service}
                errorId="error-service"
              >
                <select
                  id="service-select"
                  name="service"
                  value={form.service}
                  onChange={handleChange('service')}
                  required
                  className="form-select"
                >
                  <option value="">Choose a service...</option>
                  <option value="web-development">Web Development — ₹15,000</option>
                  <option value="it-services">Freelance IT Services — ₹3,500</option>
                </select>
              </FormField>

              <FormField
                label="Booking Date *"
                error={errors.bookingDate}
                errorId="error-date"
              >
                <input
                  id="booking-date"
                  name="bookingDate"
                  type="date"
                  min={todayStr}
                  value={form.bookingDate}
                  onChange={handleChange('bookingDate')}
                  required
                  className="form-input"
                />
              </FormField>

              <FormField
                label="Preferred Time *"
                error={errors.preferredTime}
                errorId="error-time"
              >
                <select
                  id="preferred-time"
                  name="preferredTime"
                  value={form.preferredTime}
                  onChange={handleChange('preferredTime')}
                  required
                  className="form-select"
                >
                  <option value="">Select a time slot...</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField
              label="Project Description"
              error={errors.description}
              errorId="error-description"
            >
              <textarea
                id="project-description"
                name="description"
                rows={4}
                placeholder="Briefly describe your website goals, tech requirements, or IT issue..."
                value={form.description}
                onChange={handleChange('description')}
                className="form-textarea"
              />
            </FormField>

            <div className="flex-between-wrap pt-sm border-t-subtle">
              <p className="text-label-md text-outline">
                Total Amount:{' '}
                <span id="inline-total" className="text-on-surface tabular-nums">
                  {selectedService ? selectedService.priceDisplay : '₹0'}
                </span>
              </p>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                <span className="text-label-lg">
                  {isSubmitting ? 'Saving Booking...' : 'Continue to Payment'}
                </span>
                <Icon name="arrow_forward" />
              </Button>
            </div>
          </form>

          {/* Selected Service & Price Summary */}
          <Card as="aside" padding="xl" className="col-lg-4 flex-col-lg">
            <h2 className="text-title-lg text-on-surface">Booking Summary</h2>

            <div className="summary-list pb-md border-b-subtle">
              <div className="flex-between-start">
                <span className="text-label-md text-outline">Service</span>
                <span
                  id="summary-service"
                  className="text-title-md text-on-surface"
                  style={{ textAlign: 'right' }}
                >
                  {selectedService ? selectedService.name : 'Not selected'}
                </span>
              </div>
              <div className="flex-between-start">
                <span className="text-label-md text-outline">Date</span>
                <span
                  id="summary-date"
                  className="text-body-md text-on-surface-variant"
                  style={{ textAlign: 'right' }}
                >
                  {form.bookingDate || 'Not selected'}
                </span>
              </div>
              <div className="flex-between-start">
                <span className="text-label-md text-outline">Preferred Time</span>
                <span
                  id="summary-time"
                  className="text-body-md text-on-surface-variant"
                  style={{ textAlign: 'right' }}
                >
                  {form.preferredTime || 'Not selected'}
                </span>
              </div>
            </div>

            <div className="flex-between" style={{ alignItems: 'baseline' }}>
              <span className="text-title-md text-on-surface">Total Amount</span>
              <span
                id="summary-price"
                className="text-headline-md text-primary tabular-nums"
              >
                {selectedService ? selectedService.priceDisplay : '₹0'}
              </span>
            </div>

            <p className="text-label-md text-outline">
              Sample pricing in INR. Payment is processed securely via Razorpay Checkout with backend signature verification.
            </p>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
