'use client'

import Link from 'next/link'
import { Zap } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function NotFound() {
  const t = useT()
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 text-center">
      <div>
        <div className="font-display text-8xl font-bold text-gradient-primary mb-4">404</div>
        <h1 className="text-2xl font-bold text-text-primary mb-3">{t.notFound.title}</h1>
        <p className="text-text-muted mb-8">{t.notFound.desc}</p>
        <Link href="/" className="btn-primary px-8 py-3">
          <Zap size={16} /> {t.notFound.back}
        </Link>
      </div>
    </div>
  )
}
