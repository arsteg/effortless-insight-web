import { ArrowDown, ArrowRight } from 'lucide-react'
import { SectionHeader } from './section-header'

/**
 * The problem, felt: the same notice as the department writes it and as
 * EffortlessInsight explains it, side by side in one frame. Closes with the
 * whole life of a notice on a single line.
 */

const journey = [
  'Notice arrives on the portal',
  'Fetched and analyzed automatically',
  'Explained in plain English',
  'Deadline tracked and reminded',
  'Reply drafted for review',
  'CA collaborates and files',
  'Business stays compliant',
]

const answers = [
  {
    label: 'In one sentence',
    body: 'The department says you claimed ₹2,45,000 more input credit than your suppliers reported, and wants you to explain why.',
  },
  {
    label: 'How serious is it?',
    body: 'High priority, but defendable. Most cases like this are resolved by submitting matching purchase invoices.',
  },
  {
    label: 'Your next step',
    body: 'Collect invoices from these 3 suppliers. A draft reply is ready. Share it with your CA in one click.',
  },
]

const mark = 'rounded-[3px] bg-coral-100/80 px-1 text-coral-800'

export function StorySection() {
  return (
    <section id="story" className="lp-section bg-white">
      <div className="lp-container">
        <SectionHeader
          eyebrow="The moment it arrives"
          title={
            <>
              You didn&apos;t study tax law.
              <br className="hidden sm:block" /> The notice assumes you did.
            </>
          }
          lead="Every notice is pages of sections, sub-sections and legal Hindi-English, and the deadline clock is already running. Here is the same notice, before and after EffortlessInsight."
        />

        <div className="relative mt-12 grid overflow-hidden rounded-3xl border border-line md:mt-16 lg:grid-cols-2">
          {/* Before: the raw notice */}
          <div className="bg-paper p-7 sm:p-10">
            <p className="lp-label">What the portal sends you</p>
            <div className="mt-6 space-y-4 font-mono text-[13px] leading-[1.9] text-ink-muted">
              <p>
                &ldquo;Whereas on scrutiny of returns furnished by the registered person under{' '}
                <span className={mark}>sub-section (1) of section 39</span> for the tax period April 2024 – March
                2025, discrepancies were noticed with regard to excess availment of input tax credit under{' '}
                <span className={mark}>section 16 read with rule 36(4)</span>&hellip;
              </p>
              <p>
                &hellip;you are hereby directed to show cause as to why the said amount of{' '}
                <span className={mark}>₹2,45,000/-</span> along with interest under{' '}
                <span className={mark}>section 50</span> and penalty under{' '}
                <span className={mark}>section 122</span> should not be recovered under the provisions of{' '}
                <span className={mark}>section 73(1)</span>&hellip;&rdquo;
              </p>
            </div>
            <p className="mt-8 border-t border-line pt-5 text-sm text-ink-muted">
              3 pages. 14 legal references. One anxious evening.
            </p>
          </div>

          {/* The hand-off */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-primary-600 shadow-card lg:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
          <span
            aria-hidden
            className="mx-auto -my-5 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-primary-600 shadow-card lg:hidden"
            style={{ position: 'relative', zIndex: 10 }}
          >
            <ArrowDown className="h-4 w-4" />
          </span>

          {/* After: the explanation */}
          <div className="border-t border-line bg-white p-7 sm:p-10 lg:border-l lg:border-t-0">
            <p className="lp-label text-primary-700">What EffortlessInsight tells you</p>
            <dl className="mt-6 divide-y divide-line">
              {answers.map((a) => (
                <div key={a.label} className="py-5 first:pt-0">
                  <dt className="text-sm font-semibold text-ink">{a.label}</dt>
                  <dd className="mt-1.5 text-[1.0625rem] leading-relaxed text-ink-soft">{a.body}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-line pt-5 text-sm font-medium text-mint-700">
              Understood in minutes, not evenings. Deadline tracked automatically.
            </p>
          </div>
        </div>

        {/* The whole life of a notice */}
        <div className="mt-16 md:mt-20">
          <p className="lp-label">The entire lifecycle, handled on one platform</p>
          <ol className="mt-7 grid gap-y-5 sm:grid-cols-2 lg:grid-cols-7 lg:gap-0">
            {journey.map((step, i) => (
              <li key={step} className="relative flex items-start gap-3 lg:block lg:pr-4">
                <div className="flex items-center lg:mb-4">
                  <span
                    className={
                      i === 0
                        ? 'h-2.5 w-2.5 flex-shrink-0 rounded-full bg-coral-500 ring-4 ring-coral-100'
                        : i === journey.length - 1
                          ? 'h-2.5 w-2.5 flex-shrink-0 rounded-full bg-mint-500 ring-4 ring-mint-100'
                          : 'h-2.5 w-2.5 flex-shrink-0 rounded-full bg-ink/25 ring-4 ring-paper-deep'
                    }
                  />
                  {i < journey.length - 1 && <span aria-hidden className="ml-2 hidden h-px flex-1 bg-line lg:block" />}
                </div>
                <p className="-mt-1 text-sm leading-snug text-ink-soft lg:mt-0">
                  <span className="mr-2 font-mono text-[11px] text-ink-faint lg:mb-1 lg:mr-0 lg:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
