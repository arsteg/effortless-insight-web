import { Check, Minus, CircleDot } from 'lucide-react'
import { SectionHeader } from './section-header'
import { COMPANY } from '@/lib/company'

/**
 * "How EffortlessInsight compares" — a notice-management-first comparison against
 * the GST platforms buyers actually evaluate. Research, sources and the decision
 * behind every cell live in `docs/competitor-comparison-research.md`.
 *
 * Deliberate guardrails (keep claims legally safe):
 *  - EI column: every ✓ is traceable to shipped features in the landing code.
 *  - Competitors: "available" only where confirmed from public info; everything
 *    unconfirmed is "Not clearly listed" (—), NOT a hard "No".
 *  - Framing is factual and non-disparaging — no "better than all competitors".
 *  - Portal access is described as OTP-authorized sync (the site intentionally
 *    does not name the Chrome extension or claim a licensed-GSP connection).
 */

type Support = 'yes' | 'limited' | 'unknown'

const COLUMNS: { key: string; label: string; highlight?: boolean }[] = [
  { key: 'ei', label: COMPANY.brand, highlight: true },
  { key: 'cleartax', label: 'ClearTax' },
  { key: 'zoho', label: 'Zoho Books' },
  { key: 'tally', label: 'TallyPrime' },
  { key: 'gsthero', label: 'GSTHero' },
  { key: 'ledgers', label: 'LEDGERS' },
]

/** Values are in COLUMNS order: [EI, ClearTax, Zoho, Tally, GSTHero, LEDGERS]. */
const ROWS: { capability: string; values: Support[] }[] = [
  {
    capability: 'Purpose-built for GST notice management',
    values: ['yes', 'limited', 'unknown', 'unknown', 'limited', 'unknown'],
  },
  {
    capability: 'Automatic GST portal notice sync',
    values: ['yes', 'yes', 'unknown', 'unknown', 'yes', 'unknown'],
  },
  {
    capability: 'Plain-English AI notice explanation (English + Hindi)',
    values: ['yes', 'unknown', 'unknown', 'unknown', 'unknown', 'unknown'],
  },
  {
    capability: 'Notice risk score (0–100)',
    values: ['yes', 'unknown', 'unknown', 'unknown', 'unknown', 'unknown'],
  },
  {
    capability: 'Deadline reminders via WhatsApp / email / push',
    values: ['yes', 'limited', 'unknown', 'unknown', 'limited', 'unknown'],
  },
  {
    capability: 'AI-drafted reply with cited sections',
    values: ['yes', 'limited', 'unknown', 'unknown', 'limited', 'unknown'],
  },
  {
    capability: 'AI assistant grounded in your notices (text + voice)',
    values: ['yes', 'unknown', 'unknown', 'unknown', 'unknown', 'unknown'],
  },
  {
    capability: 'CA ↔ client collaboration (roles, approvals)',
    values: ['yes', 'limited', 'limited', 'unknown', 'unknown', 'unknown'],
  },
  {
    capability: 'Exportable audit trail',
    values: ['yes', 'yes', 'yes', 'limited', 'limited', 'unknown'],
  },
  {
    capability: 'Mobile + web access',
    values: ['yes', 'yes', 'yes', 'limited', 'limited', 'limited'],
  },
]

function SupportCell({ value, highlight }: { value: Support; highlight: boolean }) {
  if (value === 'yes') {
    return (
      <span className="inline-flex items-center justify-center">
        <span
          className={
            highlight
              ? 'flex h-6 w-6 items-center justify-center rounded-full bg-azure-100'
              : 'flex h-6 w-6 items-center justify-center rounded-full bg-mint-100'
          }
        >
          <Check
            className={highlight ? 'h-3.5 w-3.5 text-azure-600' : 'h-3.5 w-3.5 text-mint-600'}
            aria-hidden
          />
        </span>
        <span className="sr-only">Available</span>
      </span>
    )
  }
  if (value === 'limited') {
    return (
      <span className="inline-flex items-center justify-center">
        <CircleDot className="h-4 w-4 text-amber-500" aria-hidden />
        <span className="sr-only">Limited or part of a broader suite</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center justify-center">
      <Minus className="h-4 w-4 text-ink/20" aria-hidden />
      <span className="sr-only">Not clearly listed</span>
    </span>
  )
}

export function ComparisonSection() {
  return (
    <section id="comparison" className="lp-section bg-paper">
      <div className="lp-container">
        <SectionHeader
          eyebrow="How we compare"
          title="Most GST tools file your returns. We answer your notices."
          lead="Great accounting and filing software already exists. EffortlessInsight is built for the job those tools leave to you: catching every GST notice, explaining it, and getting a reply out before the deadline."
        />

        {/* Comparison matrix: scrolls sideways on small screens, with a sticky
            first column so the capability label stays visible. */}
        <div className="mt-12 md:mt-16">
          <p className="mb-3 text-xs text-ink-faint lg:hidden" aria-hidden>
            Scroll the table sideways to compare →
          </p>
          <div className="overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <caption className="sr-only">
                Comparison of {COMPANY.brand} and other GST tools across GST notice-management capabilities
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="lp-label sticky left-0 z-10 bg-white px-6 py-5 text-left">
                    Capability
                  </th>
                  {COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className={col.highlight ? 'bg-azure-50 px-3 py-5 text-center align-bottom' : 'px-3 py-5 text-center align-bottom'}
                    >
                      <span className={col.highlight ? 'text-sm font-semibold text-primary-800' : 'text-sm font-medium text-ink-muted'}>
                        {col.label}
                      </span>
                      {col.highlight && (
                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-primary-600">
                          Notice-first
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.capability} className="border-b border-line last:border-b-0">
                    <th scope="row" className="sticky left-0 z-10 bg-white px-6 py-4 text-left font-medium text-ink-soft">
                      {row.capability}
                    </th>
                    {row.values.map((value, colIndex) => {
                      const col = COLUMNS[colIndex]
                      return (
                        <td key={col.key} className={`px-3 py-4 text-center ${col.highlight ? 'bg-azure-50/70' : ''}`}>
                          <SupportCell value={value} highlight={col.highlight ?? false} />
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint-100">
                  <Check className="h-3 w-3 text-mint-600" aria-hidden />
                </span>
                Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CircleDot className="h-4 w-4 text-amber-500" aria-hidden />
                Limited / part of a broader suite
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Minus className="h-4 w-4 text-ink/20" aria-hidden />
                Not clearly listed
              </span>
            </div>

            {/* Honest, legally-safe disclaimer, kept to the minimum that covers us:
                dated + "—" means undocumented (not absent) + trademark note + verify. */}
            <p className="max-w-xl text-xs leading-relaxed text-ink-faint lg:text-right">
              Based on public information, Oct 2026; &ldquo;—&rdquo; means not clearly listed, not absent.
              Trademarks belong to their owners. Verify current features with each vendor.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
