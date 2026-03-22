'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, CreditCard, ChevronLeft, Shield, CheckCircle, AlertCircle } from 'lucide-react'
import { useCartStore, useAuthStore } from '@/store/cartStore'
import { useT } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'

type PayMethod = 'card' | 'paypal' | 'crypto'

export default function CheckoutPage() {
  const router = useRouter()
  const t = useT()
  const fmt = useCurrency()
  const { items, total, coupon: appliedCoupon, clearCart } = useCartStore()
  const user = useAuthStore((s) => s.user)

  const [contact, setContact] = useState({ email: user?.email || '', discord: '' })
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' })
  const [payMethod, setPayMethod] = useState<PayMethod>('card')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const subtotal = total()
  const discount = appliedCoupon ? (subtotal * appliedCoupon.pct) / 100 : 0
  const grandTotal = subtotal - discount

  const formatCard = (val: string) => val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
  const formatExpiry = (val: string) => val.replace(/\D/g, '').replace(/^(\d{2})/, '$1/').slice(0, 5)

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!contact.email) errs.email = t.checkout.errEmail
    if (payMethod === 'card') {
      if (card.number.replace(/\s/g, '').length < 16) errs.cardNumber = t.checkout.errCardNum
      if (card.expiry.length < 5) errs.expiry = t.checkout.errExpiry
      if (card.cvc.length < 3) errs.cvc = t.checkout.errCvc
      if (!card.name) errs.cardName = t.checkout.errCardName
    }
    return errs
  }

  const handlePlaceOrder = async () => {
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    await new Promise((r) => setTimeout(r, 2000))

    const orderId = `ER-${Date.now().toString(36).toUpperCase()}`
    clearCart()
    router.push(`/order/${orderId}`)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-32 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">{t.checkout.emptyTitle}</h1>
        <Link href="/" className="btn-primary">{t.common.browseServices}</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cart" className="text-text-muted hover:text-text-primary transition-colors flex items-center gap-1 text-sm">
          <ChevronLeft size={16} /> {t.checkout.backToCart}
        </Link>
        <div className="flex items-center gap-2">
          <Lock size={16} className="text-success" />
          <span className="text-text-muted text-sm">{t.checkout.secure}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-6">
          {/* Contact Info */}
          <div className="card">
            <h2 className="font-semibold text-text-primary text-lg mb-5">{t.checkout.contactInfo}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">{t.checkout.emailLabel} *</label>
                <input
                  type="email"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  placeholder={t.checkout.emailPlaceholder}
                  className={`input-field ${errors.email ? 'border-error' : ''}`}
                />
                {errors.email && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">
                  {t.checkout.discordLabel} <span className="text-text-dim">{t.checkout.discordHint}</span>
                </label>
                <input
                  type="text"
                  value={contact.discord}
                  onChange={(e) => setContact({ ...contact, discord: e.target.value })}
                  placeholder={t.checkout.discordPlaceholder}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="font-semibold text-text-primary text-lg mb-5">{t.checkout.payMethod}</h2>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {([
                { id: 'card', label: t.checkout.creditCard, icon: '💳' },
                { id: 'paypal', label: t.checkout.paypal, icon: '🅿️' },
                { id: 'crypto', label: t.checkout.crypto, icon: '₿' },
              ] as { id: PayMethod; label: string; icon: string }[]).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayMethod(m.id)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-sm font-medium transition-all ${
                    payMethod === m.id
                      ? 'bg-primary/10 border-primary text-primary-light'
                      : 'bg-surface-2 border-border text-text-muted hover:border-border-light'
                  }`}
                >
                  <span className="text-xl">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>

            {payMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{t.checkout.cardNumber}</label>
                  <div className="relative">
                    <CreditCard size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                    <input
                      value={card.number}
                      onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })}
                      placeholder="1234 5678 9012 3456"
                      className={`input-field pl-10 font-mono tracking-widest ${errors.cardNumber ? 'border-error' : ''}`}
                      maxLength={19}
                    />
                  </div>
                  {errors.cardNumber && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.cardNumber}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-muted mb-1.5">{t.checkout.expiry}</label>
                    <input
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                      placeholder="MM/YY"
                      className={`input-field font-mono ${errors.expiry ? 'border-error' : ''}`}
                      maxLength={5}
                    />
                    {errors.expiry && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.expiry}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-muted mb-1.5">{t.checkout.cvc}</label>
                    <input
                      value={card.cvc}
                      onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      placeholder="123"
                      className={`input-field font-mono ${errors.cvc ? 'border-error' : ''}`}
                      maxLength={4}
                    />
                    {errors.cvc && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.cvc}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{t.checkout.cardName}</label>
                  <input
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    placeholder={t.checkout.nameOnCard}
                    className={`input-field ${errors.cardName ? 'border-error' : ''}`}
                  />
                  {errors.cardName && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.cardName}</p>}
                </div>
              </div>
            )}

            {payMethod === 'paypal' && (
              <div className="bg-surface-2 border border-border rounded-xl p-6 text-center text-text-muted">
                <p className="mb-3">{t.checkout.paypalInfo}</p>
                <div className="text-4xl">🅿️</div>
              </div>
            )}

            {payMethod === 'crypto' && (
              <div className="bg-surface-2 border border-border rounded-xl p-6 text-center text-text-muted">
                <p className="mb-3">{t.checkout.cryptoInfo}</p>
                <div className="text-4xl">₿</div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-border rounded-2xl p-6 sticky top-24">
            <h2 className="font-semibold text-text-primary text-lg mb-5">{t.checkout.orderReview}</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-text-primary text-sm font-medium truncate">{item.serviceName}</div>
                    <div className="text-text-dim text-xs">{item.gameName} × {item.quantity}</div>
                    {Object.entries(item.config).slice(0, 2).map(([k, v]) => (
                      <div key={k} className="text-text-dim text-xs">{k}: {v}</div>
                    ))}
                  </div>
                  <div className="font-semibold text-text-primary text-sm flex-shrink-0">{fmt(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>
            <div className="glow-line mb-4" />
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">{t.checkout.subtotal}</span>
                <span className="text-text-primary">{fmt(subtotal)}</span>
              </div>
              {appliedCoupon && discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-success">{t.cart.discount} ({appliedCoupon.pct}% — {appliedCoupon.code})</span>
                  <span className="text-success">-{fmt(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">{t.checkout.serviceFee}</span>
                <span className="text-success">{t.common.free}</span>
              </div>
              <div className="glow-line" />
              <div className="flex justify-between font-bold text-lg">
                <span className="text-text-primary">{t.checkout.total}</span>
                <span className="text-text-primary">{fmt(grandTotal)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="btn-gold w-full justify-center py-4 text-base disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  {t.checkout.processing}
                </span>
              ) : (
                <><Lock size={16} /> {t.checkout.placeOrder} — {fmt(grandTotal)}</>
              )}
            </button>

            <div className="mt-5 space-y-2">
              {[
                { icon: Shield, text: t.checkout.ssl },
                { icon: CheckCircle, text: t.checkout.moneyBack },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-text-dim text-xs">
                  <Icon size={12} />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
