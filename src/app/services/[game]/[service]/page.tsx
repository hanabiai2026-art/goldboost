'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound, useRouter } from 'next/navigation'
import { Star, ShoppingCart, CheckCircle, Clock, Shield, Zap } from 'lucide-react'
import { getServiceBySlug } from '@/lib/data'
import { useCartStore, useAuthStore } from '@/store/cartStore'
import { REVIEWS } from '@/lib/data'
import { useT } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'
import { useLocaleStore } from '@/store/localeStore'

export default function ServiceDetailPage({ params }: { params: { game: string; service: string } }) {
  const { game: gameSlug, service: serviceSlug } = params
  const service = getServiceBySlug(gameSlug, serviceSlug)
  if (!service) notFound()

  const router = useRouter()
  const t = useT()
  const fmt = useCurrency()
  const addItem = useCartStore((s) => s.addItem)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())
  const language = useLocaleStore((s) => s.language)
  const hasHydrated = useLocaleStore((s) => s._hasHydrated)
  const isJa = hasHydrated && language === 'ja'

  const [mounted, setMounted] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'reviews'>('overview')

  useEffect(() => { setMounted(true) }, [])

  const displayPrice = service.sale
    ? service.basePrice * (1 - (service.salePercent ?? 0) / 100)
    : service.basePrice
  const totalPrice = displayPrice * quantity

  const allOptionsSelected =
    !service.options || service.options.length === 0 ||
    service.options.every((opt) => selectedOptions[opt.label])

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    addItem({
      serviceId: service.id,
      serviceName: service.name,
      gameName: service.gameName,
      gameSlug,
      price: displayPrice,
      quantity,
      config: selectedOptions,
      image: service.image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  const gameReviews = REVIEWS.filter((r) => r.game === service.gameName).slice(0, 3)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="hover:text-text-primary transition-colors">{t.common.home}</Link>
          <span className="text-primary">/</span>
          <Link href={`/services/${gameSlug}`} className="hover:text-text-primary transition-colors">{service.gameName}</Link>
          <span className="text-primary">/</span>
          <span className="text-text-primary font-medium">{isJa ? (service.nameJa ?? service.name) : service.name}</span>
        </div>
      </div>

      {/* Full-width Hero Image */}
      <div className="relative w-full h-80 overflow-hidden bg-surface">
        <Image src={service.image} alt={service.name} fill unoptimized className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/60 to-transparent" />

        {/* Overlaid Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-7xl mx-auto w-full">
          <p className="text-primary text-xs tracking-widest uppercase font-medium mb-3">
            {service.gameName}
          </p>
          <h1 className="font-light text-5xl text-text-primary mb-4">
            {isJa ? (service.nameJa ?? service.name) : service.name}
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < Math.round(service.rating) ? 'text-primary-light fill-primary-light' : 'text-text-dim'} />
              ))}
            </div>
            <span className="text-text-muted text-sm">
              {service.rating} · {service.reviewCount.toLocaleString()} {t.service.reviews}
            </span>
          </div>
        </div>
      </div>

      {/* Metadata Row & Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-primary/20">
        <div className="mb-8 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-text-muted">
            <Clock size={14} />
            <span>{t.service.delivery} {isJa ? (service.deliveryTimeJa ?? service.deliveryTime) : service.deliveryTime}</span>
          </div>
          {service.sale && (
            <div className="bg-primary/20 border border-primary/30 text-primary text-xs font-semibold px-3 py-1 rounded-sm">
              SAVE {service.salePercent}%
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-8 border-b border-primary/20">
          {(['overview', 'features', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? 'text-text-primary border-b-primary'
                  : 'text-text-muted border-b-transparent hover:text-text-primary'
              }`}
            >
              {tab === 'overview' && 'Overview'}
              {tab === 'features' && 'Features'}
              {tab === 'reviews' && 'Reviews'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <p className="text-text-muted leading-relaxed text-base">
                {isJa ? (service.longDescriptionJa ?? service.longDescription) : service.longDescription}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="border border-primary/30 rounded-sm p-6 text-center">
                <div className="text-2xl font-extralight text-primary-light mb-2">
                  {service.rating}
                </div>
                <div className="text-xs text-text-muted uppercase tracking-wide">
                  Rating
                </div>
              </div>
              <div className="border border-primary/30 rounded-sm p-6 text-center">
                <div className="text-2xl font-extralight text-primary-light mb-2">
                  {service.reviewCount.toLocaleString()}
                </div>
                <div className="text-xs text-text-muted uppercase tracking-wide">
                  Reviews
                </div>
              </div>
              <div className="border border-primary/30 rounded-sm p-6 text-center">
                <div className="text-base font-medium text-primary-light mb-2">
                  {isJa ? (service.deliveryTimeJa ?? service.deliveryTime) : service.deliveryTime}
                </div>
                <div className="text-xs text-text-muted uppercase tracking-wide">
                  Delivery
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-2 gap-6">
            {(isJa && service.featuresJa ? service.featuresJa : service.features).map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle size={18} className="text-primary-light flex-shrink-0 mt-0.5" />
                <span className="text-text-muted text-sm">{feature}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && gameReviews.length > 0 && (
          <div className="space-y-8">
            {gameReviews.map((review) => (
              <div key={review.id} className="border-b border-primary/20 pb-8 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary-light font-bold text-sm flex-shrink-0">
                      {review.author[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-text-primary text-sm">{review.author}</p>
                      <p className="text-text-dim text-xs">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={12} className="text-primary-light fill-primary-light" />
                    ))}
                  </div>
                </div>
                <p className="text-text-muted text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Form Section */}
      <div className="bg-surface border-t border-primary/20 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 bg-bg border border-primary/30 rounded-lg p-8">
          <h3 className="font-light text-2xl text-text-primary mb-4">
            Complete Your Order
          </h3>
          <div className="w-12 h-px bg-primary mb-8" />

          {/* Price Display */}
          <div className="mb-8">
            <div className="text-5xl font-extralight text-primary-light mb-2">
              {fmt(totalPrice)}
            </div>
            {service.sale && (
              <div className="text-text-dim text-sm line-through mb-4">
                {fmt(service.basePrice * quantity)}
              </div>
            )}
            <p className="text-text-muted text-xs uppercase tracking-widest">
              Price adjusted by selections below
            </p>
          </div>

          {/* Options */}
          {service.options && service.options.length > 0 && (
            <div className="space-y-6 mb-8">
              {service.options.map((option) => {
                const displayLabel = isJa ? (option.labelJa ?? option.label) : option.label
                const displayValues = isJa && option.valuesJa ? option.valuesJa : option.values
                return (
                  <div key={option.label}>
                    <label className="block text-xs uppercase tracking-widest text-text-muted font-medium mb-4">
                      {displayLabel}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {displayValues.map((val, idx) => {
                        const engVal = option.values[idx] ?? val
                        const isSelected = selectedOptions[option.label] === engVal
                        return (
                          <button
                            key={engVal}
                            onClick={() => setSelectedOptions((prev) => ({ ...prev, [option.label]: engVal }))}
                            className={`px-4 py-2 text-sm border rounded-sm transition-all font-medium ${
                              isSelected
                                ? 'bg-primary text-bg border-primary'
                                : 'bg-transparent border-primary/30 text-text-muted hover:border-primary/50 hover:text-text-primary'
                            }`}
                          >
                            {val}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Quantity */}
          <div className="mb-8">
            <label className="block text-xs uppercase tracking-widest text-text-muted font-medium mb-4">
              {t.service.quantity}
            </label>
            <div className="flex items-center gap-4 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-sm bg-surface border border-primary/30 text-text-primary hover:border-primary transition-colors flex items-center justify-center font-medium"
              >
                −
              </button>
              <span className="font-semibold text-text-primary text-lg w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-sm bg-surface border border-primary/30 text-text-primary hover:border-primary transition-colors flex items-center justify-center font-medium"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleAddToCart}
            disabled={!allOptionsSelected}
            className={`w-full py-4 rounded-sm font-medium text-base transition-all duration-200 flex items-center justify-center gap-2 mb-4 ${
              added
                ? 'bg-success text-white'
                : allOptionsSelected
                ? 'bg-primary hover:bg-primary-light text-bg'
                : 'bg-surface text-text-dim cursor-not-allowed border border-primary/20'
            }`}
          >
            {added ? (
              <><CheckCircle size={18} /> {t.gameList.added}</>
            ) : (
              <><ShoppingCart size={18} /> {mounted && !isAuthenticated ? t.service.signInToOrder : t.service.addToCart}</>
            )}
          </button>

          {added && (
            <Link href="/cart" className="block text-center border border-primary/30 text-primary hover:text-primary-light px-4 py-3 rounded-sm text-sm font-medium transition-colors mb-4">
              View Cart →
            </Link>
          )}

          {!allOptionsSelected && !added && (
            <p className="text-text-dim text-xs text-center mb-4">
              {t.service.selectOption}
            </p>
          )}

          {/* Trust Footer */}
          <div className="border-t border-primary/20 pt-6 space-y-3">
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <Shield size={14} className="text-success flex-shrink-0" />
              <span>{t.service.safe}</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <Zap size={14} className="text-primary-light flex-shrink-0" />
              <span>{t.service.startTime}</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <CheckCircle size={14} className="text-primary-light flex-shrink-0" />
              <span>{t.service.guarantee}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
