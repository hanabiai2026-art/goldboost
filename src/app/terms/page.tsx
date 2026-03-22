'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { useLocaleStore } from '@/store/localeStore'

const LAST_UPDATED = 'March 2026'

const content = {
  en: {
    title: 'Terms of Service',
    backToHome: 'Back to Home',
    lastUpdated: 'Last updated:',
    sections: [
      {
        heading: 'Introduction',
        body: 'Welcome to VMARK LIMITED. By accessing or using our website and services, you agree to comply with these Terms and Conditions. Please read them carefully before placing any orders or using our services.',
      },
      {
        heading: '2. Eligibility',
        intro: 'To use our services, you must:',
        bullets: [
          'Be at least 18 years old, or have the consent of a parent or legal guardian',
          'Provide accurate and up-to-date personal and payment information',
          "Not be prohibited from receiving such services under applicable laws or game publishers' policies",
        ],
      },
      {
        heading: '3. Services Offered',
        intro: 'We provide the following digital gaming services:',
        bullets: ['Game account boosting', 'Personalized coaching sessions'],
        body: 'These services are designed to enhance your progress and experience in supported games.\n\nAll points purchased are valid for 180 days from date of purchase.',
      },
      {
        heading: '4. User Obligations',
        intro: 'When using our services, you agree to:',
        bullets: [
          'Keep your account login credentials confidential',
          'Avoid engaging in any activity that violates the terms of service of the game being boosted',
          'Not use our services for unlawful purposes or abusive behaviour, including harassment or spamming',
        ],
      },
      {
        heading: '5. Orders and Payment',
        bullets: [
          'All payments must be completed via our approved methods before any service begins',
          'VMARK LIMITED reserves the right to cancel or decline any order at our discretion, including suspected fraud or policy violations',
          'Payments are accepted in Japanese Yen (¥JPY) and US Dollars ($USD)',
        ],
      },
      {
        heading: '6. Refund Policy',
        intro: 'Refunds may be provided under the following circumstances:',
        bullets: [
          'Purchased points were paid for and not credited into your account',
          'A duplicate payment was made unintentionally',
          'Fraudulent transactions and/or misuse of credit card',
        ],
        intro2: 'Refunds will not be issued if:',
        bullets2: [
          'Part of the service has already been delivered and/or completed',
          'All points purchased are final and non-refundable with the only exceptions stated above.',
          'Eligible refunds are only applicable to purchased points. All bonus points are non-refundable.',
        ],
        body: 'To request a refund, email contact@goldboost.com with your Order ID and reason for the request.',
      },
      {
        heading: '7. Account Access',
        intro: 'For account boosting or similar services, you agree to:',
        bullets: [
          'Grant temporary access to your game account, if required',
          'Avoid logging into the account while service is ongoing, unless instructed otherwise',
        ],
      },
      {
        heading: '8. Disclaimers',
        bullets: [
          'VMARK LIMITED is not affiliated with or endorsed by any game publisher or developer',
          'All trademarks, game names, and associated content remain the property of their respective owners',
        ],
      },
      {
        heading: '9. Limitation of Liability',
        intro: 'To the maximum extent permitted by law, VMARK LIMITED shall not be held liable for:',
        bullets: [
          'Indirect or consequential losses',
          'Account penalties or bans imposed by the game provider',
          'Loss of data or progress during service delivery',
        ],
      },
      {
        heading: '10. Termination of Service',
        body: 'We reserve the right to suspend or terminate service to any user who violates these Terms and Conditions.',
      },
      {
        heading: '11. Intellectual Property',
        body: 'All content, branding, and materials on the VMARK LIMITED website are owned by VMARK LIMITED or its licensors. Unauthorized reproduction or use is prohibited.',
      },
      {
        heading: '12. Modifications',
        body: 'We may update these Terms at any time. Continued use of our services indicates your acceptance of any revised terms.',
      },
      {
        heading: '13. Governing Law',
        body: 'These Terms are governed by the laws of Hong Kong.',
      },
      {
        heading: 'Note',
        body: 'Charges for services purchased through our website will appear as "Gold Boost" on your credit card or bank statement.',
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
    title: 'ご利用規約',
    backToHome: 'ホームに戻る',
    lastUpdated: '最終更新日：',
    sections: [
      {
        heading: '1. はじめに',
        body: 'VMARK LIMITED へようこそ。当社のウェブサイトおよびサービスにアクセスまたは利用することにより、お客様は本利用規約に同意したものとみなされます。ご注文またはサービス利用の前に、必ず内容をよくお読みください。',
      },
      {
        heading: '2. 利用資格',
        intro: '当社のサービスを利用するには、以下の条件を満たす必要があります：',
        bullets: [
          '18歳以上であること、または親権者もしくは法定代理人の同意を得ていること',
          '正確かつ最新の個人情報および支払い情報を提供すること',
          '適用される法律またはゲーム提供会社のポリシーにより、サービス利用を禁止されていないこと',
        ],
      },
      {
        heading: '3. 提供サービス',
        intro: '当社は以下のデジタルゲーム関連サービスを提供します：',
        bullets: ['ゲームアカウントブースティング', 'パーソナライズされたコーチングセッション'],
        body: 'これらのサービスは、対応ゲームにおける進行および体験の向上を目的としています。\n\n購入したすべてのポイントは、購入日から180日間有効です。',
      },
      {
        heading: '4. 利用者の義務',
        intro: '当社のサービスを利用するにあたり、お客様は以下に同意するものとします：',
        bullets: [
          'アカウントのログイン認証情報を厳重に管理すること',
          'ブースト対象ゲームの利用規約に違反する行為を行わないこと',
          '嫌がらせやスパム行為を含む、違法または不適切な目的でサービスを利用しないこと',
        ],
      },
      {
        heading: '5. 注文および支払い',
        bullets: [
          'すべての支払いは、サービス開始前に当社が承認した方法で完了する必要があります',
          '不正行為またはポリシー違反が疑われる場合を含め、VMARK LIMITED は裁量により注文をキャンセルまたは拒否する権利を有します',
          'お支払いは日本円（¥JPY）と米ドル（$USD）で受け付けています',
        ],
      },
      {
        heading: '6. 返金ポリシー',
        intro: '以下の場合に限り、返金が行われることがあります：',
        bullets: [
          '購入したポイントの支払いが完了しているにもかかわらず、アカウントに反映されていない場合',
          '誤って重複した支払いが行われた場合',
          '不正取引および／またはクレジットカードの不正使用が確認された場合',
        ],
        intro2: '以下の場合、返金は行われません：',
        bullets2: [
          'サービスの一部がすでに提供され、または完了している場合',
          'すべての購入済みポイントは最終的なものであり、上記に明示された例外を除き、返金はできません。',
          '返金の対象となるのは購入されたポイントのみです。すべてのボーナスポイントは返金不可となります。',
        ],
        body: '返金をご希望の場合は、ご注文IDおよび返金理由を明記のうえ、contact@goldboost.com までメールでご連絡ください。',
      },
      {
        heading: '7. アカウントアクセス',
        intro: 'アカウントブースティング等のサービスにおいて、お客様は以下に同意するものとします：',
        bullets: [
          '必要に応じて、ゲームアカウントへの一時的なアクセスを許可すること',
          'サービス提供中は、指示がない限りアカウントにログインしないこと',
        ],
      },
      {
        heading: '8. 免責事項',
        bullets: [
          'VMARK LIMITED は、いかなるゲーム提供会社または開発者とも提携・公認関係にありません',
          'すべての商標、ゲーム名、および関連コンテンツは、それぞれの権利所有者に帰属します',
        ],
      },
      {
        heading: '9. 責任の制限',
        intro: '法律で認められる最大限の範囲において、VMARK LIMITED は以下について責任を負いません：',
        bullets: [
          '間接的または結果的損害',
          'ゲーム提供会社によるアカウント制裁または停止',
          'サービス提供中に発生したデータまたは進行状況の損失',
        ],
      },
      {
        heading: '10. サービスの終了',
        body: '本利用規約に違反したユーザーに対し、当社はサービスを一時停止または終了する権利を有します。',
      },
      {
        heading: '11. 知的財産権',
        body: 'VMARK LIMITED のウェブサイト上のすべてのコンテンツ、ブランド、および素材は、VMARK LIMITED またはそのライセンサーに帰属します。無断での複製または使用は禁止されています。',
      },
      {
        heading: '12. 規約の変更',
        body: '当社は、本規約を随時変更する場合があります。変更後もサービスを継続して利用された場合、改訂後の規約に同意したものとみなされます。',
      },
      {
        heading: '13. 準拠法',
        body: '本規約は、香港の法律に準拠します。',
      },
      {
        heading: '注記',
        body: '当社ウェブサイトを通じて購入されたサービスの請求は、クレジットカードまたは銀行明細上に「Gold Boost」として表示されます。',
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
              <span className="text-primary mt-1">•</span> {b}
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
      {s.body &&
        s.body.split('\n\n').map((para, i) => (
          <p key={i} className={i > 0 ? 'mt-3' : ''}>
            {para}
          </p>
        ))}
    </div>
  )
}

export default function TermsPage() {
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
