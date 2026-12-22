'use client'
import { useTranslations } from 'next-intl'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

// Our own product: free SRI e-invoicing (panel, API and WhatsApp). Links go to the billing platform.
export const BILLING_URL = (process.env.NEXT_PUBLIC_BILLING_URL || 'https://facturas.smartlawsl.com').replace(/\/$/, '')

type Card = { title: string; desc: string; link: string; path: string }

export default function BillingProduct() {
  const t = useTranslations('product')
  const cards = t.raw('cards') as Card[]

  return (
    <section id="producto" className="relative z-10 py-[100px] px-[5%]">
      <div className="max-w-[1240px] mx-auto">
        <RevealWrapper>
          <div className="eyebrow-label">{t('eyebrow')}</div>
          <h2
            className="font-display font-extrabold leading-none mb-4"
            style={{ fontSize: 'clamp(36px,5.5vw,60px)', letterSpacing: '-0.5px', color: 'var(--w)' }}
          >
            {t('title1')}
            <br />
            <span className="text-gradient-animate">{t('title2')}</span>
          </h2>
          <p className="text-[16px] max-w-[640px]" style={{ color: 'var(--wm)', lineHeight: 1.7 }}>
            {t('subtitle')}
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.1} className="mt-13">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {cards.map((card) => (
              <a
                key={card.title}
                href={BILLING_URL + card.path}
                target="_blank"
                rel="noopener"
                className="block rounded-[10px] px-[24px] py-[28px] border no-underline transition-all duration-200"
                style={{ background: 'var(--bgc)', borderColor: 'var(--bd)' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--bdg)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--bd)')}
              >
                <h3 className="font-display text-[20px] font-bold mb-2 leading-tight" style={{ color: 'var(--w)' }}>
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[1.7] mb-3" style={{ color: 'var(--wm)' }}>
                  {card.desc}
                </p>
                <span className="text-[13px] font-semibold" style={{ color: 'var(--gold)' }}>
                  {card.link} →
                </span>
              </a>
            ))}
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.15} className="mt-10 flex flex-wrap gap-3">
          <a
            href={BILLING_URL + '/register'}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-md text-[15px] font-semibold no-underline transition-all duration-200"
            style={{ background: 'var(--gold)', color: '#111' }}
          >
            {t('cta_primary')}
          </a>
          <a
            href={BILLING_URL + '/docs/api'}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-md text-[15px] font-light no-underline transition-all duration-200 border"
            style={{ background: 'transparent', color: 'var(--w)', borderColor: 'var(--bd)' }}
          >
            {t('cta_secondary')}
          </a>
        </RevealWrapper>
      </div>
    </section>
  )
}
