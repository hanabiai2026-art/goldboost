'use client'

import { useLocaleStore, type Currency } from '@/store/localeStore'

// Approximate exchange rate (update periodically)
const JPY_RATE = 150

export function formatPrice(amount: number, currency: Currency): string {
  if (currency === 'JPY') {
    const jpy = Math.round(amount * JPY_RATE)
    return `¥${jpy.toLocaleString('ja-JP')}`
  }
  return `$${amount.toFixed(2)}`
}

export function useCurrency() {
  const currency = useLocaleStore((s) => s.currency)
  const hasHydrated = useLocaleStore((s) => s._hasHydrated)
  // Before hydration: use USD to match SSR output
  // After hydration: use the user's persisted currency
  return (amount: number) => formatPrice(amount, hasHydrated ? currency : 'USD')
}
