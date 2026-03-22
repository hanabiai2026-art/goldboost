'use client'

import Link from 'next/link'
import { Headphones, TrendingUp, BookOpen, Zap, Users, CheckCircle, Star } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function AboutPage() {
  const t = useT()

  const FEATURES_ROW = [
    { icon: Headphones, title: t.about.feat1Title, desc: t.about.feat1Desc, color: 'text-primary-light', bg: 'bg-primary/10 border-primary/20' },
    { icon: TrendingUp, title: t.about.feat2Title, desc: t.about.feat2Desc, color: 'text-gold', bg: 'bg-gold/10 border-gold/20' },
    { icon: BookOpen, title: t.about.feat3Title, desc: t.about.feat3Desc, color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20' },
  ]

  const FEATURE_CARDS = [
    { icon: Zap, title: t.about.card1Title, desc: t.about.card1Desc, color: 'text-gold' },
    { icon: Users, title: t.about.card2Title, desc: t.about.card2Desc, color: 'text-primary-light' },
    { icon: CheckCircle, title: t.about.card3Title, desc: t.about.card3Desc, color: 'text-success' },
    { icon: Star, title: t.about.card4Title, desc: t.about.card4Desc, color: 'text-cyan-400' },
  ]

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-surface border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/10 blur-3xl rounded-full" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
                <polygon points="30,2 58,17 58,47 30,62 2,47 2,17" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex)" />
          </svg>
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-text-primary mb-4 tracking-tight">{t.about.hero}</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-text-dim">
            <Link href="/" className="hover:text-text-primary transition-colors">{t.common.home}</Link>
            <span>/</span>
            <span className="text-text-muted">{t.about.breadcrumb}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-center text-text-muted text-lg leading-relaxed max-w-2xl mx-auto mb-16 pb-16 border-b border-border">
          {t.about.tagline}
        </p>

        <div className="space-y-5 mb-20">
          {FEATURES_ROW.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <div key={title} className={`flex items-stretch card p-0 overflow-hidden ${i % 2 !== 0 ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex-shrink-0 w-28 sm:w-36 flex items-center justify-center bg-surface-2 ${i % 2 !== 0 ? 'border-l border-border' : 'border-r border-border'}`}>
                <div className={`w-14 h-14 rounded-2xl border ${bg} flex items-center justify-center`}>
                  <Icon size={26} className={color} />
                </div>
              </div>
              <div className="flex-1 px-8 py-8">
                <h3 className="font-display text-xl font-bold text-text-primary uppercase tracking-wide mb-2">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary uppercase tracking-wide mb-10">{t.about.featuresTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURE_CARDS.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6 flex flex-col items-center text-center gap-4 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-surface-2 border border-border flex items-center justify-center">
                  <Icon size={22} className={color} />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-sm uppercase tracking-wide mb-2">{title}</h3>
                  <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href="/services/wow" className="btn-primary inline-flex gap-2">
            <Zap size={16} /> {t.common.browseServices}
          </Link>
          <Link href="/contact" className="btn-secondary inline-flex gap-2 ml-4">
            {t.about.contactUs}
          </Link>
        </div>
      </div>
    </div>
  )
}
