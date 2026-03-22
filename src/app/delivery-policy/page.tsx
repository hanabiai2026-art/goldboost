'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { useLocaleStore } from '@/store/localeStore'

const LAST_UPDATED = 'March 2026'

const content = {
  en: {
    title: 'Delivery Policy',
    backToHome: 'Back to Home',
    lastUpdated: 'Last updated:',
    sections: [
      {
        heading: '1. Service Start Time',
        body: 'At VMARK LIMITED, we are committed to delivering high-quality services.',
      },
      {
        heading: '2. Estimated Fulfilment Timeframe',
        intro: 'Typical delivery timeframes by service type:',
        bullets: [
          'Boosting Services: Fulfilled within 1–3 business days',
          'Coaching Sessions: Scheduled within 24–48 hours',
          'Coaching Session Utilization: Once the coaching/boosting session is scheduled, customers are expected to utilize the service within 24–48 hours. If the session is not utilized within this period, the session will be considered forfeited. Coaching is a one-off service.',
        ],
      },
      {
        heading: '3. Notes',
        bullets: [
          'Actual delivery times may vary',
          'All services are delivered digitally',
          'Customers will be informed of any changes',
        ],
      },
      {
        heading: '4. Delivery Method',
        bullets: [
          'Email confirmation',
          'In-game execution',
          'Temporary account access',
          'Scheduled voice or video calls',
        ],
      },
      {
        heading: '5. Order Updates',
        bullets: [
          'Email notifications',
          'User dashboard',
        ],
      },
      {
        heading: '6. Delivery Delays',
        intro: 'VMARK LIMITED is not responsible for delays caused by:',
        bullets: [
          'Incorrect account information',
          'Game server maintenance',
          'Unforeseen circumstances',
        ],
      },
      {
        heading: '7. Service Completion',
        bullets: [
          'Email notification',
          'Direct message',
        ],
        body: 'You may also be asked to confirm completion.',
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
    title: '配送ポリシー',
    backToHome: 'ホームに戻る',
    lastUpdated: '最終更新日：',
    sections: [
      {
        heading: '1. サービス開始時期',
        body: 'VMARK LIMITED では、高品質なサービスを提供することをお約束します。',
      },
      {
        heading: '2. 提供予定期間',
        intro: 'サービス種別ごとの一般的な提供目安は以下のとおりです：',
        bullets: [
          'ブースティングサービス: 1〜3営業日以内に完了',
          'コーチングセッション: 24〜48時間以内にスケジュール設定',
          'コーチングセッションの利用: コーチング/ブーストセッションが予定されると、お客様は24〜48時間以内にサービスを利用することが期待されます。この期間内にセッションが利用されない場合、セッションは没収されたとみなされます。コーチングは一回限りのサービスです。',
        ],
      },
      {
        heading: '3. 注意事項',
        bullets: [
          '実際の提供時間は変動する場合があります',
          'すべてのサービスはデジタルで提供されます',
          'お客様には変更があれば適宜ご案内いたします',
        ],
      },
      {
        heading: '4. 提供方法',
        bullets: [
          'メールによる確認',
          'ゲーム内対応',
          '一時的なアカウントアクセス',
          '音声またはビデオ通話のスケジュール',
        ],
      },
      {
        heading: '5. 注文状況の更新',
        bullets: [
          'メール通知',
          'ユーザーダッシュボード',
        ],
      },
      {
        heading: '6. 提供遅延',
        intro: 'VMARK LIMITED は、以下の要因によって発生する遅延について責任を負いません：',
        bullets: [
          '誤ったアカウント情報',
          'ゲームサーバーのメンテナンス',
          '予期せぬ事態',
        ],
      },
      {
        heading: '7. サービス完了',
        bullets: [
          'メール通知',
          'ダイレクトメッセージ',
        ],
        body: 'サービス内容に応じて、完了確認をお願いする場合があります。',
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
  bullets?: string[]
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
              <span className="text-primary mt-1">•</span> {b}
            </li>
          ))}
        </ul>
      )}
      {s.body && <p className="mt-2">{s.body}</p>}
    </div>
  )
}

export default function DeliveryPolicyPage() {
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
