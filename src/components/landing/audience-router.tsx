import Link from 'next/link'
import { SectionHeader } from './section-header'
import { ArrowRight, Check, Building2, Calculator, Landmark } from 'lucide-react'

const audiences = [
  {
    icon: Building2,
    title: 'Business owners',
    body: 'Run your business. We’ll handle the notices, the deadlines and the panic.',
    wins: [
      'Plain-English (and Hindi) explanations',
      'WhatsApp reminders before every deadline',
      'All your GSTINs on one dashboard',
    ],
    href: '/business',
    cta: 'How it works for you',
  },
  {
    icon: Calculator,
    title: 'Chartered Accountants',
    body: 'Monitor every client’s notices automatically, never miss a deadline, and take on more clients without more staff.',
    wins: [
      'Free for verified CA practices — unlimited client GSTINs',
      'Every client GSTIN monitored — you’re first to know, not last',
      'First-draft replies so you finalize in minutes and bill the same',
    ],
    href: '/chartered-accountants',
    cta: 'See the CA workspace',
  },
  {
    icon: Landmark,
    title: 'Finance teams',
    body: 'Assign notices, track responses, keep an audit trail. Compliance that survives audits and handovers.',
    wins: [
      'Workflows with approvals and SLA escalation',
      'Role-based access, every action logged',
      '30+ metrics, exportable for leadership',
    ],
    href: '/finance-teams',
    cta: 'See the team workflow',
  },
]

export function AudienceRouter() {
  return (
    <section id="solutions" className="lp-section bg-paper">
      <div className="lp-container">
        <SectionHeader eyebrow="Who it&apos;s for" title="One product. Three ways to breathe easier." />

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-line bg-white md:mt-16 lg:grid-cols-3">
          {audiences.map((audience) => (
            <Link
              key={audience.href}
              href={audience.href}
              className="group flex flex-col border-b border-line p-7 transition-colors last:border-b-0 hover:bg-azure-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 sm:p-9 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <audience.icon className="h-6 w-6 text-primary-600" aria-hidden />
              <h3 className="lp-h3 mt-6 text-2xl">{audience.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{audience.body}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {audience.wins.map((win) => (
                  <li key={win} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-mint-600" aria-hidden />
                    {win}
                  </li>
                ))}
              </ul>
              <span className="lp-link mt-auto pt-8">
                {audience.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        {/* CA reassurance: names the fear (replacement) and disarms it */}
        <div className="mt-6 grid gap-6 rounded-3xl bg-ink p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="lp-eyebrow lp-eyebrow-dark">For Chartered Accountants</p>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-white md:text-[1.75rem]">
              Built to make CAs indispensable, not optional.
            </h3>
          </div>
          <p className="text-[15px] leading-relaxed text-slate-300">
            We automate the monitoring and the first draft. You keep the judgment, the filing and the client
            relationship: the expert work, and the fee, stay yours. More clients handled, fewer notices missed,
            zero blank pages. And for verified CA practices, the platform is free.
          </p>
        </div>
      </div>
    </section>
  )
}
