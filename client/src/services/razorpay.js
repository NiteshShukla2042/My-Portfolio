const RAZORPAY_CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

let scriptPromise = null;

/**
 * Load the official Razorpay Checkout script once on demand.
 */
export function loadRazorpayCheckout() {
  if (typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
    return Promise.resolve(window.Razorpay);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(
      `script[src="${RAZORPAY_CHECKOUT_SRC}"]`
    );

    if (existing) {
      existing.addEventListener('load', () => {
        if (typeof window.Razorpay === 'function') {
          resolve(window.Razorpay);
        } else {
          scriptPromise = null;
          reject(new Error('Razorpay Checkout SDK did not initialize.'));
        }
      });
      existing.addEventListener('error', () => {
        scriptPromise = null;
        reject(new Error('Failed to load Razorpay Checkout script.'));
      });
      return;
    }

    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_SRC;
    script.async = true;
    script.onload = () => {
      if (typeof window.Razorpay === 'function') {
        resolve(window.Razorpay);
      } else {
        scriptPromise = null;
        reject(new Error('Razorpay Checkout SDK did not initialize.'));
      }
    };
    script.onerror = () => {
      scriptPromise = null;
      reject(
        new Error(
          'Unable to load Razorpay Checkout. Check your internet connection and try again.'
        )
      );
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}
