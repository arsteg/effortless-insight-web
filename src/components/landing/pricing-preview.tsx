'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, ArrowRight } from 'lucide-react'
import { SectionHeader } from './section-header'
import { usePlans } from '@/hooks/use-billing'
import { formatAmount } from '@/lib/api/billing'
import type { Plan } from '@/types/billing'

/**
 * Pricing preview, driven by the live plan catalog (same API the /pricing
 * page and the Admin app use). Nothing here is hardcoded — plans created or
 * edited in the Admin web application appear automatically.
 */

function getTopFeatures(plan: Plan): string[] {
  const features: string[] = []

  if (plan.limits.noticesPerMonth === -1) {
    features.push('Unlimited notices')
  } else {
    features.push(`${plan.limits.noticesPerMonth} notices/month`)
  }

  if (plan.limits.users === -1) {
    features.push('Unlimited team members')
  } else {
    const userText = `${plan.limits.users} team member${plan.limits.users > 1 ? 's' : ''}`
    features.push(plan.limits.additionalUsersAllowed ? `${userText} (add more seats)` : userText)
  }

  if (plan.features.includes('ai_explanation')) {
    features.push('AI analysis & plain-English summaries')
  }
  if (plan.features.includes('draft_reply')) {
    features.push('AI-drafted replies')
  }
  if (
    plan.features.includes('whatsapp_assistant') ||
    plan.features.includes('whatsapp_notifications')
  ) {
    features.push('WhatsApp reminders & assistant')
  }
  if (plan.features.includes('advanced_analytics')) {
    features.push('Advanced analytics')
  }
  if (plan.features.includes('api_access')) {
    features.push('API access')
  }
  if (plan.features.includes('priority_support')) {
    features.push('Priority support')
  }

  if (plan.trialDays > 0) {
    features.push(`${plan.trialDays}-day free trial`)
  }

  return features.slice(0, 6)
}

function PlanCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-line bg-white p-7">
      <div className="mb-3 h-5 w-24 rounded bg-paper-deep" />
      <div className="mb-8 h-4 w-40 rounded bg-paper" />
      <div className="mb-8 h-9 w-28 rounded bg-paper-deep" />
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-4 rounded bg-paper" />
        ))}
      </div>
      <div className="mt-8 h-11 rounded-full bg-paper-deep" />
    </div>
  )
}

export function PricingPreview() {
  const router = useRouter()
  const { data: plans, isLoading } = usePlans()

  const handleSelectPlan = (planCode: string) => {
    // Same behavior as /pricing: persist the choice through registration
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'selected_plan',
        JSON.stringify({ planCode, billingCycle: 'monthly', timestamp: Date.now() })
      )
    }
    router.push(`/register?plan=${planCode}&billing=monthly`)
  }

  // Average annual discount, derived from the catalog itself
  const discounted = plans?.filter(
    (p) => p.pricing.monthly && p.pricing.annually && p.pricing.annualDiscount
  )
  const averageAnnualDiscount =
    discounted && discounted.length > 0
      ? Math.round(
          discounted.reduce((sum, p) => sum + (p.pricing.annualDiscount || 0), 0) /
            discounted.length
        )
      : undefined

  // Cheapest weekly price in the catalog — lets copy say "from ₹X/week"
  // without hardcoding a number the Admin app can change.
  const weeklyPrices = (plans ?? [])
    .map((p) => p.pricing.weekly)
    .filter((n): n is number => typeof n === 'number' && n > 0)
  const cheapestWeekly = weeklyPrices.length > 0 ? Math.min(...weeklyPrices) : undefined

  return (
    <section id="pricing" className="lp-section bg-paper">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Pricing"
          title="Costs less than one missed deadline"
          lead={
            <>
              A single late reply can mean interest, penalties and weeks of follow-up. Start free
              {cheapestWeekly
                ? `, upgrade from ${formatAmount(cheapestWeekly)}/week. Pay weekly, monthly or yearly`
                : ', upgrade when the volume does'}
              {averageAnnualDiscount ? ` (yearly saves ~${averageAnnualDiscount}%).` : '.'}
            </>
          }
        />

        {isLoading ? (
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <PlanCardSkeleton key={i} />
            ))}
          </div>
        ) : plans && plans.length > 0 ? (
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => {
              const monthly = plan.pricing.monthly || 0
              const isFree = monthly === 0 && !plan.contactSales
              return (
                <div
                  key={plan.code}
                  className={`relative flex flex-col rounded-2xl border bg-white p-7 transition-shadow duration-300 ${
                    plan.isPopular ? 'border-ink shadow-elevated' : 'border-line hover:shadow-card'
                  }`}
                >
                  {plan.isPopular && (
                    <span className="absolute -top-3 left-7 whitespace-nowrap rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                    {plan.displayName}
                  </h3>
                  <p className="mt-2 min-h-10 text-sm leading-relaxed text-ink-muted">{plan.description}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    {plan.contactSales ? (
                      <span className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink">Custom</span>
                    ) : (
                      <>
                        <span className="nums font-display text-4xl font-semibold tracking-[-0.03em] text-ink">
                          {isFree ? 'Free' : formatAmount(monthly)}
                        </span>
                        {!isFree && <span className="text-sm text-ink-muted">/month</span>}
                      </>
                    )}
                  </div>
                  <div className="mt-1.5 min-h-5 text-xs text-ink-faint">
                    {!isFree && !plan.contactSales && plan.pricing.weekly ? (
                      <span>or {formatAmount(plan.pricing.weekly)}/week</span>
                    ) : null}
                    {plan.limits.additionalUsersAllowed && plan.pricing.perSeat?.monthly ? (
                      <span>
                        {!isFree && !plan.contactSales && plan.pricing.weekly ? ' · ' : ''}+
                        {formatAmount(plan.pricing.perSeat.monthly)}/user/month
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-6">
                    {plan.contactSales ? (
                      <Link href="/contact" className="lp-btn lp-btn-secondary h-11 w-full">
                        Contact sales
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectPlan(plan.code)}
                        className={`lp-btn h-11 w-full ${plan.isPopular ? 'lp-btn-primary' : 'lp-btn-secondary'}`}
                      >
                        {isFree ? 'Start free' : plan.trialDays > 0 ? 'Start free trial' : 'Get started'}
                      </button>
                    )}
                  </div>

                  <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-6">
                    {getTopFeatures(plan).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-mint-600" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-12 max-w-xl rounded-2xl border border-line bg-white p-9">
            <h3 className="lp-h3">Plans are being set up</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
              Our pricing catalog isn&apos;t available right now. See the full pricing page, or start a free
              trial and pick a plan later.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pricing" className="lp-btn lp-btn-secondary h-11">
                View pricing
              </Link>
              <Link href="/register" className="lp-btn lp-btn-primary h-11">
                Start free trial
              </Link>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/pricing" className="lp-link group">
            See full plan comparison
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <p className="text-sm text-ink-muted">
            Pay by UPI, card or netbanking · GST-compliant invoices · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  )
}
