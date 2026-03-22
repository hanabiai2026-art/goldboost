'use client'

import Link from 'next/link'
import { CheckCircle, MessageCircle, Package, ArrowRight, Zap, Clock } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const t = useT()
  const { id } = params

  const STEPS = [
    { icon: Zap, title: t.order.step1Title, desc: t.order.step1Desc, color: 'text-gold' },
    { icon: MessageCircle, title: t.order.step2Title, desc: t.order.step2Desc, color: 'text-indigo-400' },
    { icon: Clock, title: t.order.step3Title, desc: t.order.step3Desc, color: 'text-cyan' },
    { icon: CheckCircle, title: t.order.step4Title, desc: t.order.step4Desc, color: 'text-success' },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      {/* Success Animation */}
      <div className="relative mb-10">
        <div className="w-24 h-24 bg-success/10 border-2 border-success/40 rounded-full flex items-center justify-center mx-auto animate-pulse-slow">
          <CheckCircle size={48} className="text-success" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 border border-success/20 rounded-full animate-ping opacity-30" />
        </div>
      </div>

      <div className="mb-2 text-success font-semibold text-sm uppercase tracking-widest">{t.order.confirmed}</div>
      <h1 className="font-display text-4xl font-bold text-text-primary mb-3">
        {t.order.allSet}
      </h1>
      <p className="text-text-muted mb-2">
        {t.order.placed} <span className="font-mono text-primary-light font-semibold">{id}</span> {t.order.placedSuffix}
      </p>
      <p className="text-text-muted mb-10">{t.order.startTime}</p>

      {/* Next Steps */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-8 text-left">
        <h2 className="font-semibold text-text-primary mb-5 text-center">{t.order.whatsNext}</h2>
        <div className="space-y-4">
          {STEPS.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className={`w-8 h-8 rounded-lg bg-surface-2 flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={16} />
              </div>
              <div>
                <div className="font-medium text-text-primary text-sm mb-0.5">{title}</div>
                <div className="text-text-muted text-sm">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order ID */}
      <div className="bg-surface-2 border border-border rounded-xl px-6 py-4 mb-8 font-mono text-text-muted text-sm">
        {t.order.orderIdLabel} <span className="text-text-primary font-semibold">{id}</span>
        <div className="text-xs text-text-dim mt-1">{t.order.saveId}</div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/account" className="btn-primary px-8 py-3">
          <Package size={16} /> {t.order.viewOrders}
        </Link>
        <Link href="/" className="btn-secondary px-8 py-3">
          {t.order.browseMore} <ArrowRight size={16} />
        </Link>
      </div>

      {/* Support */}
      <p className="text-text-dim text-sm mt-10">
        {t.order.supportText}{' '}
        <a href="/contact" className="text-primary-light hover:text-primary transition-colors">{t.order.contactUs}</a>
      </p>
    </div>
  )
}
