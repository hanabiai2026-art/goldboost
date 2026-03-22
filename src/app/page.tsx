'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Star, Shield, Zap, Clock, ChevronDown, ArrowRight, Users, Trophy } from 'lucide-react'
import { GAMES, REVIEWS } from '@/lib/data'
import { useT } from '@/lib/i18n'

export default function HomePage() {
  const t = useT()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const STATS = [
    { value: '26,847', label: 'MMO Clears' },
    { value: '4.98★', label: 'Player Rating' },
    { value: 'Since 2019', label: 'Established' },
    { value: '24/7', label: 'Coordination' },
  ]

  const HOW_IT_WORKS = [
    { step: '01', title: t.home.step1Title, desc: t.home.step1Desc },
    { step: '02', title: t.home.step2Title, desc: t.home.step2Desc },
    { step: '03', title: t.home.step3Title, desc: t.home.step3Desc },
  ]

  const FAQS = [
    { q: t.home.faq1q, a: t.home.faq1a },
    { q: t.home.faq2q, a: t.home.faq2a },
    { q: t.home.faq3q, a: t.home.faq3a },
    { q: t.home.faq4q, a: t.home.faq4a },
    { q: t.home.faq5q, a: t.home.faq5a },
  ]

  const TRUST_ITEMS = [
    { icon: Shield, text: t.home.trustSafe },
    { icon: Zap, text: t.home.trustSpeed },
    { icon: Users, text: t.home.trustBoosters },
    { icon: Clock, text: t.home.trustSupport },
    { icon: Trophy, text: t.home.trustGuarantee },
  ]

  return (
    <div className="relative bg-bg">
      {/* Announcement Bar */}
      <div className="border-b border-primary/30 bg-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-center">
          <p className="text-sm text-text-primary font-medium">
            ✦ Premium MMO Progression — Raids, Mounts & Endgame Delivered ✦
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="text-center">
          {/* Gold rule line */}
          <div className="w-16 h-px bg-primary mx-auto mb-6" />

          {/* Overline */}
          <p className="text-xs tracking-widest uppercase text-primary font-medium mb-8">
            World-Ranked MMO Teams
          </p>

          {/* Main headline - very large, thin */}
          <h1 className="font-light text-6xl md:text-8xl text-text-primary mb-4 leading-tight">
            Master Your MMO.
          </h1>

          {/* Tagline - italic gold */}
          <p className="font-italic text-xl md:text-2xl text-primary-light mb-8">
            We Handle the Grind.
          </p>

          {/* Subtitle */}
          <p className="text-text-muted text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            {t.home.subtitle}
          </p>

          {/* Two CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/services/world-of-warcraft" className="bg-primary text-bg hover:bg-primary-light font-medium px-8 py-3 text-base rounded-sm transition-all inline-flex items-center justify-center">
              Browse Services
            </Link>
            <Link href="/signup" className="border border-primary/50 text-primary hover:border-primary hover:text-primary-light px-8 py-3 text-base rounded-sm transition-all inline-flex items-center justify-center">
              Create Account
            </Link>
          </div>

          {/* Editorial stats - large numbers floating */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            {STATS.map((stat, idx) => (
              <div key={stat.label} className="text-center">
                <div className="text-5xl font-extralight text-primary-light mb-2">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wide text-text-muted">
                  {stat.label}
                </div>
                {idx < STATS.length - 1 && (
                  <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-8 bg-primary/30 ml-12" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Games - Tall Portrait Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-primary/20">
        <div className="mb-16">
          <h2 className="font-light text-4xl md:text-5xl text-text-primary mb-4">
            Our Games
          </h2>
          <Link href="#" className="text-primary-light hover:text-primary text-sm font-medium flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {GAMES.map((game) => (
            <Link
              key={game.id}
              href={`/services/${game.slug}`}
              className="group relative overflow-hidden rounded-sm bg-surface border border-border hover:border-primary/50 transition-all duration-300 aspect-[2/3] flex flex-col"
            >
              <Image
                src={game.image}
                alt={game.name}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />

              {/* Service count badge - top right */}
              <div className="absolute top-4 right-4 bg-bg/80 border border-primary/30 rounded-sm px-3 py-1.5 backdrop-blur-sm">
                <p className="text-xs text-text-primary font-medium">{game.serviceCount} {t.home.services}</p>
              </div>

              {/* Game name - bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-semibold text-lg text-white group-hover:text-primary-light transition-colors">
                  {game.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Row */}
      <section className="border-y border-primary/20 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-text-muted">
            {TRUST_ITEMS.map(({ icon: Icon, text }, idx) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={16} className="text-primary-light flex-shrink-0" />
                <span>{text}</span>
                {idx < TRUST_ITEMS.length - 1 && (
                  <span className="text-primary/30 ml-2">·</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Horizontal Timeline */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-16">
          <h2 className="font-light text-4xl md:text-5xl text-text-primary mb-2">
            How It Works
          </h2>
        </div>

        <div className="relative">
          {/* Timeline connector */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-primary/20" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={step.step} className="relative">
                <div className="mb-6">
                  <div className="text-8xl font-extralight text-primary/20 leading-none mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-lg text-text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews - Editorial Quote Style */}
      <section id="reviews" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-primary/20">
        <div className="mb-16">
          <h2 className="font-light text-4xl md:text-5xl text-text-primary mb-4">
            Trusted by Thousands
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-primary-light fill-primary-light" />
              ))}
            </div>
            <span className="text-sm text-text-muted">
              {t.home.reviewsRating}
            </span>
          </div>
        </div>

        <div className="space-y-8">
          {REVIEWS.slice(0, 3).map((review) => (
            <div key={review.id} className="border-b border-primary/20 pb-8 last:border-0 last:pb-0">
              <p className="text-6xl text-primary/30 font-serif leading-none mb-4">
                "
              </p>
              <p className="text-text-muted text-base leading-relaxed mb-6 italic">
                {review.comment}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary-light font-bold text-sm flex-shrink-0">
                  {review.author[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-text-primary text-sm">
                    {review.author}
                  </p>
                  <p className="text-text-dim text-xs">
                    {review.game}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-primary/20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Large background heading on left */}
          <div className="hidden lg:block relative">
            <h2 className="font-extralight text-8xl text-primary/10 leading-none absolute -top-8 -left-4">
              FAQ
            </h2>
          </div>

          {/* Accordion on right */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-light text-2xl text-text-primary mb-8 lg:hidden">
              FAQ
            </h2>
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-primary/20 last:border-0">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left hover:text-primary-light transition-colors group"
                >
                  <span className="font-medium text-text-primary group-hover:text-primary-light">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-text-muted flex-shrink-0 transition-transform ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="pb-5 text-text-muted text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-primary/20">
        <div className="text-center">
          {/* Decorative lines flanking text */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex-1 h-px bg-primary/30" />
            <p className="text-primary text-sm font-light">✦</p>
            <div className="flex-1 h-px bg-primary/30" />
          </div>

          <h2 className="font-light text-5xl md:text-6xl text-text-primary mb-6">
            Your Endgame Awaits.
          </h2>

          <p className="text-text-muted mb-10 max-w-2xl mx-auto text-base">
            {t.home.ctaSubtitle}
          </p>

          <Link href="/services/world-of-warcraft" className="bg-primary text-bg hover:bg-primary-light font-medium px-8 py-3 text-base rounded-sm transition-all inline-flex items-center justify-center">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}
