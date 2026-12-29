import Link from 'next/link'
import { ArrowRight, ChevronDown, FileText, Gauge, ListChecks, FolderOpen, Scale } from 'lucide-react'
import { SectionHeader } from './section-header'

const steps = [
  {
    number: '01',
    title: 'Connect once',
    body: 'Verify your GSTIN with an OTP, or connect Gmail/Outlook for automatic email scanning. Either way, notices land in one place.',
    time: '2 minutes',
  },
  {
    number: '02',
    title: 'We watch the portal',
    body: 'New notices are fetched, read, and explained automatically. Deadlines go on your calendar and your WhatsApp.',
    time: 'Runs by itself',
  },
  {
    number: '03',
    title: 'You respond with confidence',
    body: 'Open the plain-English summary, review the drafted reply, loop in your CA if you want a second pair of eyes. Done.',
    time: '~15 minutes per notice',
  },
]

// The AI pipeline, in plain words — depth for the visitor who wants to know
// what actually happens between sync and report. Deliberately no per-stage
// timings: we don't publish speed numbers we haven't measured.
const pipeline = [
  { stage: 'Document read', desc: 'The notice PDF, scan or photo is read — tables, stamps and handwriting included' },
  { stage: 'Key details extracted', desc: 'GSTIN, amounts, dates, notice number and cited sections identified' },
  { stage: 'Notice classified', desc: 'Matched against 150+ notice types across 11 GST categories' },
  { stage: 'Legal context matched', desc: 'Relevant GST rules, circulars and precedents pulled in' },
  { stage: 'Analysis written', desc: 'Summary, risk assessment and action plan drafted in English and Hindi' },
  { stage: 'Facts double-checked', desc: 'A verification pass checks every claim against the notice itself' },
  { stage: 'Report ready', desc: 'Your plain-English report lands in the dashboard' },
]

const outputs = [
  { icon: FileText, label: 'Executive summary', sub: 'English & Hindi' },
  { icon: Gauge, label: 'Risk assessment', sub: 'Score 0–100, Low → Critical' },
  { icon: ListChecks, label: 'Action items', sub: 'Prioritized, with due dates' },
  { icon: FolderOpen, label: 'Required documents', sub: 'What to collect, per notice' },
  { icon: Scale, label: 'Legal references', sub: 'Sections, rules & circulars' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="lp-section bg-white">
      <div className="lp-container">
        <SectionHeader
          eyebrow="How it works"
          title="Set it up before your chai gets cold"
          lead="Three steps, and only the first one needs you."
        />

        {/* Three steps on one line */}
        <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-0">
          {steps.map((step, i) => (
            <li key={step.number} className="relative md:pr-10">
              <div className="flex items-center">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-ink font-mono text-sm text-white">
                  {step.number}
                </span>
                {i < steps.length - 1 && <span aria-hidden className="ml-4 hidden h-px flex-1 bg-line md:block" />}
              </div>
              <h3 className="lp-h3 mt-6">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{step.body}</p>
              <p className="mt-4 inline-flex rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink-soft ring-1 ring-inset ring-line">
                {step.time}
              </p>
            </li>
          ))}
        </ol>

        {/* What you get from every analysis */}
        <div className="mt-16 rounded-3xl border border-line bg-paper md:mt-20">
          <p className="lp-label px-7 pt-7 sm:px-10">Every analyzed notice comes back with</p>
          <dl className="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-5">
            {outputs.map((o) => (
              <div
                key={o.label}
                className="border-b border-line px-7 py-6 last:border-b-0 sm:px-10 lg:border-b-0 lg:border-r lg:px-6 lg:last:border-r-0"
              >
                <o.icon className="h-5 w-5 text-primary-600" aria-hidden />
                <dt className="mt-4 font-semibold text-ink">{o.label}</dt>
                <dd className="mt-1 text-sm text-ink-muted">{o.sub}</dd>
              </div>
            ))}
          </dl>

          {/* Depth on demand: the analysis, stage by stage */}
          <details className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-5 text-[15px] font-semibold text-ink transition-colors hover:text-primary-700 sm:px-10 [&::-webkit-details-marker]:hidden">
              What actually happens during the analysis?
              <ChevronDown className="h-5 w-5 flex-shrink-0 text-ink-faint transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="px-7 pb-8 sm:px-10">
              <ol className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {pipeline.map((p, i) => (
                  <li key={p.stage} className="flex gap-4">
                    <span className="font-mono text-xs leading-6 text-primary-700">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-semibold text-ink">{p.stage}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-7 max-w-2xl text-sm leading-relaxed text-ink-muted">
                All of it automatic, from portal to plain English, with a verification pass so the analysis
                sticks to what the notice actually says.
              </p>
            </div>
          </details>
        </div>

        <div className="mt-10">
          <Link href="/register" className="lp-btn lp-btn-primary group">
            Connect your first GSTIN free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
