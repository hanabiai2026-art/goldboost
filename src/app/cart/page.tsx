'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Tag, Shield, Zap } from 'lucide-react'
import { useCartStore, useAuthStore } from '@/store/cartStore'
import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'

const VALID_COUPONS: Record<string, number> = {
  ELITE10: 10,
  BOOST20: 20,
  FIRST15: 15,
}

export default function CartPage() {
  const router = useRouter()
  const t = useT()
  const fmt = useCurrency()
  const { items, removeItem, updateQuantity, total, coupon: appliedCoupon, setCoupon: storeSetCoupon } = useCartStore()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())

  const [coupon, setCoupon] = useState(appliedCoupon?.code || '')
  const [couponError, setCouponError] = useState('')

  const subtotal = total()
  const discount = appliedCoupon ? (subtotal * appliedCoupon.pct) / 100 : 0
  const grandTotal = subtotal - discount

  const applyCoupon = () => {
    const pct = VALID_COUPONS[coupon.toUpperCase()]
    if (pct) {
      storeSetCoupon({ code: coupon.toUpperCase(), pct })
      setCouponError('')
    } else {
      storeSetCoupon(null)
      setCouponError(t.cart.invalidCoupon)
    }
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/login')
    } else {
      router.push('/checkout')
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="w-20 h-20 bg-surface border border-border rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ShoppingCart size={32} className="text-text-dim" />
        </div>
        <h1 className="font-display text-3xl font-bold text-text-primary mb-3">{t.cart.emptyTitle}</h1>
        <p className="text-text-muted mb-8">{t.cart.emptyDesc}</p>
        <Link href="/" className="btn-primary text-base px-8 py-4 inline-flex">
          {t.common.browseServices} <ArrowRight size={18} />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-text-primary mb-8 flex items-center gap-3">
        <ShoppingCart size={28} /> {t.cart.title}
        <span className="text-lg text-text-muted font-normal">
          ({items.length} {items.length !== 1 ? t.cart.items : t.cart.item})
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-surface border border-border rounded-xl p-5 flex flex-col sm:flex-row gap-4 hover:border-primary/30 transition-colors">
              <div className="relative w-full sm:w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface-2">
                <Image src={item.image} alt={item.serviceName} fill className="object-cover opacity-70" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div>
                    <div className="text-text-dim text-xs mb-0.5">{item.gameName}</div>
                    <h3 className="font-semibold text-text-primary">{item.serviceName}</h3>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-text-dim hover:text-error transition-colors flex-shrink-0 p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                {Object.entries(item.config).length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {Object.entries(item.config).map(([k, v]) => (
                      <span key={k} className="text-xs bg-surface-2 border border-border rounded-full px-2 py-0.5 text-text-muted">{k}: {v}</span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="w-7 h-7 rounded-lg bg-surface-2 border border-border text-text-primary hover:border-primary/50 transition-colors flex items-center justify-center disabled:opacity-40">
                      <Minus size={12} />
                    </button>
                    <span className="text-text-primary font-medium w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-surface-2 border border-border text-text-primary hover:border-primary/50 transition-colors flex items-center justify-center">
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-text-primary">{fmt(item.price * item.quantity)}</div>
                    {item.quantity > 1 && <div className="text-text-dim text-xs">{fmt(item.price)} {t.common.each}</div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface border border-border rounded-2xl p-6 sticky top-24">
            <h2 className="font-semibold text-text-primary text-lg mb-6">{t.cart.summary}</h2>
            <div className="mb-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                  <input
                    value={coupon}
                    onChange={(e) => { setCoupon(e.target.value); setCouponError('') }}
                    placeholder={t.cart.couponPlaceholder}
                    className="input-field pl-9 py-2.5 text-sm"
                  />
                </div>
                <button onClick={applyCoupon} className="btn-secondary py-2.5 px-4 text-sm">{t.common.apply}</button>
              </div>
              {couponError && <p className="text-error text-xs mt-1">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-success text-xs mt-1 flex items-center gap-1">
                  ✓ {appliedCoupon.code} {t.cart.couponApplied} — {appliedCoupon.pct}% {t.cart.off}
                </p>
              )}
              <p className="text-text-dim text-xs mt-1">{t.cart.tryCoupons} ELITE10, BOOST20, FIRST15</p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">{t.cart.subtotal}</span>
                <span className="text-text-primary">{fmt(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-success">{t.cart.discount} ({appliedCoupon?.pct}%)</span>
                  <span className="text-success">-{fmt(discount)}</span>
                </div>
              )}
              <div className="glow-line" />
              <div className="flex justify-between font-bold text-lg">
                <span className="text-text-primary">{t.cart.total}</span>
                <span className="text-text-primary">{fmt(grandTotal)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="btn-gold w-full justify-center py-4 text-base">
              {isAuthenticated ? t.cart.checkout : t.cart.signInCheckout} <ArrowRight size={18} />
            </button>
            <Link href="/" className="btn-secondary w-full justify-center py-3 mt-3 text-sm">{t.cart.continueShop}</Link>
            <div className="mt-6 pt-5 border-t border-border space-y-2">
              {[{ icon: Shield, text: t.cart.ssl }, { icon: Zap, text: t.cart.instant }].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-text-dim text-xs">
                  <Icon size={12} className="text-text-dim" />{text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
