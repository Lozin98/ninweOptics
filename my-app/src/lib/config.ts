export const BRAND = {
  name: 'Ninwe Optics',
  tagline: 'A new perspective.',
  email: 'hello@Ninwe Optics.example',
  currency: 'USD',
  locale: 'en-US',
} as const

export function formatPrice(amount: number, currency: string = BRAND.currency) {
  return new Intl.NumberFormat(BRAND.locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}
