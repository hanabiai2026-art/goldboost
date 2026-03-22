'use client'

import { useState } from 'react'
import { MapPin, Building2, Mail, Send, CheckCircle } from 'lucide-react'
import { useT } from '@/lib/i18n'

export default function ContactPage() {
  const t = useT()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const INFO_CARDS = [
    {
      icon: MapPin,
      label: t.contact.addressTitle,
      value: t.contact.address,
      color: 'text-primary-light',
      bg: 'bg-primary/10 border-primary/20',
    },
    {
      icon: Building2,
      label: t.contact.companyTitle,
      value: `${t.contact.company}\n(${t.contact.dba})`,
      color: 'text-gold',
      bg: 'bg-gold/10 border-gold/20',
    },
    {
      icon: Mail,
      label: t.contact.emailTitle,
      value: t.contact.email,
      href: `mailto:${t.contact.email}`,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10 border-cyan-400/20',
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="font-display text-5xl font-bold text-text-primary mb-4">{t.contact.hero}</h1>
        <p className="text-text-muted text-lg">{t.contact.subtitle}</p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
        {INFO_CARDS.map(({ icon: Icon, label, value, href, color, bg }) => (
          <div key={label} className="card p-6 flex flex-col items-center text-center gap-4">
            <div className={`w-12 h-12 rounded-xl border ${bg} flex items-center justify-center`}>
              <Icon size={20} className={color} />
            </div>
            <div>
              <p className="font-semibold text-text-primary mb-2">{label}</p>
              {href ? (
                <a href={href} className="text-text-muted text-sm hover:text-primary transition-colors">
                  {value}
                </a>
              ) : (
                <p className="text-text-muted text-sm whitespace-pre-line">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="card p-8 max-w-2xl mx-auto">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-2 text-center">
          {t.contact.formTitle}
        </h2>
        <p className="text-text-muted text-sm text-center mb-8">
          {t.contact.formSubtitle}
        </p>

        {submitted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-success/10 border border-success/20 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={32} className="text-success" />
            </div>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-2">{t.contact.successTitle}</h3>
            <p className="text-text-muted">{t.contact.successDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">{t.contact.nameLabel} *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-dim text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">{t.contact.emailLabel} *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-dim text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.contact.subjectLabel} *</label>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder={t.contact.subjectPlaceholder}
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-dim text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1.5">{t.contact.messageLabel} *</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder={t.contact.messagePlaceholder}
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-dim text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-base transition-all flex items-center justify-center gap-2 hover:shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {t.contact.sending}
                </span>
              ) : (
                <>
                  <Send size={16} /> {t.contact.send}
                </>
              )}
            </button>
          </form>
        )}
      </div>

    </div>
  )
}
