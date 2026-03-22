'use client'

import Link from 'next/link'
import { ChevronLeft, Briefcase } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function CareersPage() {
  const t = useT()
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8">
        <ChevronLeft size={16} /> {t.comingSoon.back}
      </Link>

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-xs font-medium mb-4">
          <Briefcase size={12} /> {t.comingSoon.title}
        </div>
        <h1 className="font-display text-4xl font-bold text-text-primary mb-4">{t.footer.careers}</h1>
        <p className="text-text-muted text-lg">{t.comingSoon.desc}</p>
      </div>

      <div className="card p-8 text-center py-20">
        <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Briefcase size={28} className="text-primary-light" />
        </div>
        <h2 className="font-display text-2xl font-bold text-text-primary mb-3">{t.comingSoon.title}</h2>
        <p className="text-text-muted max-w-sm mx-auto">{t.comingSoon.desc}</p>
      </div>
    </div>
  )
}
