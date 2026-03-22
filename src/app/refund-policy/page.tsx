'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { useLocaleStore } from '@/store/localeStore'

const LAST_UPDATED = 'March 2026'

const content = {
  en: {
    title: 'Refund Policy',
    backToHome: 'Back to Home',
    lastUpdated: 'Last updated:',
    sections: [
      {
        heading: '1. Overview',
        body: 'At VMARK LIMITED, we strive to provide reliable and high-quality digital gaming services. However, refund requests will only be considered under specific circumstances outlined below.',
      },
      {
        heading: '2. Refunds',
        intro: 'You may be eligible for a refund if:',
        bullets: [
          'Purchased points were paid for and not credited into your account',
          'A duplicate payment was made unintentionally',
          'Fraudulent transactions and/or misuse of credit card',
        ],
        intro2: 'Refunds will not be issued for the following situations:',
        bullets2: [
          'Services that are partially or fully completed',
          'A change of mind or dissatisfaction after the order has been placed and accepted',
        ],
      },
      {
        heading: '3. How to Request a Refund',
        intro: 'To request a refund, you must:',
        bullets: [
          'Email contact@goldboost.com within 7 days of your order date',
          'Provide your Order ID and a brief explanation of the reason for your request',
        ],
      },
      {
        heading: '4. Processing Time',
        intro: 'Once your refund request is reviewed and approved:',
        bullets: [
          'Refunds will be processed within 7–10 business days',
          'Refunds are issued via the original payment method only',
        ],
      },
    ],
    contact: {
      heading: 'Contact Us',
      name: 'VMARK LIMITED (DBA: Gold Boost)',
      address: 'ROOM B, 6/F., HOUSE OF CORONA, 50 HUNG TO ROAD, KWUN TONG, HONG KONG',
      email: 'contact@goldboost.com',
    },
  },
  ja: {
    title: '返金ポリシー',
    backToHome: 'ホームに戻る',
    lastUpdated: '最終更新日：',
    sections: [
      {
        heading: '1. 概要',
        body: 'VMARK LIMITED では、信頼性が高く高品質なデジタルゲームサービスの提供に努めています。ただし、返金の申請は、以下に定める特定の条件を満たす場合にのみ検討されます。',
      },
      {
        heading: '2. 返金について',
        intro: '以下の場合、返金の対象となることがあります：',
        bullets: [
          '購入済みポイントの支払いが完了しているにもかかわらず、アカウントに反映されていない場合',
          '誤って重複した支払いが行われた場合',
          '不正取引および／またはクレジットカードの不正使用が確認された場合',
        ],
        intro2: '以下の状況においては、返金は行われません：',
        bullets2: [
          'サービスが一部またはすべて完了している場合',
          '注文が確定・受理された後の自己都合によるキャンセルや不満',
        ],
      },
      {
        heading: '3. 返金の申請方法',
        intro: '返金を申請するには、以下の手順に従ってください：',
        bullets: [
          'ご注文日から7日以内に、contact@goldboost.com 宛にメールを送信してください',
          'メールには注文IDおよび返金申請の理由を簡潔に記載してください',
        ],
      },
      {
        heading: '4. 返金処理期間',
        intro: '返金申請が審査・承認された後：',
        bullets: [
          '返金は7〜10営業日以内に処理されます',
          '返金は、原則としてご購入時と同じ支払い方法にて行われます',
        ],
      },
    ],
    contact: {
      heading: 'お問い合わせ',
      name: 'VMARK LIMITED（DBA: Gold Boost）',
      address: 'ROOM B, 6/F., HOUSE OF CORONA, 50 HUNG TO ROAD, KWUN TONG, HONG KONG',
      email: 'contact@goldboost.com',
    },
  },
}

type SectionType = {
  heading: string
  body?: string
  intro?: string
  intro2?: string
  bullets?: string[]
  bullets2?: string[]
}

function Section({ s }: { s: SectionType }) {
  return (
    <div className="card p-6">
      <h2 className="font-semibold text-text-primary text-lg mb-3">{s.heading}</h2>
      {s.intro && <p className="mb-3">{s.intro}</p>}
      {s.bullets && (
        <ul className="space-y-2 pl-4 mb-3">
          {s.bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-success mt-1">✓</span> {b}
            </li>
          ))}
        </ul>
      )}
      {s.intro2 && <p className="mb-3 mt-4">{s.intro2}</p>}
      {s.bullets2 && (
        <ul className="space-y-2 pl-4 mb-3">
          {s.bullets2.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-red-400 mt-1">✗</span> {b}
            </li>
          ))}
        </ul>
      )}
      {s.body && <p>{s.body}</p>}
    </div>
  )
}

export default function RefundPolicyPage() {
  const language = useLocaleStore((s) => s.language)
  const hasHydrated = useLocaleStore((s) => s._hasHydrated)
  const lang = hasHydrated ? language : 'en'
  const c = content[lang]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8">
        <ChevronLeft size={16} /> {c.backToHome}
      </Link>
      <div className="mb-10">
        <h1 className="font-display text-4xl font-bold text-text-primary mb-3">{c.title}</h1>
        <p className="text-text-dim text-sm">{c.lastUpdated} {LAST_UPDATED}</p>
      </div>
      <div className="space-y-8 text-text-muted leading-relaxed">
        {c.sections.map((s, i) => (
          <Section key={i} s={s} />
        ))}
        <div className="card p-6 border-primary/20 bg-primary/5">
          <h2 className="font-semibold text-text-primary text-lg mb-3">{c.contact.heading}</h2>
          <p className="mb-1"><strong className="text-text-primary">{c.contact.name}</strong></p>
          <p className="mb-1">{c.contact.address}</p>
          <p>
            Email:{' '}
            <a href={`mailto:${c.contact.email}`} className="text-primary hover:underline">
              {c.contact.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
