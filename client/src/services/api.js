const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, { status = 500, errors = null, data = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.data = data;
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new ApiError(
      'Unable to reach the backend server. Make sure the API server is running on port 5000.',
      { status: 0 }
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || (data && data.ok === false)) {
    throw new ApiError(
      data?.message || `Request failed with status ${response.status}.`,
      {
        status: response.status,
        errors: data?.errors || null,
        data,
      }
    );
  }

  return data;
}

export function createBooking(payload) {
  return request('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getBooking(bookingId) {
  return request(`/api/bookings/${encodeURIComponent(bookingId)}`);
}

export function getPublicPaymentConfig() {
  return request('/api/payments/config');
}

export function createPaymentOrder(bookingId) {
  return request('/api/payments/create-order', {
    method: 'POST',
    body: JSON.stringify({ bookingId }),
  });
}

export function verifyPayment(payload) {
  return request('/api/payments/verify', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function reportPaymentFailure(payload) {
  return request('/api/payments/failure', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function submitContactMessage(payload) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
