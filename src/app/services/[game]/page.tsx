'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Star, ShoppingCart, Clock } from 'lucide-react'
import { getGameBySlug, getServicesByGame } from '@/lib/data'
import { useCartStore } from '@/store/cartStore'
import { useT } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'
import { useLocaleStore } from '@/store/localeStore'

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating'

export default function ServicesPage({ params }: { params: { game: string } }) {
  const { game: gameSlug } = params
  const game = getGameBySlug(gameSlug)
  if (!game) notFound()

  const t = useT()
  const fmt = useCurrency()
  const language = useLocaleStore((s) => s.language)
  const hasHydrated = useLocaleStore((s) => s._hasHydrated)
  const isJa = hasHydrated && language === 'ja'
  const allServices = getServicesByGame(gameSlug)
  const addItem = useCartStore((s) => s.addItem)

  const [sort, setSort] = useState<SortOption>('popular')
  const [search, setSearch] = useState('')
  const [added, setAdded] = useState<Record<string, boolean>>({})

  const sorted = [...allServices]
    .filter((s) => {
      const searchName = isJa ? (s.nameJa ?? s.name) : s.name
      return searchName.toLowerCase().includes(search.toLowerCase()) ||
             s.name.toLowerCase().includes(search.toLowerCase())
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.basePrice - b.basePrice
      if (sort === 'price-desc') return b.basePrice - a.basePrice
      if (sort === 'rating') return b.rating - a.rating
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
    })

  const handleQuickAdd = (serviceId: string, serviceName: string, price: number, image: string) => {
    addItem({ serviceId, serviceName, gameName: game.name, gameSlug, price, quantity: 1, config: {}, image })
    setAdded((prev) => ({ ...prev, [serviceId]: true }))
    setTimeout(() => setAdded((prev) => ({ ...prev, [serviceId]: false })), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted mb-12">
        <Link href="/" className="hover:text-text-primary transition-colors">{t.gameList.home}</Link>
        <span className="text-primary">/</span>
        <span className="text-text-primary font-medium">{game.name}</span>
      </div>

      {/* Game Hero Banner */}
      <div className="relative bg-surface border border-border rounded-lg overflow-hidden mb-12 h-56">
        <Image src={game.image} alt={game.name} fill unoptimized className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
        <div className="relative h-full flex flex-col justify-end p-8">
          <h1 className="font-light text-5xl text-text-primary mb-4">{game.name}</h1>
          <div className="w-12 h-px bg-primary mb-4" />
          <p className="text-text-muted max-w-2xl text-sm">
            {isJa ? (game.descriptionJa ?? game.description) : game.description}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-border">
        <div className="flex items-center gap-4 text-sm text-text-muted">
          <span>Filter by:</span>
          {['popular', 'price-asc', 'price-desc', 'rating'].map((option) => {
            const labels: Record<string, string> = {
              'popular': t.gameList.popular,
              'price-asc': t.gameList.priceAsc,
              'price-desc': t.gameList.priceDesc,
              'rating': t.gameList.topRated,
            }
            return (
              <button
                key={option}
                onClick={() => setSort(option as SortOption)}
                className={`text-sm font-medium transition-colors pb-2 border-b-2 ${
                  sort === option
                    ? 'text-primary border-b-primary'
                    : 'text-text-muted border-b-transparent hover:text-text-primary'
                }`}
              >
                {labels[option]}
              </button>
            )
          })}
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.gameList.searchPlaceholder}
          className="input-field py-2 px-3 text-sm max-w-xs"
        />
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-20 text-text-muted">
          <p className="text-lg mb-4">{t.gameList.noResults}</p>
          <button onClick={() => setSearch('')} className="text-primary-light hover:text-primary transition-colors text-sm font-medium">
            {t.gameList.clearSearch}
          </button>
        </div>
      ) : (
        <div className="space-y-1">
          {sorted.map((service) => {
            const displayPrice = service.sale ? service.basePrice * (1 - (service.salePercent ?? 0) / 100) : service.basePrice
            return (
              <div
                key={service.id}
                className="flex items-center gap-4 p-5 px-6 border-b border-border hover:bg-surface/50 transition-colors group"
              >
                {/* Left: Badge + Name + Description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    {service.popular && (
                      <span className="bg-primary/20 border border-primary/30 text-primary text-xs font-semibold px-2 py-1 rounded-sm">
                        POPULAR
                      </span>
                    )}
                    <h3 className="font-semibold text-text-primary group-hover:text-primary-light transition-colors">
                      {isJa ? (service.nameJa ?? service.name) : service.name}
                    </h3>
                  </div>
                  <p className="text-text-muted text-sm truncate max-w-md">
                    {isJa ? (service.descriptionJa ?? service.description) : service.description}
                  </p>
                </div>

                {/* Center: Delivery Time */}
                <div className="flex items-center gap-2 text-text-muted text-sm flex-shrink-0 hidden sm:flex">
                  <Clock size={14} />
                  <span className="text-xs">
                    {isJa ? (service.deliveryTimeJa ?? service.deliveryTime) : service.deliveryTime}
                  </span>
                </div>

                {/* Right: Rating + Price + CTA */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="flex items-center gap-2 hidden md:flex">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < Math.round(service.rating) ? 'text-primary-light fill-primary-light' : 'text-text-dim'}
                        />
                      ))}
                    </div>
                    <span className="text-text-muted text-xs ml-1">
                      {service.rating}
                    </span>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-primary-light text-lg">
                      {fmt(displayPrice)}
                    </div>
                    {service.sale && (
                      <div className="text-text-dim text-xs line-through">
                        {fmt(service.basePrice)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link
                      href={`/services/${gameSlug}/${service.slug}`}
                      className="border border-primary/40 text-primary hover:border-primary hover:text-primary-light px-3 py-2 text-xs font-medium rounded-sm transition-colors"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => handleQuickAdd(service.id, service.name, displayPrice, service.image)}
                      className={`px-3 py-2 text-xs font-medium rounded-sm transition-all flex items-center gap-1 flex-shrink-0 ${
                        added[service.id]
                          ? 'bg-success text-white'
                          : 'bg-primary hover:bg-primary-light text-bg'
                      }`}
                    >
                      <ShoppingCart size={12} />
                      {added[service.id] ? t.gameList.added : t.gameList.quickAdd}
                    </button>
                  </div>
                </div>

                {/* Sale badge on left border if applicable */}
                {service.popular && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
