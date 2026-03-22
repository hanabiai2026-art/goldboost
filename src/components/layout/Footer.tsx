'use client'

import Link from 'next/link'
import { Zap, Mail } from 'lucide-react'
import { GAMES } from '@/lib/data'
import { useT } from '@/lib/i18n'

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.1.136 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export default function Footer() {
  const t = useT()

  const COMPANY_LINKS = [
    { label: t.footer.about, href: '/about' },
    { label: t.footer.howItWorks, href: '/how-it-works' },
    { label: t.footer.careers, href: '/careers' },
    { label: t.footer.blog, href: '/blog' },
    { label: t.footer.affiliate, href: '/affiliate' },
  ]

  const SUPPORT_LINKS = [
    { label: t.footer.faq, href: '/faq' },
    { label: t.footer.contact, href: '/contact' },
    { label: t.footer.terms, href: '/terms' },
    { label: t.footer.privacy, href: '/privacy' },
    { label: t.footer.refund, href: '/refund-policy' },
    { label: t.footer.delivery, href: '/delivery-policy' },
  ]

  return (
    <footer className="bg-surface border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-text-primary">
                Gold<span className="text-gradient-primary">Boost</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Discord"
                className="w-9 h-9 bg-surface-2 border border-border rounded-lg flex items-center justify-center text-text-muted hover:text-indigo-400 hover:border-indigo-400/40 transition-all"
              >
                <DiscordIcon />
              </a>
              <a
                href="mailto:support@goldboost.com"
                aria-label="Email"
                className="w-9 h-9 bg-surface-2 border border-border rounded-lg flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/40 transition-all"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Games */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">{t.nav.games}</h3>
            <ul className="space-y-3">
              {GAMES.map((game) => (
                <li key={game.id}>
                  <Link
                    href={`/services/${game.slug}`}
                    className="text-text-muted hover:text-text-primary transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: game.color }} />
                    {game.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">{t.footer.company}</h3>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-text-primary transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">{t.footer.support}</h3>
            <ul className="space-y-3">
              {SUPPORT_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-text-primary transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glow-line my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-dim">
          <p>© 2026 GoldBoost. {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span>{t.footer.allSystems}</span>
            </div>
            <span>🔒 SSL Secured</span>
            <span>⚡ 24/7 {t.footer.support}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
