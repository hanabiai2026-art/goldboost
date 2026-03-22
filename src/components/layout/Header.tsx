'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, Menu, X, ChevronDown, User, LogOut } from 'lucide-react'
import { useCartStore, useAuthStore } from '@/store/cartStore'
import { GAMES } from '@/lib/data'
import { LanguageSelector, CurrencySelector } from '@/components/ui/LocaleSelector'
import { useT } from '@/lib/i18n'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [gamesOpen, setGamesOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const itemCount = useCartStore((s) => s.itemCount())
  const t = useT()

  useEffect(() => { setMounted(true) }, [])
  const { user, logout } = useAuthStore()

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-primary/10 border-b border-primary/20 py-1.5 text-center">
        <p className="text-xs text-primary font-medium tracking-wide">
          ⭐ Premium Boosting Service — 100% Safe &amp; Guaranteed ⭐
        </p>
      </div>

      {/* Main Header */}
      <div className="bg-bg border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Centered Crown Symbol */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl text-primary group-hover:text-primary-light transition-colors">♛</span>
              <span className="font-display font-bold text-xl text-text-primary">
                Gold<span className="text-gradient-primary">Boost</span>
              </span>
            </Link>

            {/* Desktop Nav - Centered with Gold Underlines */}
            <nav className="hidden md:flex items-center gap-8">
              {/* Games Dropdown */}
              <div className="relative">
                <button
                  onMouseEnter={() => setGamesOpen(true)}
                  onMouseLeave={() => setGamesOpen(false)}
                  className="flex items-center gap-1 px-0 py-2 text-text-muted hover:text-text-primary transition-colors text-sm font-medium border-b border-transparent hover:border-primary"
                >
                  Games <ChevronDown size={14} className={`transition-transform ${gamesOpen ? 'rotate-180' : ''}`} />
                </button>
                {gamesOpen && (
                  <div
                    onMouseEnter={() => setGamesOpen(true)}
                    onMouseLeave={() => setGamesOpen(false)}
                    className="absolute top-full left-0 mt-2 w-56 bg-surface border border-border rounded-xl shadow-card overflow-hidden"
                  >
                    {GAMES.map((game) => (
                      <Link
                        key={game.id}
                        href={`/services/${game.slug}`}
                        className="flex items-center gap-3 px-4 py-3 text-text-muted hover:text-text-primary hover:bg-surface-2 transition-colors text-sm"
                      >
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: game.color }} />
                        {game.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/services/world-of-warcraft" className="px-0 py-2 text-text-muted hover:text-text-primary transition-colors text-sm font-medium border-b border-transparent hover:border-primary">
                WoW
              </Link>
              <Link href="/services/diablo-iv" className="px-0 py-2 text-text-muted hover:text-text-primary transition-colors text-sm font-medium border-b border-transparent hover:border-primary">
                Diablo IV
              </Link>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Locale selectors */}
              <div className="hidden sm:flex items-center gap-1.5">
                <CurrencySelector />
                <LanguageSelector />
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-5 bg-border" />

              {/* Cart */}
              <Link href="/cart" className="relative p-2 text-text-muted hover:text-text-primary transition-colors">
                <ShoppingCart size={20} />
                {mounted && itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* Auth */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserOpen(!userOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-2 border border-border hover:border-primary/40 transition-all text-sm"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                      {user.name[0].toUpperCase()}
                    </div>
                    <span className="text-text-primary hidden sm:block">{user.name}</span>
                  </button>
                  {userOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-border rounded-xl shadow-card overflow-hidden">
                      <Link href="/account" className="flex items-center gap-2 px-4 py-3 text-text-muted hover:text-text-primary hover:bg-surface-2 transition-colors text-sm" onClick={() => setUserOpen(false)}>
                        <User size={14} /> {t.nav.myAccount}
                      </Link>
                      <button
                        onClick={() => { logout(); setUserOpen(false) }}
                        className="w-full flex items-center gap-2 px-4 py-3 text-error hover:bg-surface-2 transition-colors text-sm"
                      >
                        <LogOut size={14} /> {t.nav.signOut}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link href="/login" className="px-4 py-2 text-text-muted hover:text-text-primary transition-colors text-sm font-medium">
                    {t.nav.signIn}
                  </Link>
                  <Link href="/signup" className="bg-primary text-white hover:bg-primary-hover font-bold px-4 py-2 text-sm rounded-lg transition-all">
                    {t.nav.getStarted}
                  </Link>
                </div>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-border">
          <div className="px-4 py-4 space-y-1">
            {GAMES.map((game) => (
              <Link
                key={game.id}
                href={`/services/${game.slug}`}
                className="flex items-center gap-3 px-4 py-3 text-text-muted hover:text-text-primary hover:bg-surface-2 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: game.color }} />
                {game.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-border flex flex-col gap-2">
              {user ? (
                <>
                  <Link href="/account" className="px-4 py-3 text-text-muted hover:text-text-primary transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.myAccount}</Link>
                  <button onClick={() => { logout(); setMobileOpen(false) }} className="px-4 py-3 text-error text-left">{t.nav.signOut}</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="px-4 py-3 text-text-muted hover:text-text-primary transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.signIn}</Link>
                  <Link href="/signup" className="bg-primary text-white hover:bg-primary-hover font-bold px-4 py-3 text-sm rounded-lg justify-center text-center transition-all" onClick={() => setMobileOpen(false)}>{t.nav.getStarted}</Link>
                </>
              )}
              {/* Mobile locale selectors */}
              <div className="flex items-center gap-2 px-4 pt-2">
                <CurrencySelector />
                <LanguageSelector />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
