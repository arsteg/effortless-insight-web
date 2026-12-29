import { CalendarClock, Layers, FolderOpen, History, Mail } from 'lucide-react'

/**
 * The supporting system, in one compact band. Deliberately only the four
 * capabilities the product tour does NOT already demonstrate — sync, AI
 * analysis, chat, drafting, WhatsApp, team, analytics and mobile all have
 * tour tabs, and repeating them as cards made the page longer, not clearer.
 */

const features = [
  {
    icon: Mail,
    title: 'Email sync',
    outcome:
      'Connect Gmail or Outlook — notices from GST authorities auto-detected and imported, which can arrive before they appear on the portal.',
  },
  {
    icon: CalendarClock,
    title: 'Deadline tracking',
    outcome:
      'Statutory dates auto-extracted onto one compliance calendar, chased at 7, 3 and 1 day before.',
  },
  {
    icon: Layers,
    title: 'Multi-GSTIN management',
    outcome:
      'Branches, states and clients under one account — per-GSTIN separation, bulk onboarding for CAs.',
  },
  {
    icon: FolderOpen,
    title: 'Document vault',
    outcome:
      'Notices, annexures and proofs filed against the right notice — uploads up to 25MB, searchable.',
  },
  {
    icon: History,
    title: 'Compliance history',
    outcome:
      'Every notice, action and reply logged with timestamps. Similar-notice detection reuses past work.',
  },
]

export function FeatureGrid() {
  return (
    <section id="platform" className="scroll-mt-header bg-paper pb-20 md:pb-28">
      <div className="lp-container">
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div>
            <p className="lp-eyebrow">The supporting system</p>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[1.75rem]">
              And everything a notice touches, kept in order
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Around the analysis and the reply sits the quiet machinery: calendars, documents and history, so
              nothing lives in email threads or someone&apos;s memory.
            </p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title} className="flex gap-4 border-b border-line py-5 first:pt-0 sm:[&:nth-child(2)]:pt-0">
                <feature.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">{feature.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-muted">{feature.outcome}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
