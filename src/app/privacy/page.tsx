'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { useLocaleStore } from '@/store/localeStore'

const LAST_UPDATED = 'March 2026'

const content = {
  en: {
    title: 'Privacy Policy',
    backToHome: 'Back to Home',
    lastUpdated: 'Last updated:',
    sections: [
      {
        heading: 'Introduction',
        body: 'This Privacy Policy explains how VMARK LIMITED ("we", "us", or "our") collects, uses, and safeguards your personal information when you access our website or use our services. By using our site, you consent to the practices described below.',
      },
      {
        heading: '2. Information We Collect',
        intro: 'We may collect the following types of personal and technical data:',
        bullets: [
          'Personal Information: Your name, email address, phone number, and payment details',
          'Game Account Information: Your gaming username and account credentials (only when necessary for service delivery)',
          'Technical Data: IP address, browser type, device information, and usage data via analytics tools and cookies',
        ],
      },
      {
        heading: '3. How We Use Your Information',
        intro: 'We use your information to:',
        bullets: [
          'Deliver and complete the services you requested',
          'Process transactions and ensure secure payments',
          'Provide customer support and communicate order status',
          'Improve our website functionality and user experience',
          'Detect, investigate, and prevent fraudulent or abusive activities',
        ],
      },
      {
        heading: '4. Data Sharing',
        intro: 'We do not sell or rent your personal data. We only share information with:',
        bullets: [
          'Payment processors to complete your transactions',
          'Authorized service providers assisting in delivering our services',
          'Legal authorities, when required by law, court order, or government regulation',
        ],
      },
      {
        heading: '5. Data Security',
        body: 'We implement appropriate administrative, technical, and physical safeguards to protect your data from unauthorized access, alteration, or disclosure. However, no method of transmission over the Internet is 100% secure.',
      },
      {
        heading: '6. Cookies and Tracking Technologies',
        intro: 'Our website uses cookies and similar technologies to:',
        bullets: [
          'Personalize your browsing experience',
          'Analyze traffic and improve website performance',
        ],
        body: 'You may disable cookies through your browser settings, but this may affect website functionality.',
      },
      {
        heading: '7. Your Rights',
        intro: 'You have the right to:',
        bullets: [
          'Request access to your personal data',
          'Correct any inaccuracies',
          'Request deletion of your data (subject to service or legal obligations)',
        ],
        body: 'To exercise your rights, contact us at contact@goldboost.com with your request.',
      },
      {
        heading: '8. Changes to This Policy',
        body: 'We may update this Privacy Policy from time to time. Changes will be posted on this page with the updated effective date. Continued use of our services after changes are made indicates acceptance of the revised policy.',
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
    title: '個人情報保護方針',
    backToHome: 'ホームに戻る',
    lastUpdated: '最終更新日：',
    sections: [
      {
        heading: '1. はじめに',
        body: '本プライバシーポリシーは、VMARK LIMITED（以下「当社」）が、お客様が当社ウェブサイトにアクセス、または当社サービスを利用する際に、どのように個人情報を収集、利用、保護するかについて説明するものです。当サイトをご利用いただくことで、以下に記載された内容に同意したものとみなされます。',
      },
      {
        heading: '2. 収集する情報',
        intro: '当社は、以下の個人情報および技術情報を収集する場合があります：',
        bullets: [
          '個人情報: 氏名、メールアドレス、電話番号、支払い情報',
          'ゲームアカウント情報: ゲームユーザー名およびアカウント認証情報（サービス提供に必要な場合のみ）',
          '技術情報: IPアドレス、ブラウザの種類、デバイス情報、分析ツールやCookieを通じた利用状況データ',
        ],
      },
      {
        heading: '3. 情報の利用目的',
        intro: '当社は、お客様の情報を以下の目的で利用します：',
        bullets: [
          'ご依頼いただいたサービスの提供および完了',
          '取引処理および安全な決済の確保',
          'カスタマーサポートの提供および注文状況の連絡',
          'ウェブサイト機能およびユーザー体験の向上',
          '不正行為または不適切な行為の検出、防止、調査',
        ],
      },
      {
        heading: '4. データの共有',
        intro: '当社は、お客様の個人情報を販売または貸与することはありません。以下の場合に限り、情報を共有することがあります：',
        bullets: [
          '決済処理を行うための決済代行業者',
          '当社サービスの提供を支援する認定サービスプロバイダー',
          '法律、裁判所命令、または政府規制により要求された場合の法的機関',
        ],
      },
      {
        heading: '5. データの安全管理',
        body: '当社は、個人情報を不正アクセス、改ざん、漏えいから保護するため、適切な管理的、技術的、および物理的な安全対策を講じています。ただし、インターネット上の通信方法は100％安全であるとは限りません。',
      },
      {
        heading: '6. Cookieおよび追跡技術',
        intro: '当社ウェブサイトでは、以下の目的でCookieおよび類似技術を使用しています：',
        bullets: [
          '閲覧体験の最適化',
          'トラフィック分析およびウェブサイト性能の向上',
        ],
        body: 'ブラウザ設定によりCookieを無効にすることができますが、その場合、ウェブサイトの一部機能が正常に動作しない可能性があります。',
      },
      {
        heading: '7. お客様の権利',
        intro: 'お客様には以下の権利があります：',
        bullets: [
          'ご自身の個人情報へのアクセスを請求する権利',
          '不正確な情報の訂正を求める権利',
          '法的またはサービス上の義務を除き、データ削除を請求する権利',
        ],
        body: 'これらの権利を行使する場合は、contact@goldboost.com までご連絡ください。',
      },
      {
        heading: '8. 本ポリシーの変更',
        body: '当社は、本プライバシーポリシーを随時更新する場合があります。変更内容は、有効日とともに本ページに掲載されます。変更後もサービスを継続して利用された場合、改訂後のポリシーに同意したものとみなされます。',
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
      {s.body &&
        s.body.split('\n\n').map((para, i) => (
          <p key={i} className={i > 0 ? 'mt-3' : ''}>
            {para}
          </p>
        ))}
    </div>
  )
}

export default function PrivacyPage() {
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
