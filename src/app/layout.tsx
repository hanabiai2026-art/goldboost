import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'GoldBoost — Premium Game Boosting',
  description: 'Premium game boosting for WoW, LoL, Valorant & Diablo IV. Elite results, every time.',
  keywords: 'game boost, rank boost, WoW boost, LoL boost, Valorant boost, Diablo 4 boost, mythic plus, carry',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-text-primary">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
