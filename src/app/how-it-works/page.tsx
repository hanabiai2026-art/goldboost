'use client'

import Link from 'next/link'
import { ShoppingCart, Settings, Zap, BarChart2, Trophy, Shield, Clock, CheckCircle, MessageSquare } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function HowItWorksPage() {
  const t = useT()

  const STEPS = [
    { step: '01', icon: ShoppingCart, title: t.howItWorks.step1Title, color: 'text-primary', bg: 'bg-primary/10 border-primary/20', description: t.howItWorks.step1Desc },
    { step: '02', icon: Settings, title: t.howItWorks.step2Title, color: 'text-gold', bg: 'bg-gold/10 border-gold/20', description: t.howItWorks.step2Desc },
    { step: '03', icon: Zap, title: t.howItWorks.step3Title, color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20', description: t.howItWorks.step3Desc },
    { step: '04', icon: BarChart2, title: t.howItWorks.step4Title, color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20', description: t.howItWorks.step4Desc },
    { step: '05', icon: MessageSquare, title: t.howItWorks.step5Title, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20', description: t.howItWorks.step5Desc },
    { step: '06', icon: Trophy, title: t.howItWorks.step6Title, color: 'text-gold', bg: 'bg-gold/10 border-gold/20', description: t.howItWorks.step6Desc },
  ]

  const TRUST = [
    { icon: Shield, title: t.howItWorks.trust1Title, desc: t.howItWorks.trust1Desc, color: 'text-success', bg: 'bg-success/10 border-success/20' },
    { icon: Clock, title: t.howItWorks.trust2Title, desc: t.howItWorks.trust2Desc, color: 'text-gold', bg: 'bg-gold/10 border-gold/20' },
    { icon: CheckCircle, title: t.howItWorks.trust3Title, desc: t.howItWorks.trust3Desc, color: 'text-primary-light', bg: 'bg-primary/10 border-primary/20' },
    { icon: MessageSquare, title: t.howItWorks.trust4Title, desc: t.howItWorks.trust4Desc, color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20' },
  ]

  const FAQS = [
    { q: t.howItWorks.faq1q, a: t.howItWorks.faq1a },
    { q: t.howItWorks.faq2q, a: t.howItWorks.faq2a },
    { q: t.howItWorks.faq3q, a: t.howItWorks.faq3a },
    { q: t.howItWorks.faq4q, a: t.howItWorks.faq4a },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-xs font-medium mb-5">
          <Zap size={12} /> {t.howItWorks.badge}
        </div>
        <h1 className="font-display text-5xl font-bold text-text-primary mb-4">{t.howItWorks.hero}</h1>
        <p className="text-text-muted text-lg max-w-xl mx-auto">{t.howItWorks.subtitle}</p>
      </div>

      <div className="relative mb-20">
        <div className="absolute left-8 top-8 bottom-8 w-px bg-border hidden md:block" />
        <div className="space-y-6">
          {STEPS.map(({ step, icon: Icon, title, color, bg, description }) => (
            <div key={step} className="relative flex gap-6 md:gap-8">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className={`w-16 h-16 rounded-2xl border ${bg} flex flex-col items-center justify-center relative z-10`}>
                  <Icon size={22} className={color} />
                </div>
              </div>
              <div className="card flex-1 p-6 mb-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-bold tracking-widest ${color}`}>{t.howItWorks.step} {step}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary mb-2">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <h2 className="font-display text-3xl font-bold text-text-primary text-center mb-3">{t.howItWorks.trustTitle}</h2>
        <p className="text-text-muted text-center mb-10">{t.howItWorks.subtitle}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TRUST.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="card p-6 flex gap-4">
              <div className={`w-11 h-11 rounded-xl border ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon size={20} className={color} />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <h2 className="font-display text-3xl font-bold text-text-primary text-center mb-10">{t.howItWorks.faqTitle}</h2>
        <div className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <div key={q} className="card p-6">
              <h3 className="font-semibold text-text-primary mb-2">{q}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/20 p-10 text-center">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-3">{t.howItWorks.ctaTitle}</h2>
        <p className="text-text-muted mb-6">{t.howItWorks.ctaSubtitle}</p>
        <Link href="/services/wow" className="btn-primary inline-flex gap-2">
          <Zap size={16} /> {t.common.browseServices}
        </Link>
      </div>
    </div>
  )
}
