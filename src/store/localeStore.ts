'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Language = 'en' | 'ja'
export type Currency = 'USD' | 'JPY'

interface LocaleStore {
  language: Language
  currency: Currency
  _hasHydrated: boolean
  setLanguage: (lang: Language) => void
  setCurrency: (currency: Currency) => void
  setHasHydrated: (val: boolean) => void
}

export const useLocaleStore = create<LocaleStore>()(
  persist(
    (set) => ({
      language: 'en',
      currency: 'USD',
      _hasHydrated: false,
      setLanguage: (language) => set({ language }),
      setCurrency: (currency) => set({ currency }),
      setHasHydrated: (val) => set({ _hasHydrated: val }),
    }),
    {
      name: 'goldboost-locale',
      // Safe storage: returns null on server (no window), reads localStorage on client
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        }
      }),
      // Only persist user-facing state, not the internal hydration flag
      partialize: (state) => ({ language: state.language, currency: state.currency }),
      // Mark store as hydrated after localStorage is read on client
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
)
