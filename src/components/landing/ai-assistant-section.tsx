import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import { SectionHeader } from './section-header'

/**
 * "Connected" section, told as a pain and its relief: the chore of feeding
 * notices to an AI assistant by hand, then what changes once the assistant is
 * linked to the customer's EffortlessInsight account, then the three steps to
 * link it. The only technical text is the one command the visitor has to
 * paste, and only assistants we have connected ourselves are named.
 */

// Where the assistant connects. Same host as the rest of the app's API.
const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://api.effortlessinsight.in').replace(/\/$/, '')
const CONNECT_URL = `${API_URL}/mcp`

// Each row is one everyday annoyance and what replaces it.
const pains = [
  {
    before: 'You download the notice PDF and upload it to your assistant every time you have a question.',
    after: 'Your notices are already there. You just ask.',
  },
  {
    before: 'You copy amounts, dates and section numbers into a chat window by hand, and hope you did not miss one.',
    after: 'Ask for the demand, the deadline or the documents to collect, and get them from the notice itself.',
  },
  {
    before: 'You jump between the portal, your inbox, the dashboard and your assistant to answer one question.',
    after: 'Summaries, risk and deadlines come to the assistant you already have open.',
  },
  {
    before: 'Your assistant answers from a general idea of GST, because it has never seen your notice.',
    after: 'It answers from your own notices and the analysis already done on them.',
  },
  {
    before: 'Monday morning, someone asks what is due this week, and you start opening screens.',
    after: 'One question: "Which of my notices are due this week?"',
  },
  {
    before: 'You are never quite sure who can see what you pasted into a chat.',
    after: 'The assistant signs in as you and sees only what your role can see. Nothing is filed on the GST portal.',
  },
]

const examples = [
  'Which of my notices are due this week?',
  'Summarise the latest DRC-01 and list the documents I need.',
  'How many notices are overdue for each GSTIN?',
  'What is the total demand across my open notices?',
]

const steps = [
  {
    number: '01',
    title: 'Sign in to EffortlessInsight',
    body: 'Your assistant connects with your own sign-in, so keep your access token ready. It decides what the assistant can see.',
  },
  {
    number: '02',
    title: 'Add EffortlessInsight to your assistant',
    body: 'Paste the command shown here into your terminal, with your access token in place of the placeholder.',
  },
  {
    number: '03',
    title: 'Ask your first question',
    body: 'In your assistant, type: "Use EffortlessInsight to list my notices due this week."',
  },
]

// The sample answer shown in the conversation. Illustrative, and labelled so.
const due = [
  { id: 'ASMT-10', client: 'GreenLeaf Foods', when: '3 days' },
  { id: 'DRC-01', client: 'Sharma Textiles', when: '5 days' },
  { id: 'REG-03', client: 'Apex Traders', when: '6 days' },
]

export function AiAssistantSection() {
  return (
    <section id="ai-assistants" className="lp-section relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full bg-azure-500/20 blur-[140px]"
      />
      <div className="lp-container relative">
        <SectionHeader
          dark
          eyebrow="Works with your AI assistant"
          title="Tired of uploading the same notice to your AI assistant, again and again?"
          lead="You already use an AI assistant to think things through. But it has never seen your notices, so every question starts with the same chore: find the PDF, upload it, explain the background, repeat tomorrow."
        />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* The pain, and what replaces it */}
          <div>
            <div className="hidden grid-cols-2 gap-8 border-b border-white/10 pb-4 sm:grid">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-coral-300">
                <X className="h-3.5 w-3.5" aria-hidden /> Today
              </p>
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-mint-300">
                <Check className="h-3.5 w-3.5" aria-hidden /> Connected
              </p>
            </div>
            <ul className="divide-y divide-white/10">
              {pains.map((pain) => (
                <li key={pain.before} className="grid gap-3 py-6 sm:grid-cols-2 sm:gap-8">
                  <p className="text-[15px] leading-relaxed text-slate-400">
                    <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-coral-300 sm:hidden">
                      Today
                    </span>
                    {pain.before}
                  </p>
                  <p className="text-[15px] font-medium leading-relaxed text-white">
                    <span className="mb-1 block font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-mint-300 sm:hidden">
                      Connected
                    </span>
                    {pain.after}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* What it looks like once connected */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <p className="text-[13px] font-medium text-white">Your AI assistant</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Sample conversation</p>
              </div>
              <div className="space-y-4 p-5 sm:p-6">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-2.5 text-[14px] leading-relaxed text-white">
                  Which of my notices are due this week?
                </p>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint-400" aria-hidden />
                  Read from EffortlessInsight
                </p>
                <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] p-4 text-[14px] leading-relaxed text-slate-200">
                  Three notices are due in the next seven days:
                  <ul className="mt-3 divide-y divide-white/10">
                    {due.map((d) => (
                      <li key={d.id} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="min-w-0">
                          <span className="font-mono text-[12px] text-white">{d.id}</span>
                          <span className="ml-2.5 text-slate-400">{d.client}</span>
                        </span>
                        <span className="nums flex-shrink-0 font-mono text-[12px] text-amber-300">{d.when}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-slate-300">
                    ASMT-10 is the most urgent. Its draft reply is waiting for your CA&apos;s review.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">Things you can ask</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {examples.map((example) => (
                <li
                  key={example}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[13px] leading-snug text-slate-200"
                >
                  {example}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The relief, in one line */}
        <div className="mt-20 border-t border-white/10 pt-16 md:mt-24 md:pt-20">
          <h3 className="max-w-4xl font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-4xl">
            Your documents. Your favourite AI assistant.{' '}
            <span className="text-azure-300">Seamlessly connected.</span>
          </h3>
          <p className="lp-lead mt-5 max-w-2xl text-slate-300">
            Connect EffortlessInsight once to the assistant you already use. From then on, your notices, their
            analysis and your deadlines are one question away.
          </p>
        </div>

        {/* How to connect */}
        <div id="connect-ai" className="scroll-mt-header mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Connect your assistant in three steps
            </p>
            <ol className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {steps.map((step) => (
                <li key={step.number} className="flex gap-5 py-5">
                  <span className="font-mono text-sm text-azure-300">{step.number}</span>
                  <div>
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              <p className="border-b border-white/10 px-5 py-3 font-mono text-xs text-slate-300">Claude Code</p>
              <pre className="overflow-x-auto whitespace-pre px-5 py-5 font-mono text-[13px] leading-relaxed text-slate-100">
                <code>
                  {`claude mcp add --transport http effortlessinsight ${CONNECT_URL} \\\n  --header "Authorization: Bearer <your-access-token>"`}
                </code>
              </pre>
              <dl className="grid gap-4 border-t border-white/10 px-5 py-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-400">Connection address</dt>
                  <dd className="mt-0.5 break-all font-medium text-white">{CONNECT_URL}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Sign-in</dt>
                  <dd className="mt-0.5 font-medium text-white">Your EffortlessInsight access token</dd>
                </div>
              </dl>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Connected and checked with Claude Code. Other assistants that accept a connection address and an
              access token use the same two details.
            </p>
            <Link href="/register" className="lp-btn lp-btn-light group mt-7">
              Start your free trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
