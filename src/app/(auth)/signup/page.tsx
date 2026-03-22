'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Zap, Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuthStore } from '@/store/cartStore'
import { useT } from '@/lib/i18n'

export default function SignupPage() {
  const router = useRouter()
  const t = useT()
  const login = useAuthStore((s) => s.login)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [agreed, setAgreed] = useState(false)
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const passwordStrength = (pw: string) => {
    if (pw.length === 0) return 0
    let score = 0
    if (pw.length >= 8) score++
    if (/[A-Z]/.test(pw)) score++
    if (/[0-9]/.test(pw)) score++
    if (/[^A-Za-z0-9]/.test(pw)) score++
    return score
  }

  const strengthColors = ['', 'bg-error', 'bg-warning', 'bg-gold', 'bg-success']
  const strengthLabels = ['', t.auth.pwWeak, t.auth.pwFair, t.auth.pwGood, t.auth.pwStrong]
  const strength = passwordStrength(form.password)

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t.auth.errName
    if (!form.email.includes('@')) errs.email = t.auth.errEmail
    if (form.password.length < 8) errs.password = t.auth.errPassword
    if (form.password !== form.confirm) errs.confirm = t.auth.errConfirm
    if (!agreed) errs.agreed = t.auth.errAgreed
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    login({ id: Date.now().toString(), name: form.name, email: form.email })
    router.push('/account')
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative w-full max-w-md">
        <div className="bg-surface border border-border rounded-2xl p-8 shadow-card">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <span className="font-display font-bold text-2xl">Elite<span className="text-gradient-primary">Rank</span></span>
            </Link>
            <h1 className="text-2xl font-bold text-text-primary mb-2">{t.auth.signupTitle}</h1>
            <p className="text-text-muted text-sm">{t.auth.signupSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.auth.fullName}</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                <input type="text" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder={t.auth.namePlaceholder} className={`input-field pl-10 ${errors.name ? 'border-error' : ''}`} />
              </div>
              {errors.name && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.auth.emailLabel}</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder={t.auth.emailPlaceholder} className={`input-field pl-10 ${errors.email ? 'border-error' : ''}`} />
              </div>
              {errors.email && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.auth.passwordLabel}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={(e) => set('password', e.target.value)} placeholder={t.auth.passwordPlaceholder} className={`input-field pl-10 pr-10 ${errors.password ? 'border-error' : ''}`} />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dim hover:text-text-muted transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= strength ? strengthColors[strength] : 'bg-border'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-text-dim">{strengthLabels[strength]} {t.auth.pwSuffix}</p>
                </div>
              )}
              {errors.password && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.auth.confirmPassword}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                <input type="password" value={form.confirm} onChange={(e) => set('confirm', e.target.value)} placeholder={t.auth.confirmPlaceholder} className={`input-field pl-10 pr-10 ${errors.confirm ? 'border-error' : form.confirm && form.confirm === form.password ? 'border-success' : ''}`} />
                {form.confirm && form.confirm === form.password && <CheckCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-success" />}
              </div>
              {errors.confirm && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.confirm}</p>}
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 accent-primary" />
                <span className="text-sm text-text-muted">
                  {t.auth.agreePrefix}{' '}
                  <a href="/terms" className="text-primary-light hover:text-primary transition-colors">{t.auth.termsLink}</a>
                  {' '}{t.auth.andText}{' '}
                  <a href="/privacy" className="text-primary-light hover:text-primary transition-colors">{t.auth.privacyLink}</a>
                </span>
              </label>
              {errors.agreed && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.agreed}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed mt-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {t.auth.creating}
                </span>
              ) : t.auth.createAccount}
            </button>
          </form>

          <p className="text-center text-sm text-text-muted mt-6">
            {t.auth.alreadyHave}{' '}
            <Link href="/login" className="text-primary-light hover:text-primary font-medium transition-colors">{t.auth.signInLink}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
