import { Inbox, Sparkles, BellRing, FileCheck2 } from 'lucide-react'
import { ChevronDown } from 'lucide-react'
import { SectionHeader } from './section-header'

const promises = [
  {
    icon: Inbox,
    title: 'Every notice, found for you',
    body: 'We watch the GST portal so you don’t have to. New notices appear in your dashboard automatically — no more discovering them weeks late.',
    proof: 'Works across all your GSTINs',
    details: [
      'One-time OTP authorization per GSTIN — your portal password is never asked for or stored',
      'Automatic sync every 6 hours, configurable from 1 to 24 hours, plus manual sync anytime',
      'Connect any number of GSTINs — branches, states and clients under one account',
    ],
  },
  {
    icon: Sparkles,
    title: 'Explained in plain English',
    body: 'Within minutes you know what the notice says, how serious it is, and exactly what to do next. Ask follow-up questions in normal language.',
    proof: 'No tax dictionary required',
    details: [
      'Covers 150+ notice types across 11 GST categories — DRC, ASMT, REG, audit, refund, appeals and more',
      'Risk score from 0–100 built on six weighted factors: amount, deadline urgency, notice type, penalty exposure, history and complexity',
      'Summaries in English and Hindi, with the relevant GST sections, rules and circulars cited',
    ],
  },
  {
    icon: BellRing,
    title: 'Deadlines, tracked and chased',
    body: 'WhatsApp and email reminders before every due date — for you and your team. Due dates stop depending on someone remembering.',
    proof: 'Reminders at 7, 3 and 1 day before',
    details: [
      'Response deadlines extracted automatically from every notice and placed on your compliance calendar',
      'Alerts via email, push notification, in-app and WhatsApp — each user picks their channels',
      'Escalation rules notify managers when an assigned notice is at risk of slipping',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Replies drafted for you',
    body: 'A professional draft response, built from your notice, ready in minutes. Review it, share it with your CA, and file with confidence.',
    proof: 'Your CA polishes, not starts from zero',
    details: [
      'Drafts follow proper reply structure — reference, grounds, annexure list and prayer',
      'Choose the tone and language, including Hindi, before generating',
      'Relevant CGST Act sections and precedents cited inline, ready for your CA’s review',
    ],
  },
]

/**
 * The product in four beats. One ruled panel rather than four cards, each beat
 * expandable into the concrete facts behind the promise.
 */
export function FourPromises() {
  return (
    <section id="product" className="lp-section bg-paper pb-0 md:pb-0">
      <div className="lp-container">
        <SectionHeader
          eyebrow="What you get"
          title="Four promises. Kept automatically."
          lead="From the moment a notice appears on the portal to the day the reply is filed, the work that used to depend on someone remembering now runs by itself."
        />

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-line bg-white md:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {promises.map((promise, i) => (
            <div
              key={promise.title}
              className="group relative flex flex-col border-b border-line p-7 last:border-b-0 md:p-8 md:odd:border-r xl:border-b-0 xl:border-r xl:last:border-r-0 md:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure-50 text-primary-700 ring-1 ring-inset ring-azure-100 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <promise.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="lp-h3 mt-6">{promise.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{promise.body}</p>
              <p className="mt-5 text-sm font-medium text-ink">{promise.proof}</p>
              <details className="group/d mt-auto pt-5">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800 [&::-webkit-details-marker]:hidden">
                  How, exactly?
                  <ChevronDown className="h-4 w-4 transition-transform group-open/d:rotate-180" aria-hidden />
                </summary>
                <ul className="mt-4 space-y-3 border-t border-line pt-4">
                  {promise.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" aria-hidden />
                      {detail}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
