import { TIME_SLOTS, resolveService } from '../config/services.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function getTodayIstDate() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

function isValidCalendarDate(dateStr) {
  if (!ISO_DATE_PATTERN.test(dateStr)) {
    return false;
  }

  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Validate booking payload against the frontend form schema and catalog.
 */
export function validateBookingPayload(payload = {}) {
  const errors = {};

  const fullName = cleanString(payload.fullName);
  const email = cleanString(payload.email).toLowerCase();
  const phone = cleanString(payload.phone);
  const service = resolveService(payload.service);
  const bookingDate = cleanString(payload.bookingDate);
  const preferredTime = cleanString(payload.preferredTime);
  const description = cleanString(payload.description);

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Full name is required (2-120 characters).';
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15 || phone.length > 25) {
    errors.phone = 'Valid phone number is required.';
  }

  if (!service) {
    errors.service = 'Please select a valid service.';
  }

  if (!isValidCalendarDate(bookingDate)) {
    errors.bookingDate = 'Please enter a valid booking date (YYYY-MM-DD).';
  } else if (bookingDate < getTodayIstDate()) {
    errors.bookingDate = 'Booking date cannot be in the past.';
  }

  if (!TIME_SLOTS.includes(preferredTime)) {
    errors.preferredTime = 'Preferred time slot is required.';
  }

  if (description.length > 2000) {
    errors.description = 'Project description must be 2000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phone,
      service: service.id,
      serviceName: service.name,
      amount: service.amount,
      currency: service.currency,
      bookingDate,
      preferredTime,
      description,
    },
  };
}

/**
 * Validate contact inquiry payload against the frontend Contact form.
 */
export function validateContactPayload(payload = {}) {
  const errors = {};

  const name = cleanString(payload.name);
  const email = cleanString(payload.email).toLowerCase();
  const subject = cleanString(payload.subject);
  const message = cleanString(payload.message);

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Name is required (2-120 characters).';
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = 'Valid email is required.';
  }

  if (subject.length < 2 || subject.length > 200) {
    errors.subject = 'Subject is required (2-200 characters).';
  }

  if (message.length < 5 || message.length > 3000) {
    errors.message = 'Please enter a message (5-3000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      subject,
      message,
    },
  };
}
