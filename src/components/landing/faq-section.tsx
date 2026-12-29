import { ChevronDown } from 'lucide-react'
import { COMPANY } from '@/lib/company'
import { SectionHeader } from './section-header'

/**
 * Two-track FAQ: the questions that block signups, then the operational and
 * security specifics a cautious buyer (or their CA) will check before
 * connecting a GSTIN. Native <details> — accessible, zero JavaScript.
 */

const gettingStarted = [
  {
    q: 'Do you need my GST portal password?',
    a: 'No — and we will never ask for it. You authorize access with an OTP sent to your registered GST mobile number, and only an encrypted session token is retained. You can revoke access anytime.',
  },
  {
    q: 'Can EffortlessInsight file a reply on the portal without me?',
    a: 'No — and that is by design. The platform reads and analyzes notices and prepares draft replies, but nothing is filed, changed or submitted to any authority without you. You and your CA review, decide and file.',
  },
  {
    q: 'Is the AI explanation reliable enough to act on?',
    a: 'The explanation tells you what the notice says, how serious it is, and what a sensible next step looks like — alongside the original notice, never instead of it. Every analysis runs a verification pass against the notice text, and for filings it takes one click to bring in your CA: the drafted reply is theirs to review and polish.',
  },
  {
    q: 'I have multiple GSTINs / multiple businesses. Does this work?',
    a: 'Yes. Connect any number of GSTINs under one account — each authorized with its own OTP — and see everything in one dashboard, separated per GSTIN. CAs manage all their clients the same way, with bulk onboarding.',
  },
  {
    q: 'My CA already handles notices. Why do I need this?',
    a: 'Your CA still handles them — faster. You both see the same notice, the same deadline, and a drafted reply on day one, instead of forwarding PDFs over WhatsApp and hoping nothing slips. There is a dedicated CA role with the right access levels.',
  },
  {
    q: 'Can I use EffortlessInsight from my own AI assistant?',
    a: 'Yes, and you can stop uploading the same PDFs to it. Connect your assistant to your EffortlessInsight account once, then ask about your notices, their analysis and your deadlines. The assistant signs in as you, so it sees only what your account and role can see. The steps are in the "Connect your assistant" section on this page.',
  },
  {
    q: 'How often are notices synchronized?',
    a: 'Every 6 hours by default, configurable from 1 to 24 hours, with manual sync anytime. If the GST portal is temporarily down, we retry automatically and resume as soon as it recovers.',
  },
  {
    q: 'How much does it cost?',
    a: 'There is a free Notify Only tier — automatic notice detection with email and push reminders, forever. AI explanations, drafted replies and the WhatsApp assistant start at ₹25/week (₹999/year), with team and enterprise plans above that. Verified CA practices use the platform free. Current prices are always on the pricing page.',
  },
  {
    q: 'What happens after the 14-day trial?',
    a: 'You choose a paid plan, or simply drop to the free Notify Only tier — notices are still detected and you still get email and push reminders; AI analysis, drafted replies and WhatsApp pause until you upgrade. No card is taken up front, so nothing is charged automatically. Your data remains exportable either way.',
  },
]

const securityOps = [
  {
    q: 'Is my data encrypted, and where is it stored?',
    a: 'All traffic is encrypted in transit with TLS, and sensitive fields — session tokens, GSTINs, personal data — are protected with AES-256 encryption. All storage and backups are in Indian data centres (Mumbai region).',
  },
  {
    q: 'Who on my team can see what?',
    a: 'Access is role-based: owner, admin, manager, member, CA and view-only roles each see exactly what they should. Two-factor authentication is available for every account, and external collaborators can be limited to specific notices.',
  },
  {
    q: 'How do you support audits and record-keeping?',
    a: 'Every sync, view and action is logged with timestamps in a complete audit trail you can export. Records are retained for 8 years, in line with GST record-keeping requirements.',
  },
  {
    q: 'What if I want to disconnect my GSTIN?',
    a: 'Disconnect anytime from settings. Session tokens are revoked immediately, syncing stops, and your historical data stays available to you — or is deleted entirely on request.',
  },
]

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b border-line">
      {items.map((faq) => (
        <details key={faq.q} className="group border-t border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-[1.0625rem] font-semibold text-ink transition-colors hover:text-primary-700 [&::-webkit-details-marker]:hidden">
            {faq.q}
            <ChevronDown
              className="mt-1 h-5 w-5 flex-shrink-0 text-ink-faint transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-ink-muted">{faq.a}</p>
        </details>
      ))}
    </div>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="lp-section bg-white">
      <div className="lp-container">
        <div className="grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader eyebrow="FAQ" title="Questions worth asking before you connect a GSTIN" />
            <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
              Something we haven&apos;t covered? Raise a ticket from the Support section inside the app, or write
              to{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-semibold text-primary-700 underline-offset-4 hover:underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
          </div>

          <div className="space-y-14">
            <div>
              <h3 className="lp-label mb-4">Getting started</h3>
              <FaqList items={gettingStarted} />
            </div>
            <div>
              <h3 className="lp-label mb-4">Security &amp; operations</h3>
              <FaqList items={securityOps} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
