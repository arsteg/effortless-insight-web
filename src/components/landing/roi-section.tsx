'use client'

import { TrendingDown, Clock, Wallet } from 'lucide-react'
import { SectionHeader } from './section-header'
import { usePlans } from '@/hooks/use-billing'
import { formatAmount } from '@/lib/api/billing'
import type { Plan } from '@/types/billing'

/**
 * Value justification: what the old way costs vs what the platform changes.
 * The savings model is deliberately labeled illustrative — it sells the
 * category math (penalties, CA fees, hours), not fake customer data.
 *
 * The product-cost side of the comparison comes from the live plan catalog
 * (same API as the pricing page and Admin app), so plans created or edited
 * in the admin panel are reflected here automatically — nothing hardcoded.
 */

// The illustrative incident: a ₹2,45,000 ITC demand mishandled for a year —
// 10% penalty (₹24,500) + 18% p.a. interest (₹44,100) + mid-range CA fee.
// Kept in paise so it divides cleanly against catalog prices.
const INCIDENT_COST_PAISE = 9_300_000
const INCIDENT_COST_DISPLAY = '~₹93,000'

/**
 * The plan whose yearly cost anchors the comparison: the highlighted
 * ("popular") paid plan if the catalog marks one, otherwise the most
 * expensive self-serve paid plan — the conservative pick, since if even
 * that beats one incident, every cheaper plan does too.
 */
function pickComparisonPlan(plans: Plan[] | undefined): Plan | undefined {
  if (!plans?.length) return undefined
  const paid = plans.filter((p) => !p.contactSales && (p.pricing.monthly ?? 0) > 0)
  if (!paid.length) return undefined
  return paid.find((p) => p.isPopular) ?? paid.sort((a, b) => (b.pricing.monthly ?? 0) - (a.pricing.monthly ?? 0))[0]
}

function yearlyCostPaise(plan: Plan): number {
  return plan.pricing.annually ?? (plan.pricing.monthly ?? 0) * 12
}

interface Bar {
  label: string
  display: string
  pct: number
  accent: boolean
}

function BarFigure({ title, bars }: { title: string; bars: Bar[] }) {
  return (
    <figure className="p-7 sm:p-10">
      <figcaption className="lp-label">{title}</figcaption>
      <div className="mt-7 space-y-7">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-end justify-between gap-6">
              <p className="text-sm leading-snug text-ink-muted">{bar.label}</p>
              <p
                className={`nums flex-shrink-0 font-display text-2xl font-semibold tracking-[-0.02em] ${
                  bar.accent ? 'text-primary-700' : 'text-ink'
                }`}
              >
                {bar.display}
              </p>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-paper-deep">
              <div
                className={`h-2 rounded-full ${bar.accent ? 'bg-primary-600' : 'bg-ink/45'}`}
                style={{ width: `${Math.max(bar.pct, 2)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

const stakes = [
  {
    icon: TrendingDown,
    stat: '18% p.a.',
    label: 'Interest on delayed tax payments under section 50',
  },
  {
    icon: Wallet,
    stat: '10–100%',
    label: 'Penalty exposure on the disputed tax amount',
  },
  {
    icon: Clock,
    stat: '₹5,000–50,000',
    label: 'Typical CA fee for a single notice response',
  },
]

// Time comparison is behavioral, not catalog-driven — stays static.
const timeBars: Bar[] = [
  {
    label: 'Handling one notice manually — read, research, draft',
    display: '~4.5 hrs',
    pct: 100,
    accent: false,
  },
  {
    label: 'With EffortlessInsight — review & approve the draft',
    display: '~15 min',
    pct: 6,
    accent: true,
  },
]

export function RoiSection() {
  const { data: plans, isLoading } = usePlans()
  const plan = pickComparisonPlan(plans)

  const moneyBars: Bar[] | undefined = plan
    ? [
        {
          label: 'One mishandled notice — interest, penalty & CA fees',
          display: INCIDENT_COST_DISPLAY,
          pct: 100,
          accent: false,
        },
        {
          label: `${plan.displayName} plan — an entire year`,
          display: formatAmount(yearlyCostPaise(plan)),
          pct: Math.min(100, Math.round((yearlyCostPaise(plan) / INCIDENT_COST_PAISE) * 100)),
          accent: true,
        },
      ]
    : undefined

  return (
    <section id="why" className="lp-section bg-white">
      <div className="lp-container">
        <SectionHeader
          eyebrow="The math"
          title="Cheaper than the problem it prevents"
          lead="A single mishandled notice can cost more than years of any plan."
        />

        {/* What a mishandled notice costs */}
        <dl className="mt-12 grid border-y border-line md:mt-16 md:grid-cols-3 md:divide-x md:divide-line">
          {stakes.map((s) => (
            <div key={s.label} className="border-b border-line py-8 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
              <s.icon className="h-5 w-5 text-coral-500" aria-hidden />
              <dd className="nums mt-5 font-display text-4xl font-semibold tracking-[-0.03em] text-ink md:text-[2.75rem]">
                {s.stat}
              </dd>
              <dt className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-ink-muted">{s.label}</dt>
            </div>
          ))}
        </dl>

        {/* The same math, drawn */}
        <div
          className={`mt-10 grid overflow-hidden rounded-3xl border border-line bg-white ${
            moneyBars || isLoading ? 'lg:grid-cols-2 lg:divide-x lg:divide-line' : ''
          }`}
        >
          {moneyBars ? (
            <BarFigure title="The money: one incident vs a year of cover" bars={moneyBars} />
          ) : isLoading ? (
            <div className="animate-pulse p-7 sm:p-10">
              <div className="h-3 w-56 rounded bg-paper-deep" />
              <div className="mt-8 space-y-8">
                <div className="h-10 rounded bg-paper" />
                <div className="h-10 rounded bg-paper" />
              </div>
            </div>
          ) : null}
          <div className={moneyBars || isLoading ? 'border-t border-line lg:border-t-0' : 'max-w-2xl'}>
            <BarFigure title="The time: per notice, start to filed" bars={timeBars} />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <p className="border-l-2 border-primary-500 pl-5 text-[15px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">
              Illustrative: a CA practice or multi-GSTIN business seeing 50 notices a year.
            </span>{' '}
            Saving ~4 hours of work per notice plus avoiding one late-reply penalty typically outweighs a full
            year of{plan ? ` the ${plan.displayName} plan` : ' any plan'}, many times over.
          </p>
          <p className="text-xs leading-relaxed text-ink-faint">
            Illustrative figures, based on a ₹2,45,000 ITC demand (10% penalty + 18% p.a. interest for a year,
            mid-range CA drafting fee) and typical manual handling time.
            {plan ? ' Plan price shown is the live yearly price from our catalog.' : ''} Your numbers will vary.
          </p>
        </div>
      </div>
    </section>
  )
}
