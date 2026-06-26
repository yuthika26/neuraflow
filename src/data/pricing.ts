export const PRICING_MATRIX = {
  starter: {
    base_usd: 29,
    label: 'Starter',
    features: ['5 automations', '1,000 API calls/mo', 'Email support', 'Basic analytics'],
  },
  pro: {
    base_usd: 79,
    label: 'Pro',
    features: ['50 automations', '50,000 API calls/mo', 'Priority support', 'Advanced analytics', 'Team collaboration'],
  },
  enterprise: {
    base_usd: 199,
    label: 'Enterprise',
    features: ['Unlimited automations', 'Unlimited API calls', 'Dedicated support', 'Custom SLAs', 'SSO + SAML', 'Audit logs'],
  },
} as const

export const TARIFFS = { INR: 83, USD: 1, EUR: 0.92 }
export type Currency = 'USD' | 'INR' | 'EUR'
export const SYMBOLS: Record<Currency, string> = { USD: '$', INR: '₹', EUR: '€' }
