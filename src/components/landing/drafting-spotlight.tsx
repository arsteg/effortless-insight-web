import Link from 'next/link'
import { ArrowRight, FileText, Scale, FolderOpen, PenLine, UserCheck, Check } from 'lucide-react'
import { SectionHeader } from './section-header'

/**
 * The single strongest reason to buy — the reply itself — given its own
 * visual treatment: the five stages between "notice arrived" and "reply
 * filed", next to the draft they produce. Positioning is deliberate:
 * the AI writes the first 80%, the human files. Never "replaces your CA".
 */

const stages = [
  {
    icon: FileText,
    title: 'The notice',
    sub: 'DRC-01 · ₹2,45,000 ITC demand',
  },
  {
    icon: Scale,
    title: 'Case understood',
    sub: 'Section 73(1) demand — contestable with invoice proof',
  },
  {
    icon: FolderOpen,
    title: 'Evidence listed',
    sub: 'Invoices, bank entries, supplier GSTR-1 filings',
  },
  {
    icon: PenLine,
    title: 'Reply drafted',
    sub: 'Grounds, annexures and prayer — proper structure',
  },
  {
    icon: UserCheck,
    title: 'CA reviews & files',
    sub: 'One click to share. Nothing filed without you.',
  },
]

const included = [
  'Tone and language your choice: English or Hindi',
  'CGST sections and precedents cited inline',
  'Annexure checklist matched to the notice',
  'Share with your CA in one click',
]

export function DraftingSpotlight() {
  return (
    <section id="drafting" className="lp-section bg-white">
      <div className="lp-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="The reply"
              title={
                <>
                  The blank page is where deadlines die. <span className="text-ink-faint">So we removed it.</span>
                </>
              }
              lead="Every notice comes with a professional draft reply built from its own facts. Your CA polishes and files, instead of starting from zero at 11 PM."
            />

            {/* The five stages between "notice arrived" and "reply filed" */}
            <ol className="mt-10">
              {stages.map((stage, i) => (
                <li key={stage.title} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-px bg-line" />
                  )}
                  <span
                    className={
                      i === stages.length - 1
                        ? 'relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-mint-100 text-mint-700 ring-1 ring-inset ring-mint-200'
                        : 'relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-paper text-ink-soft ring-1 ring-inset ring-line'
                    }
                  >
                    <stage.icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <div className="pt-1.5">
                    <p className="font-semibold text-ink">{stage.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{stage.sub}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 max-w-lg border-l-2 border-primary-500 pl-5 text-[15px] leading-relaxed text-ink-soft">
              We delete the blank page and the 11 PM panic. Your CA keeps the judgment, the filing and the
              relationship. We never file anything on our own.
            </p>
          </div>

          {/* The draft it produces */}
          <div className="lg:pt-4">
            <div className="relative">
              <div aria-hidden className="absolute inset-x-6 -top-3 h-10 rounded-t-2xl border border-line bg-paper" />
              <div className="lp-window relative">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper px-6 py-3.5">
                  <p className="font-mono text-xs font-medium text-ink">Draft reply · DRC-01</p>
                  <p className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200/70">
                    Respond by 24 Aug · 15 days left
                  </p>
                </div>
                <div className="space-y-4 px-6 py-7 text-[15px] leading-[1.75] text-ink-soft sm:px-9">
                  <p className="text-sm text-ink-muted">To: The Proper Officer, Ward 47</p>
                  <p className="font-semibold text-ink">
                    Subject: Reply to DRC-01 dated 09.08.2026 — ITC discrepancy of ₹2,45,000
                  </p>
                  <p>
                    Respected Sir/Madam, with reference to the above notice, the taxpayer respectfully submits
                    that the input tax credit in question was availed against valid tax invoices, duly paid
                    through banking channels, and reflected in the corresponding GSTR-2B statements&hellip;
                  </p>
                  <p className="font-mono text-xs text-ink-faint">
                    — grounds citing section 16 &amp; rule 36(4), annexure list, prayer —
                  </p>
                </div>
                <ul className="grid gap-x-6 gap-y-3 border-t border-line bg-paper/60 px-6 py-6 sm:grid-cols-2 sm:px-9">
                  {included.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-snug text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-mint-600" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-muted">
                AI drafts. You and your CA decide. Nothing is ever filed without you.
              </p>
              <Link href="/register" className="lp-btn lp-btn-primary group flex-shrink-0">
                See your first draft free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
