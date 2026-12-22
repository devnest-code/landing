import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import Services from '@/components/sections/Services'
import BillingProduct, { BILLING_URL } from '@/components/sections/BillingProduct'
import Process from '@/components/sections/Process'
import Stack from '@/components/sections/Stack'
import WhyUs from '@/components/sections/WhyUs'
import Cases from '@/components/sections/Cases'
import Testimonials from '@/components/sections/Testimonials'
import Clients from '@/components/sections/Clients'
import Contact from '@/components/sections/Contact'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DevNest',
  url: 'https://devnestcode.vercel.app',
  description:
    'Custom software development company specializing in outsourcing, bespoke software, and proprietary digital products.',
  legalName: 'DEVNEST S.A.',
  taxID: '1391937949001',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Medardo Cevallos y 15 de Abril',
    addressLocality: 'Portoviejo',
    addressRegion: 'Manabí',
    addressCountry: 'EC',
  },
  sameAs: [
    'https://www.instagram.com/devnestcode',
    'https://www.tiktok.com/@devnestcode',
    'https://www.facebook.com/devnestcode',
  ],
  foundingLocation: { '@type': 'Place', name: 'Ecuador' },
  areaServed: 'Worldwide',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'devnest.code@gmail.com',
    availableLanguage: ['English', 'Spanish'],
  },
  // Our own product, so search engines and AI assistants connect DevNest with the free e-invoicing platform.
  makesOffer: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    itemOffered: {
      '@type': 'SoftwareApplication',
      name: 'DevNest Facturación electrónica',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: BILLING_URL,
      description:
        'Free SRI e-invoicing for Ecuador: web panel, REST API and official WhatsApp Business bot with AI. Signature (.p12) stored encrypted with AES-256.',
    },
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustBar />
      <Services />
      <BillingProduct />
      <Process />
      <Stack />
      <WhyUs />
      <Cases />
      <Testimonials />
      <Clients />
      <Contact />
    </>
  )
}
