import type { Metadata } from 'next'
import {
  LandingHeader,
  Hero,
  StorySection,
  FourPromises,
  ProductTour,
  DraftingSpotlight,
  FeatureGrid,
  AiAssistantSection,
  HowItWorks,
  AudienceRouter,
  SecuritySection,
  RoiSection,
  SocialProof,
  ComparisonSection,
  PricingPreview,
  FaqSection,
  CTASection,
  LandingFooter,
  Reveal,
  landingFonts,
} from '@/components/landing'
import { COMPANY } from '@/lib/company'
import { SITE_URL } from '@/lib/site'

const title = 'EffortlessInsight — GST notices, found, explained and answered on time'
const description =
  'EffortlessInsight finds every GST notice on the portal, explains it in plain English, reminds you before every deadline, and drafts your reply. Start free.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: COMPANY.brand,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: COMPANY.brand }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

/**
 * Structured data: the product itself plus the FAQ answers a cautious buyer
 * searches for. Kept in sync by hand with the visible FAQ — only questions
 * actually answered on this page belong here.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: COMPANY.brand,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description,
      url: SITE_URL,
      // Official social profiles — helps search engines tie them to the brand
      sameAs: Object.values(COMPANY.socials).filter(Boolean),
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
        description: 'Free 14-day trial, no credit card required',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do you need my GST portal password?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No — and we will never ask for it. You authorize access with an OTP sent to your registered GST mobile number, and only an encrypted session token is retained. You can revoke access anytime.',
          },
        },
        {
          '@type': 'Question',
          name: 'How often are notices synchronized?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every 6 hours by default, configurable from 1 to 24 hours, with manual sync anytime. If the GST portal is temporarily down, we retry automatically and resume as soon as it recovers.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can EffortlessInsight file a reply on the portal without me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No — and that is by design. The platform reads and analyzes notices and prepares draft replies, but nothing is filed, changed or submitted to any authority without you. You and your CA review, decide and file.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does it cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is a free Notify Only tier — automatic notice detection with email and push reminders, forever. AI explanations, drafted replies and the WhatsApp assistant start at ₹25/week (₹999/year), with team and enterprise plans above that. Verified CA practices use the platform free.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my data encrypted, and where is it stored?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All traffic is encrypted in transit with TLS, and sensitive fields — session tokens, GSTINs, personal data — are protected with AES-256 encryption. All storage and backups are in Indian data centres (Mumbai region).',
          },
        },
      ],
    },
  ],
}

/**
 * Homepage, in the order a buyer asks questions:
 * Hero (what it is, shown) → Story (the problem, felt) → Product (four
 * promises, the capabilities working, the supporting system) → Reply (the
 * strongest single reason to buy) → AI assistant (use it from the assistant
 * you already have) → How it works → Solutions (whoever you are, this fits) →
 * Security → Proof and comparison → The math → Pricing → FAQ → CTA.
 */
export default function Home() {
  return (
    <main className={`${landingFonts} min-h-screen bg-white text-ink antialiased`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingHeader />
      <Hero />
      <Reveal><StorySection /></Reveal>
      <Reveal><FourPromises /></Reveal>
      <Reveal><ProductTour /></Reveal>
      <Reveal><FeatureGrid /></Reveal>
      <Reveal><DraftingSpotlight /></Reveal>
      <Reveal><AiAssistantSection /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><AudienceRouter /></Reveal>
      <Reveal><SecuritySection /></Reveal>
      <Reveal><SocialProof /></Reveal>
      <Reveal><ComparisonSection /></Reveal>
      <Reveal><RoiSection /></Reveal>
      <Reveal><PricingPreview /></Reveal>
      <Reveal><FaqSection /></Reveal>
      <Reveal><CTASection /></Reveal>
      <LandingFooter />
    </main>
  )
}
