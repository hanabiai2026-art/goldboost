'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, Zap, Shield, Clock, CreditCard, MessageSquare, User } from 'lucide-react'
import { useT } from '@/lib/i18n'

function FAQSection({
  icon: Icon, iconColor, iconBg, title, items, openId, toggle,
}: {
  icon: React.ElementType; iconColor: string; iconBg: string; title: string
  items: { id: string; q: string; a: string }[]; openId: string | null; toggle: (id: string) => void
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-9 h-9 rounded-lg border ${iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={16} className={iconColor} />
        </div>
        <h2 className="font-display text-xl font-bold text-text-primary">{title}</h2>
      </div>
      <div className="space-y-2">
        {items.map(({ id, q, a }) => (
          <div key={id} className="card overflow-hidden">
            <button onClick={() => toggle(id)} className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-surface-2/50 transition-colors">
              <span className="font-medium text-text-primary text-sm">{q}</span>
              <ChevronDown size={16} className={`text-text-muted flex-shrink-0 transition-transform duration-200 ${openId === id ? 'rotate-180' : ''}`} />
            </button>
            {openId === id && (
              <div className="px-5 pb-5 text-text-muted text-sm leading-relaxed border-t border-border pt-4">{a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function FAQPage() {
  const t = useT()
  const [openId, setOpenId] = useState<string | null>(null)
  const toggle = (id: string) => setOpenId(openId === id ? null : id)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-14">
        <h1 className="font-display text-5xl font-bold text-text-primary mb-4">{t.faq.hero}</h1>
        <p className="text-text-muted text-lg">
          {t.faq.subtitle}. {t.faq.contactPrompt}{' '}
          <Link href="/contact" className="text-primary hover:underline">{t.faq.contactLink}</Link>.
        </p>
      </div>

      <FAQSection icon={Shield} iconColor="text-success" iconBg="bg-success/10 border-success/20" title={t.faq.cat1}
        items={[
          { id: 's1q1', q: t.faq.s1q1, a: t.faq.s1a1 },
          { id: 's1q2', q: t.faq.s1q2, a: t.faq.s1a2 },
          { id: 's1q3', q: t.faq.s1q3, a: t.faq.s1a3 },
        ]}
        openId={openId} toggle={toggle}
      />

      <FAQSection icon={Zap} iconColor="text-primary-light" iconBg="bg-primary/10 border-primary/20" title={t.faq.cat2}
        items={[
          { id: 's2q1', q: t.faq.s2q1, a: t.faq.s2a1 },
          { id: 's2q2', q: t.faq.s2q2, a: t.faq.s2a2 },
          { id: 's2q3', q: t.faq.s2q3, a: t.faq.s2a3 },
        ]}
        openId={openId} toggle={toggle}
      />

      <FAQSection icon={User} iconColor="text-cyan-400" iconBg="bg-cyan-400/10 border-cyan-400/20" title={t.faq.cat3}
        items={[
          { id: 's3q1', q: t.faq.s3q1, a: t.faq.s3a1 },
          { id: 's3q2', q: t.faq.s3q2, a: t.faq.s3a2 },
        ]}
        openId={openId} toggle={toggle}
      />

      <FAQSection icon={CreditCard} iconColor="text-gold" iconBg="bg-gold/10 border-gold/20" title={t.faq.cat4}
        items={[
          { id: 's4q1', q: t.faq.s4q1, a: t.faq.s4a1 },
          { id: 's4q2', q: t.faq.s4q2, a: t.faq.s4a2 },
          { id: 's4q3', q: t.faq.s4q3, a: t.faq.s4a3 },
        ]}
        openId={openId} toggle={toggle}
      />

      <FAQSection icon={Clock} iconColor="text-purple-400" iconBg="bg-purple-400/10 border-purple-400/20" title={t.faq.cat5}
        items={[
          { id: 's5q1', q: t.faq.s5q1, a: t.faq.s5a1 },
          { id: 's5q2', q: t.faq.s5q2, a: t.faq.s5a2 },
          { id: 's5q3', q: t.faq.s5q3, a: t.faq.s5a3 },
        ]}
        openId={openId} toggle={toggle}
      />

      <FAQSection icon={MessageSquare} iconColor="text-emerald-400" iconBg="bg-emerald-400/10 border-emerald-400/20" title={t.faq.cat6}
        items={[
          { id: 's6q1', q: t.faq.s6q1, a: t.faq.s6a1 },
          { id: 's6q2', q: t.faq.s6q2, a: t.faq.s6a2 },
        ]}
        openId={openId} toggle={toggle}
      />

      <div className="mt-14 rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/20 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-2">{t.faq.contactPrompt}</h2>
        <p className="text-text-muted mb-5">{t.faq.subtitle}</p>
        <Link href="/contact" className="btn-primary inline-flex gap-2">
          <MessageSquare size={16} /> {t.faq.contactLink}
        </Link>
      </div>
    </div>
  )
}
