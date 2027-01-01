import Link from 'next/link'
import { ArrowRight, ArrowUp, Check, Fingerprint, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { StoreBadges } from './store-badges'

/**
 * Hero: the promise in one line, then the product itself. The visual is the
 * working screen a customer lands on: the notice list, one notice explained in
 * plain English, and the assistant answering from that notice. Every figure in
 * it is sample data and is labelled so.
 */

const capabilities = [
  { value: 'Minutes', label: 'From notice to full analysis' },
  { value: '150+', label: 'Notice types covered' },
  { value: '11', label: 'GST categories' },
  { value: 'EN + HI', label: 'English, Hindi and Hinglish' },
]

const inbox = [
  { id: 'DRC-01', client: 'Sharma Textiles', due: '15 days', tone: 'bg-amber-50 text-amber-800', active: true },
  { id: 'ASMT-10', client: 'GreenLeaf Foods', due: '3 days', tone: 'bg-coral-50 text-coral-700' },
  { id: 'GSTR-3A', client: 'Apex Traders', due: '21 days', tone: 'bg-paper-deep text-ink-muted' },
  { id: 'REG-17', client: 'Apex Traders', due: 'Replied', tone: 'bg-mint-50 text-mint-700' },
]

const actions = [
  'Collect invoices from 3 flagged suppliers',
  'Verify GSTR-2B entries for March',
  'File the reply before 24 August',
]

function Workspace() {
  return (
    <div className="lp-window text-left">
      {/* Window bar */}
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="ml-3 rounded-md border border-line bg-white px-3 py-0.5 font-mono text-[11px] text-ink-faint">
          effortlessinsight.in
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-ink-faint">Sample data</span>
      </div>

      <div className="grid md:grid-cols-[232px_1fr] lg:grid-cols-[232px_1fr_300px]">
        {/* Notice list */}
        <div className="hidden border-r border-line bg-paper/50 p-3 md:block">
          <div className="flex items-center justify-between px-2 pb-3 pt-1">
            <p className="text-[13px] font-semibold text-ink">Notices</p>
            <p className="font-mono text-[11px] text-ink-faint">12 active</p>
          </div>
          <ul className="space-y-1">
            {inbox.map((n) => (
              <li
                key={n.id}
                className={
                  n.active
                    ? 'rounded-xl border border-line bg-white px-3 py-2.5 shadow-soft'
                    : 'rounded-xl border border-transparent px-3 py-2.5'
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium text-ink">{n.id}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${n.tone}`}>{n.due}</span>
                </div>
                <p className="mt-1 truncate text-[12px] text-ink-muted">{n.client}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* The notice, explained */}
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">Received today, 9:14 AM</p>
              <p className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink">
                DRC-01 · Tax demand notice
              </p>
            </div>
            <div className="text-right">
              <p className="text-[12px] font-semibold text-coral-700">High risk · 72/100</p>
              <div className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-paper-deep">
                <div className="h-full w-[72%] rounded-full bg-coral-500" />
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5">
            <div>
              <p className="lp-label">What this means</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                The department believes ₹2,45,000 of input tax credit was claimed incorrectly in FY 2024-25.
                You can contest this with purchase invoices.
              </p>
            </div>
            <div>
              <p className="lp-label">What to do</p>
              <ul className="mt-2.5 space-y-2">
                {actions.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 text-[14px] text-ink-soft">
                    <span className="flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full bg-mint-100">
                      <Check className="h-3 w-3 text-mint-700" aria-hidden />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/70 bg-amber-50 px-4 py-3">
            <p className="text-[14px] font-medium text-amber-900">Respond by 24 August</p>
            <p className="nums font-mono text-[12px] font-medium text-amber-800">15 days left</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white">Draft reply ready</span>
            <span className="rounded-full border border-line px-3.5 py-1.5 text-[12px] font-medium text-ink-soft">
              Share with CA
            </span>
          </div>
        </div>

        {/* The assistant */}
        <div className="hidden flex-col border-l border-line bg-paper/50 p-4 lg:flex">
          <p className="flex items-center gap-2 px-1 text-[13px] font-semibold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-primary-600" aria-hidden />
            Ask about this notice
          </p>
          <div className="mt-4 flex flex-1 flex-col gap-3">
            <p className="ml-6 rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] leading-relaxed text-white">
              Can I contest this demand? What proof do I need?
            </p>
            <div className="mr-3 rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-3 text-[13px] leading-relaxed text-ink-soft">
              Yes, it is contestable. For this notice you need:
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>Invoices from the 3 flagged suppliers</li>
                <li>Bank entries showing payment</li>
                <li>Their GSTR-1 filings</li>
              </ol>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-full border border-line bg-white py-1.5 pl-4 pr-1.5">
            <span className="text-[12px] text-ink-faint">Ask in English or Hindi</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-600">
              <ArrowUp className="h-3.5 w-3.5 text-white" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-36 md:pt-44">
      {/* Backdrop: a warm wash, one azure glow and a faded dot grid */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[760px] bg-gradient-to-b from-paper via-paper/60 to-white" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-220px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-azure-200/35 blur-[120px]"
      />
      <div aria-hidden className="lp-dots pointer-events-none absolute inset-x-0 top-0 h-[760px]" />

      <div className="lp-container relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="lp-eyebrow lp-rise">GST notice operating system</p>

          <h1
            className="lp-rise mt-6 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.75rem]"
            style={{ animationDelay: '60ms' }}
          >
            A GST notice shouldn&apos;t <span className="block text-primary-600">ruin your week.</span>
          </h1>

          <p
            className="lp-lead lp-rise mx-auto mt-6 max-w-2xl md:text-xl md:leading-[1.6]"
            style={{ animationDelay: '120ms' }}
          >
            EffortlessInsight finds every notice on the GST portal, explains it in plain English, reminds you
            before every deadline, and drafts a first reply for you and your CA to finalize.
          </p>

          <div
            className="lp-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: '180ms' }}
          >
            <Link href="/register" className="lp-btn lp-btn-primary group w-full sm:w-auto">
              Start free 14-day trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link href="#product" className="lp-btn lp-btn-secondary w-full sm:w-auto">
              See how it works
            </Link>
          </div>

          <p className="lp-rise mt-5 text-sm text-ink-faint" style={{ animationDelay: '220ms' }}>
            No credit card. No sales call. Works <span className="font-medium text-ink-soft">with</span> your CA,
            never instead of them.
          </p>

          {/* Mobile apps */}
          <div
            className="lp-rise mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: '260ms' }}
          >
            <p className="text-sm font-medium text-ink-muted">Also on your phone</p>
            <StoreBadges variant="light" className="justify-center" />
          </div>
        </div>

        {/* The product */}
        <div className="lp-rise relative mx-auto mt-14 max-w-[1120px] md:mt-20" style={{ animationDelay: '280ms' }}>
          <Workspace />

          {/* WhatsApp reminder */}
          <div className="absolute -bottom-7 left-4 hidden items-center gap-3 rounded-2xl border border-line bg-white py-3 pl-3 pr-5 shadow-elevated sm:flex lg:-left-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-100">
              <svg className="h-5 w-5 text-mint-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.1-1.7 1.2-.5 0-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c0 .2.1.3 0 .5l-.3.5-.5.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l1-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3 0 .1 0 .7-.2 1.4Z" />
              </svg>
            </span>
            <span>
              <span className="block text-[13px] font-semibold text-ink">WhatsApp reminder</span>
              <span className="block text-[12px] text-ink-muted">ASMT-10 reply due in 3 days</span>
            </span>
          </div>
        </div>

        {/* Trust and coverage, in one quiet band */}
        <div className="mt-20 border-t border-line md:mt-24">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6 text-sm text-ink-muted">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-mint-600" aria-hidden /> Authorized portal access
            </li>
            <li className="flex items-center gap-2">
              <Fingerprint className="h-4 w-4 text-primary-600" aria-hidden /> OTP-verified, no passwords stored
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ink-faint" aria-hidden /> Data stored in India
            </li>
          </ul>
          <dl className="grid grid-cols-2 border-t border-line md:grid-cols-4 md:divide-x md:divide-line">
            {capabilities.map((c, i) => (
              <div
                key={c.label}
                className={`px-2 py-8 text-center md:px-6 ${i < 2 ? 'border-b border-line md:border-b-0' : ''} ${i % 2 === 0 ? 'border-r border-line md:border-r-0' : ''}`}
              >
                <dd className="nums font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                  {c.value}
                </dd>
                <dt className="mt-2 text-sm text-ink-muted">{c.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
