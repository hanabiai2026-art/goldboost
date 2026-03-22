'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { User, Package, Settings, LogOut, ChevronRight, Clock, CheckCircle, Zap, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/store/cartStore'
import { useT } from '@/lib/i18n'
import { useCurrency } from '@/lib/currency'

const MOCK_ORDERS = [
  { id: 'ER-A1B2C3', service: 'Mythic+ Dungeon Boost', game: 'World of Warcraft', status: 'completed', total: 39.98, date: '2024-01-15', config: { 'Key Level': '+10', 'Quantity': '2 Runs' } },
  { id: 'ER-D4E5F6', service: 'Rank Boost', game: 'League of Legends', status: 'in_progress', total: 12.99, date: '2024-01-18', config: { 'Current Rank': 'Gold', 'Desired Rank': 'Platinum', 'Server': 'EUW' } },
  { id: 'ER-G7H8I9', service: 'PvP Rating Boost', game: 'World of Warcraft', status: 'paid', total: 34.99, date: '2024-01-20', config: { 'Desired Rating': '1800', 'Bracket': '2v2' } },
]

type Tab = 'orders' | 'profile'

export default function AccountPage() {
  const t = useT()
  const fmt = useCurrency()
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuthStore()
  const [tab, setTab] = useState<Tab>('orders')
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '', discord: '' })
  const [saved, setSaved] = useState(false)

  const STATUS_CONFIG = {
    pending: { label: t.account.statusPending, color: 'text-text-dim', bg: 'bg-text-dim/10', icon: Clock },
    paid: { label: t.account.statusStarting, color: 'text-gold', bg: 'bg-gold/10', icon: Zap },
    in_progress: { label: t.account.statusInProgress, color: 'text-primary-light', bg: 'bg-primary/10', icon: Zap },
    completed: { label: t.account.statusCompleted, color: 'text-success', bg: 'bg-success/10', icon: CheckCircle },
    cancelled: { label: t.account.statusCancelled, color: 'text-error', bg: 'bg-error/10', icon: AlertCircle },
  }

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!user) return null

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-surface border border-border rounded-2xl p-5 sticky top-24">
            {/* User */}
            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary-light font-bold text-lg">
                {user.name[0].toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-text-primary">{user.name}</div>
                <div className="text-text-dim text-xs truncate max-w-[140px]">{user.email}</div>
              </div>
            </div>

            {/* Nav */}
            <nav className="space-y-1">
              {[
                { id: 'orders' as Tab, icon: Package, label: t.account.myOrders },
                { id: 'profile' as Tab, icon: Settings, label: t.account.profileSettings },
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    tab === id
                      ? 'bg-primary/10 text-primary-light border border-primary/20'
                      : 'text-text-muted hover:text-text-primary hover:bg-surface-2'
                  }`}
                >
                  <Icon size={16} /> {label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-all"
              >
                <LogOut size={16} /> {t.account.signOut}
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {tab === 'orders' && (
            <div>
              <h1 className="font-display text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                <Package size={22} /> {t.account.myOrders}
              </h1>

              {MOCK_ORDERS.length === 0 ? (
                <div className="card text-center py-12">
                  <Package size={40} className="text-text-dim mx-auto mb-4" />
                  <h2 className="text-text-primary font-semibold mb-2">{t.account.noOrders}</h2>
                  <p className="text-text-muted text-sm mb-6">{t.account.noOrdersDesc}</p>
                  <Link href="/" className="btn-primary inline-flex">{t.account.browseServices}</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {MOCK_ORDERS.map((order) => {
                    const statusCfg = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG]
                    const StatusIcon = statusCfg.icon
                    return (
                      <div key={order.id} className="card hover:border-primary/30 transition-colors">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono text-text-dim text-xs">{order.id}</span>
                              <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${statusCfg.color} ${statusCfg.bg}`}>
                                <StatusIcon size={11} /> {statusCfg.label}
                              </span>
                            </div>
                            <h3 className="font-semibold text-text-primary">{order.service}</h3>
                            <p className="text-text-muted text-sm">{order.game}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="font-bold text-text-primary text-lg">{fmt(order.total)}</div>
                            <div className="text-text-dim text-xs">{order.date}</div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(order.config).map(([k, v]) => (
                            <span key={k} className="text-xs bg-surface-2 border border-border rounded-full px-2 py-0.5 text-text-muted">
                              {k}: {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div>
              <h1 className="font-display text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                <Settings size={22} /> {t.account.profileSettings}
              </h1>
              <form onSubmit={handleSaveProfile} className="card space-y-5">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{t.account.fullName}</label>
                  <input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{t.account.emailAddress}</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">
                    {t.account.discordLabel} <span className="text-text-dim">{t.account.discordNote}</span>
                  </label>
                  <input
                    value={profileForm.discord}
                    onChange={(e) => setProfileForm({ ...profileForm, discord: e.target.value })}
                    placeholder={t.account.discordPlaceholder}
                    className="input-field"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className={`btn-primary px-8 py-3 ${saved ? 'bg-success hover:bg-success' : ''}`}
                  >
                    {saved ? <><CheckCircle size={16} /> {t.account.saved}</> : t.account.saveChanges}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
