'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Check, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BillingToggle, PlanComparison } from '@/components/features/billing'
import { AnnouncementBar } from '@/components/landing/announcement-bar'
import { COMPANY } from '@/lib/company'
import { usePlans } from '@/hooks/use-billing'
import { formatAmount } from '@/lib/api/billing'
import type { BillingCycle, Plan } from '@/types/billing'

// FAQPage structured data for pricing FAQ section
const pricingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can I try before I buy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! All paid plans come with a 14-day free trial. No credit card required to start your trial.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I change plans later?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the end of your current billing period.',
      },
    },
    {
      '@type': 'Question',
      name: 'What payment methods do you accept?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We accept all major credit cards, debit cards, UPI, and netbanking through our payment partner Razorpay. All payments are processed securely in INR.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there a discount for annual billing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — annual billing gives you 2 months free. The exact yearly price is shown on each plan card.',
      },
    },
    {
      '@type': 'Question',
      name: "What happens when I reach my plan's notice limit?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'New notices wait until you upgrade or your next monthly cycle begins — everything already in your account stays fully accessible. Upgrades take effect immediately.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer refunds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Instead of a money-back scheme, we let you try everything free for 14 days before paying — no card needed. After that you can cancel anytime. Duplicate charges and billing errors are always refunded in full.',
      },
    },
  ],
}

export default function PricingPage() {
  const router = useRouter()
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annually')
  const { data: plans, isLoading } = usePlans()

  // Calculate available billing cycles (union of all plans' allowed cycles)
  const availableCycles: BillingCycle[] = plans
    ? Array.from(new Set(plans.flatMap(p => p.allowedBillingCycles || ['monthly', 'annually'])))
    : ['monthly', 'annually']

  const handleSelectPlan = (planCode: string) => {
    // Store plan selection in localStorage so it persists through registration/email verification
    if (typeof window !== 'undefined') {
      localStorage.setItem('selected_plan', JSON.stringify({
        planCode,
        billingCycle,
        timestamp: Date.now()
      }))
    }

    // Redirect to register with plan selection in URL
    router.push(`/register?plan=${planCode}&billing=${billingCycle}`)
  }

  // Calculate average annual discount from plans with both monthly and annual pricing
  const averageAnnualDiscount = plans && plans.length > 0
    ? Math.round(
        plans
          .filter(p => p.pricing.monthly && p.pricing.annually && p.pricing.annualDiscount)
          .reduce((sum, p) => sum + (p.pricing.annualDiscount || 0), 0) /
        (plans.filter(p => p.pricing.monthly && p.pricing.annually).length || 1)
      )
    : undefined

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingFaqSchema) }}
      />
      <AnnouncementBar />
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="EffortlessInsight logo - Return to homepage"
              width={280}
              height={56}
              className="h-12 w-auto md:h-14"
              priority
            />
          </Link>
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/login"
              className="px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base bg-primary text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Choose the plan that fits your business. Start with a free trial,
          upgrade when you&apos;re ready.
        </p>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <BillingToggle
            value={billingCycle}
            onChange={setBillingCycle}
            allowedCycles={availableCycles}
            annualDiscount={averageAnnualDiscount}
          />
        </div>

        {/* Plans */}
        {isLoading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded w-24 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-32" />
                </CardHeader>
                <CardContent>
                  <div className="h-10 bg-gray-200 rounded w-20 mb-4" />
                  <div className="space-y-2">
                    {[1, 2, 3, 4].map((j) => (
                      <div key={j} className="h-4 bg-gray-200 rounded" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : plans && plans.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <PricingCard
                key={plan.code}
                plan={plan}
                billingCycle={billingCycle}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>
        ) : (
          <EmptyPlansState />
        )}
      </section>

      {/* Features Comparison */}
      {plans && plans.length > 0 && (
        <section className="container mx-auto px-4 py-12 md:py-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Compare Plans
          </h2>
          <div className="max-w-6xl mx-auto bg-white rounded-xl border shadow-sm overflow-hidden">
            <PlanComparison plans={plans} />
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <FAQItem
            question="Can I try before I buy?"
            answer="Yes! All paid plans come with a 14-day free trial. No credit card required to start your trial."
          />
          <FAQItem
            question="Can I change plans later?"
            answer="Absolutely. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the end of your current billing period."
          />
          <FAQItem
            question="What payment methods do you accept?"
            answer="We accept all major credit cards, debit cards, UPI, and netbanking through our payment partner Razorpay. All payments are processed securely in INR."
          />
          <FAQItem
            question="Is there a discount for annual billing?"
            answer={`Yes — annual billing gives you 2 months free${averageAnnualDiscount ? ` (about ${averageAnnualDiscount}% less than paying monthly)` : ''}. The exact yearly price is shown on each plan card above.`}
          />
          <FAQItem
            question="What happens when I reach my plan's notice limit?"
            answer="New notices wait until you upgrade or your next monthly cycle begins — everything already in your account (notices, deadlines, documents, history) stays fully accessible. Upgrades take effect immediately."
          />
          <FAQItem
            question="Do you offer refunds?"
            answer="Instead of a money-back scheme, we let you try everything free for 14 days before paying — no card needed. After that you can cancel anytime and your plan simply doesn't renew. Duplicate charges and billing errors are always refunded in full; see our Refund Policy for details."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-azure-900 py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Start Your Free Trial Today
          </h2>
          <p className="text-azure-100/80 mb-8 text-lg">
            No credit card required. Get full access for 14 days.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-700">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-700">
                Terms of Service
              </Link>
              <Link href="/refund" className="text-sm text-gray-500 hover:text-gray-700">
                Refund Policy
              </Link>
              <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-700">
                Contact Us
              </Link>
            </div>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} EffortlessInsight. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

/** Get price for a specific billing cycle */
function getPriceForCycle(pricing: Plan['pricing'], cycle: BillingCycle): number | null | undefined {
  switch (cycle) {
    case 'weekly': return pricing.weekly
    case 'monthly': return pricing.monthly
    case 'annually': return pricing.annually
    default: return pricing.annually
  }
}

/** Get cycle label for display */
function getCycleLabel(cycle: BillingCycle): string {
  switch (cycle) {
    case 'weekly': return 'week'
    case 'monthly': return 'month'
    case 'annually': return 'year'
    default: return 'year'
  }
}

function PricingCard({
  plan,
  billingCycle,
  onSelect,
}: {
  plan: Plan
  billingCycle: BillingCycle
  onSelect: (planCode: string) => void
}) {
  const price = getPriceForCycle(plan.pricing, billingCycle)
  const isFreePlan = price === 0 || price === null

  const features = getTopFeatures(plan)

  // Determine button text based on plan type
  const getButtonText = () => {
    // Contact Sales plans
    if (plan.contactSales) {
      return 'Contact Sales'
    }

    // Free plan
    if (isFreePlan) {
      return 'Start Free'
    }

    // Paid plans with trial
    if (plan.trialDays > 0) {
      return 'Start Free Trial'
    }

    // Paid plans without trial
    return 'Get Started'
  }

  return (
    <Card
      className={`relative flex flex-col ${
        plan.isPopular ? 'border-primary shadow-lg scale-105' : ''
      }`}
    >
      {plan.isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-primary">Most Popular</Badge>
        </div>
      )}

      <CardHeader className="pt-8">
        <CardTitle>{plan.displayName}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="mb-6">
          {plan.contactSales ? (
            <div>
              <span className="text-3xl font-bold">Custom</span>
              <p className="text-sm text-muted-foreground">Contact us for pricing</p>
            </div>
          ) : (
            <div>
              <span className="text-4xl font-bold">
                {isFreePlan ? 'Free' : formatAmount(price || 0)}
              </span>
              {!isFreePlan && (
                <span className="text-muted-foreground">
                  /{getCycleLabel(billingCycle)}
                </span>
              )}
              {/* Per-seat pricing info */}
              {plan.limits.additionalUsersAllowed && plan.pricing.perSeat && (
                <p className="text-xs text-muted-foreground mt-1">
                  +{formatAmount(getPriceForCycle(plan.pricing.perSeat as Plan['pricing'], billingCycle) || 0)}/user/{getCycleLabel(billingCycle)}
                </p>
              )}
            </div>
          )}
        </div>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 shrink-0 text-primary" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        {plan.contactSales ? (
          <Button className="w-full" variant="outline" asChild>
            <a href={`mailto:${COMPANY.salesEmail}`}>Contact Sales</a>
          </Button>
        ) : (
          <Button
            className="w-full"
            variant={plan.isPopular ? 'default' : 'outline'}
            onClick={() => onSelect(plan.code)}
          >
            {getButtonText()}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-white border rounded-lg p-6">
      <h3 className="font-semibold text-lg mb-2">{question}</h3>
      <p className="text-gray-600">{answer}</p>
    </div>
  )
}

function EmptyPlansState() {
  return (
    <div className="max-w-md mx-auto">
      <Card className="text-center py-12">
        <CardContent>
          <div className="mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Pricing is taking a moment to load
          </h3>
          <p className="text-gray-600 mb-6">
            Our plan catalog couldn&apos;t be reached just now. Retry in a few
            seconds, or write to us and we&apos;ll send the current plans and
            prices directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
            <Button asChild>
              <a href={`mailto:${COMPANY.salesEmail}`}>Contact Sales</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function getTopFeatures(plan: Plan): string[] {
  const features: string[] = []

  // GSTIN Limits (prominent)
  if (plan.limits.gstinsAllowed === -1) {
    features.push('Unlimited GSTINs')
  } else if (plan.limits.gstinsAllowed === 1) {
    features.push('1 GSTIN')
  } else {
    features.push(`Up to ${plan.limits.gstinsAllowed} GSTINs`)
  }

  // Add limits
  if (plan.limits.noticesPerMonth === -1) {
    features.push('Unlimited notices')
  } else {
    features.push(`${plan.limits.noticesPerMonth} notices/month`)
  }

  if (plan.limits.users === -1) {
    features.push('Unlimited team members')
  } else {
    const userText = `${plan.limits.users} team member${plan.limits.users > 1 ? 's' : ''}`
    if (plan.limits.additionalUsersAllowed) {
      features.push(`${userText} (add more seats)`)
    } else {
      features.push(userText)
    }
  }

  // AI Features (new feature codes)
  if (plan.features.includes('ai_explanation') && plan.features.includes('draft_reply')) {
    features.push('AI explanations + draft replies')
  } else if (plan.features.includes('full_ai_analysis')) {
    features.push('Full AI analysis')
  } else if (!plan.features.includes('ai_explanation')) {
    features.push('Notice detection only')
  }

  // WhatsApp
  if (plan.features.includes('whatsapp_assistant')) {
    features.push('WhatsApp assistant')
  }

  if (plan.features.includes('priority_support')) {
    features.push('Priority support')
  }

  if (plan.features.includes('api_access')) {
    features.push('API access')
  }

  if (plan.trialDays > 0) {
    features.push(`${plan.trialDays}-day free trial`)
  }

  return features.slice(0, 6)
}
