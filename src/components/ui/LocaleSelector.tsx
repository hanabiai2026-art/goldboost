'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLocaleStore, type Language, type Currency } from '@/store/localeStore'

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
]

const CURRENCIES: { code: Currency; label: string; symbol: string }[] = [
  { code: 'USD', label: 'USD', symbol: '$' },
  { code: 'JPY', label: 'JPY', symbol: '¥' },
]

function Dropdown<T extends string>({
  value,
  options,
  onChange,
  renderSelected,
  renderOption,
}: {
  value: T
  options: { code: T; label: string }[]
  onChange: (val: T) => void
  renderSelected: (opt: { code: T; label: string }) => React.ReactNode
  renderOption: (opt: { code: T; label: string }) => React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selected = options.find((o) => o.code === value)!

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-text-muted hover:text-text-primary bg-surface-2 border border-border rounded-lg hover:border-border-light transition-all"
      >
        {renderSelected(selected)}
        <ChevronDown size={11} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 min-w-[110px] bg-surface border border-border rounded-xl shadow-card overflow-hidden z-50">
          {options.map((opt) => (
            <button
              key={opt.code}
              onClick={() => { onChange(opt.code); setOpen(false) }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors
                ${opt.code === value
                  ? 'text-primary-light bg-primary/10'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-2'
                }`}
            >
              {renderOption(opt)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function LanguageSelector() {
  const { language, setLanguage } = useLocaleStore()

  return (
    <Dropdown
      value={language}
      options={LANGUAGES}
      onChange={setLanguage}
      renderSelected={(opt) => {
        const lang = LANGUAGES.find((l) => l.code === opt.code)!
        return (
          <>
            <span>{lang.flag}</span>
            <span>{opt.code.toUpperCase()}</span>
          </>
        )
      }}
      renderOption={(opt) => {
        const lang = LANGUAGES.find((l) => l.code === opt.code)!
        return (
          <>
            <span>{lang.flag}</span>
            <span>{lang.label}</span>
          </>
        )
      }}
    />
  )
}

export function CurrencySelector() {
  const { currency, setCurrency } = useLocaleStore()

  return (
    <Dropdown
      value={currency}
      options={CURRENCIES}
      onChange={setCurrency}
      renderSelected={(opt) => {
        const cur = CURRENCIES.find((c) => c.code === opt.code)!
        return (
          <>
            <span className="font-bold text-text-primary">{cur.symbol}</span>
            <span>{opt.code}</span>
          </>
        )
      }}
      renderOption={(opt) => {
        const cur = CURRENCIES.find((c) => c.code === opt.code)!
        return (
          <>
            <span className="font-bold w-4">{cur.symbol}</span>
            <span>{cur.label}</span>
          </>
        )
      }}
    />
  )
}
