export const SERVICES_MAP = {
  'web-development': {
    id: 'web-development',
    name: 'Web Development',
    amount: 15000,
    currency: 'INR',
  },
  'it-services': {
    id: 'it-services',
    name: 'Freelance IT Services',
    amount: 3500,
    currency: 'INR',
  },
};

export const TIME_SLOTS = [
  '10:00 AM IST',
  '12:30 PM IST',
  '03:00 PM IST',
  '05:30 PM IST',
];

/**
 * Resolve a service by ID or display name from the canonical catalog.
 */
export function resolveService(input) {
  if (typeof input !== 'string') {
    return null;
  }

  const normalized = input.trim().toLowerCase();
  if (SERVICES_MAP[normalized]) {
    return SERVICES_MAP[normalized];
  }

  return (
    Object.values(SERVICES_MAP).find(
      (service) => service.name.toLowerCase() === normalized
    ) || null
  );
}
