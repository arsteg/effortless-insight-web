'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard,
  RefreshCw,
  Sparkles,
  MessageSquareText,
  FileEdit,
  MessageCircle,
  BarChart3,
  Users,
  Smartphone,
  Check,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Interactive product tour: one capability per tab, shown as a rich mockup
 * with the concrete facts listed beside it — breadth AND depth without a
 * single wall of text.
 *
 * TODO(marketing): Replace each mockup with a real product screenshot once
 * final UI polish lands — keep the same aspect and framing.
 */

// ---------------------------------------------------------------------------
// Mockup building blocks
// ---------------------------------------------------------------------------

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="lp-window">
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="ml-3 rounded-md border border-line bg-white px-3 py-0.5 font-mono text-[11px] text-ink-faint">
          effortlessinsight.in
        </span>
        {/* All figures, clients and names in the mockups are illustrative,
            labeled so nobody reads them as real company performance. */}
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-ink-faint">Sample data</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function PhoneFrame({ children, header }: { children: React.ReactNode; header: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-white shadow-elevated">
      {header}
      <div className="p-3">
        {children}
        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-ink-faint">Sample data</p>
      </div>
    </div>
  )
}

function DashboardMock() {
  const stats = [
    { label: 'Active notices', value: '12', tone: 'text-gray-900' },
    { label: 'Due this week', value: '4', tone: 'text-amber-600' },
    { label: 'Overdue', value: '2', tone: 'text-coral-600' },
    { label: 'Amount at stake', value: '₹8.4L', tone: 'text-gray-900' },
  ]
  const rows = [
    { id: 'DRC-01', client: 'Sharma Textiles', due: '3 days', tone: 'bg-coral-50 text-coral-700' },
    { id: 'ASMT-10', client: 'GreenLeaf Foods', due: '12 days', tone: 'bg-amber-50 text-amber-700' },
    { id: 'GSTR-3A', client: 'Apex Traders', due: '21 days', tone: 'bg-gray-100 text-gray-600' },
  ]
  return (
    <BrowserFrame>
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-100 bg-gray-50/60 p-3">
            <p className={cn('text-xl font-bold', s.tone)}>{s.value}</p>
            <p className="mt-0.5 text-[11px] text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3">
            <span className="rounded-md bg-primary-50 px-2 py-1 text-[11px] font-bold text-primary-700">
              {r.id}
            </span>
            <span className="text-sm font-medium text-gray-800">{r.client}</span>
            <span className={cn('ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold', r.tone)}>
              due in {r.due}
            </span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

function SyncMock() {
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <p className="font-semibold text-gray-900">Connected GSTINs</p>
        <span className="rounded-full bg-mint-50 px-2.5 py-1 text-[11px] font-semibold text-mint-700">
          Auto-sync on
        </span>
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-xl border border-gray-100 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-gray-800">29AAACR5055K1ZN</span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-mint-700">
              <Check className="h-3 w-3" /> OTP verified
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            {[
              ['Every 6h', 'Sync interval'],
              ['2h ago', 'Last synced'],
              ['12', 'Notices found'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-lg bg-gray-50 py-1.5">
                <p className="text-xs font-bold text-gray-900">{v}</p>
                <p className="text-[10px] text-gray-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/60 p-3 text-xs text-foreground">
          <RefreshCw className="h-4 w-4 flex-shrink-0 text-primary-600" aria-hidden />
          New DRC-01 fetched from portal · analysis started automatically
        </div>
        <p className="text-center text-[11px] text-gray-500">
          Portal password never asked for, never stored
        </p>
      </div>
    </BrowserFrame>
  )
}

function AnalysisMock() {
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-gray-900">DRC-01 · Sharma Textiles</p>
          <p className="text-xs text-gray-500">Analyzed automatically after sync</p>
        </div>
        <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
          Risk: High · 72/100
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-gray-50 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">Summary</p>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">
          Department claims ₹2,45,000 excess input credit for FY 2024-25.
          Defendable with matching purchase invoices.
        </p>
      </div>
      <div className="mt-3 space-y-2">
        {['Collect invoices from 3 flagged suppliers', 'Verify GSTR-2B entries for March', 'File reply before 24 August'].map(
          (item) => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint-100">
                <Check className="h-3 w-3 text-mint-600" />
              </span>
              {item}
            </div>
          )
        )}
      </div>
    </BrowserFrame>
  )
}

function ChatMock() {
  return (
    <BrowserFrame>
      <div className="space-y-3">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-2.5 text-sm text-white">
          Can I contest this demand? What proof do I need?
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-gray-100 px-4 py-2.5 text-sm text-gray-800">
          Yes — this notice is contestable. Based on <b>your</b> DRC-01, you need:
          <br />1. Purchase invoices from the 3 flagged suppliers
          <br />2. Payment proof (bank statement entries)
          <br />3. Their GSTR-1 filings showing the sales
          <br />
          <span className="text-gray-500">Want me to draft the reply with these grounds?</span>
        </div>
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-2.5 text-sm text-white">
          Haan, draft kar do 👍
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-gray-500">
        Grounded in your actual notices — typed or spoken, English · Hindi · Hinglish
      </p>
    </BrowserFrame>
  )
}

function DraftMock() {
  return (
    <BrowserFrame>
      <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-4 font-serif text-[13px] leading-relaxed text-gray-700">
        <p className="font-semibold">To: The Proper Officer, Ward 47</p>
        <p className="mt-2">
          Subject: Reply to DRC-01 dated 09.08.2026 — ITC discrepancy of ₹2,45,000
        </p>
        <p className="mt-2">
          Respected Sir/Madam, with reference to the above notice, the taxpayer
          respectfully submits that the input tax credit in question was availed
          against valid tax invoices, duly paid through banking channels&hellip;
        </p>
        <p className="mt-2 text-gray-400">— continues with grounds, annexure list &amp; prayer —</p>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white">
          Edit draft
        </span>
        <span className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700">
          Share with CA
        </span>
        <span className="ml-auto rounded-lg bg-mint-50 px-3 py-1.5 text-xs font-medium text-mint-700">
          Ready for CA review
        </span>
      </div>
    </BrowserFrame>
  )
}

function WhatsAppMock() {
  return (
    <PhoneFrame
      header={
        <div className="flex items-center gap-2 bg-[#075E54] px-4 py-3 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
            EI
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">EffortlessInsight</p>
            <p className="text-[10px] text-white/70">GST Assistant</p>
          </div>
        </div>
      }
    >
      <div className="space-y-2 rounded-xl bg-[#ECE5DD] p-3">
        <div className="max-w-[90%] rounded-lg bg-white p-2.5 text-[12px] leading-snug text-gray-800 shadow-sm">
          ⚠️ <b>Deadline reminder</b>
          <br />
          DRC-01 reply for Sharma Textiles due in <b>3 days</b> (24 Aug).
          <br />
          <span className="text-primary-700">Open notice →</span>
        </div>
        <div className="max-w-[90%] rounded-lg bg-white p-2.5 text-[12px] leading-snug text-gray-800 shadow-sm">
          📋 <b>Your Monday digest</b>
          <br />
          2 new notices · 4 due this week · 1 reply filed ✅
        </div>
        <div className="ml-auto max-w-[75%] rounded-lg bg-[#DCF8C6] p-2.5 text-[12px] text-gray-800 shadow-sm">
          status DRC-01
        </div>
        <div className="max-w-[90%] rounded-lg bg-white p-2.5 text-[12px] leading-snug text-gray-800 shadow-sm">
          DRC-01: Draft reply ready, awaiting your CA&apos;s review. 3 days to deadline.
        </div>
      </div>
    </PhoneFrame>
  )
}

function AnalyticsMock() {
  const bars = [42, 65, 38, 80, 55, 70]
  return (
    <BrowserFrame>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-100 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
            Notices by month
          </p>
          <div className="mt-3 flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <div
                key={i}
                className={cn('flex-1 rounded-t', i === 3 ? 'bg-primary-500' : 'bg-primary-200')}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
              Avg. response time
            </p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              4.2 days <span className="text-sm font-medium text-mint-600">↓ 61%</span>
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
              Exposure closed this quarter
            </p>
            <p className="mt-1 text-2xl font-bold text-gray-900">₹14.8L</p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-right text-[11px] text-gray-400">Export: CSV · Excel · PDF</p>
    </BrowserFrame>
  )
}

function TeamMock() {
  const rows = [
    { id: 'DRC-01', who: 'Rahul M.', due: '5 days', tone: 'bg-coral-50 text-coral-700', stage: 'Drafting reply' },
    { id: 'ASMT-10', who: 'Priya S.', due: '12 days', tone: 'bg-amber-50 text-amber-700', stage: 'Collecting documents' },
    { id: 'REG-03', who: 'Amit K.', due: '8 days', tone: 'bg-amber-50 text-amber-700', stage: 'Awaiting approval' },
  ]
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <p className="font-semibold text-gray-900">Team assignments</p>
        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600">
          Compliance score 94%
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-gray-100 p-3">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-primary-50 px-2 py-1 text-[11px] font-bold text-primary-700">
                {r.id}
              </span>
              <span className="text-sm font-medium text-gray-800">{r.who}</span>
              <span className={cn('ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-semibold', r.tone)}>
                {r.due}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-gray-500">{r.stage}</p>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl bg-gray-50 p-3 text-[11px] text-gray-600">
          <Users className="h-3.5 w-3.5 flex-shrink-0 text-gray-400" aria-hidden />
          @Priya requested 2 documents from client · approval chain: preparer → reviewer → partner
        </div>
      </div>
    </BrowserFrame>
  )
}

function MobileMock() {
  return (
    <PhoneFrame
      header={
        <div className="bg-azure-900 px-4 py-3 text-white">
          <p className="text-sm font-semibold">Notices</p>
        </div>
      }
    >
      <div className="space-y-2">
        {[
          { id: 'DRC-01', client: 'Sharma Textiles', badge: '3 days', tone: 'bg-coral-50 text-coral-700' },
          { id: 'ASMT-10', client: 'GreenLeaf Foods', badge: '12 days', tone: 'bg-amber-50 text-amber-700' },
          { id: 'REG-17', client: 'Apex Traders', badge: 'Replied ✓', tone: 'bg-mint-50 text-mint-700' },
        ].map((n) => (
          <div key={n.id} className="rounded-xl border border-gray-100 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary-700">{n.id}</span>
              <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', n.tone)}>
                {n.badge}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-gray-800">{n.client}</p>
          </div>
        ))}
        <div className="rounded-xl border border-border bg-secondary/60 p-3 text-center text-xs font-medium text-foreground">
          Approve draft replies on the go
        </div>
      </div>
    </PhoneFrame>
  )
}

// ---------------------------------------------------------------------------
// Tour definition — outcome first, concrete facts beside the visual
// ---------------------------------------------------------------------------

const tabs = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    outcome: 'Your whole GST world on one screen',
    body: 'Every GSTIN, every notice, every deadline — ranked by urgency, with amounts at stake. The morning question "what needs attention?" takes one glance.',
    facts: [
      'Active, overdue and due-this-week notices with a live compliance score',
      'Entity-wise and GSTIN-wise views for multi-registration businesses',
      'Team activity feed — see who did what, when, on every notice',
    ],
    mock: DashboardMock,
  },
  {
    id: 'sync',
    icon: RefreshCw,
    label: 'Portal Sync',
    outcome: 'Notices arrive before the panic does',
    body: 'Authorize once with the OTP the portal sends you. From then on, new notices are fetched and analyzed automatically — nothing discovered weeks late.',
    facts: [
      'One-time OTP setup per GSTIN, done in about 2 minutes — no password ever stored',
      'Auto-sync every 6 hours, configurable from 1 to 24 hours, manual sync anytime',
      'Every synced notice goes straight into AI analysis and deadline tracking',
    ],
    mock: SyncMock,
  },
  {
    id: 'analysis',
    icon: Sparkles,
    label: 'AI Analysis',
    outcome: 'Understand any notice in minutes',
    body: 'Risk level, plain-English summary and a step-by-step action checklist — generated the moment a notice arrives, in English and Hindi.',
    facts: [
      '150+ notice types across 11 GST categories, classified automatically',
      'Risk score 0–100 from six weighted factors, with the reasoning shown',
      'Action items, required-document checklist and cited legal references',
    ],
    mock: AnalysisMock,
  },
  {
    id: 'chat',
    icon: MessageSquareText,
    label: 'Ask AI',
    outcome: 'Ask anything, in plain language',
    body: 'An assistant that knows your whole workspace — every notice, deadline and task. Type or speak, in English, Hindi, or the mix you actually speak.',
    facts: [
      '“Is this contestable?” “What proof do I need?” “What’s due this week?” — answered from your own notices, never generic tax advice',
      'Voice in, voice out — speak in English or Hindi and hear the answer back',
      'Read-only by design: anything it proposes to change runs only after you confirm',
    ],
    mock: ChatMock,
  },
  {
    id: 'draft',
    icon: FileEdit,
    label: 'Draft Replies',
    outcome: 'Never start from a blank page',
    body: 'A professional, properly-structured reply drafted from your notice in minutes. You or your CA polish and file — the first 80% is done.',
    facts: [
      'Choose tone and language — English or Hindi — before generating',
      'Relevant CGST Act sections and precedents cited inline',
      'Edit in place, then share with your CA for review in one click',
    ],
    mock: DraftMock,
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    outcome: 'Reminders where you actually look',
    body: 'Deadline nudges, weekly digests and status checks — on WhatsApp. Ask "status DRC-01" and get an answer in seconds.',
    facts: [
      'Commands: status, notices, deadlines, tasks — instant answers, no app switch',
      'Proactive alerts for approaching deadlines and high-risk notices',
      'Secure OTP-verified linking — included with every paid plan',
    ],
    mock: WhatsAppMock,
  },
  {
    id: 'team',
    icon: Users,
    label: 'Team & Workflow',
    outcome: 'Everyone knows whose move it is',
    body: 'Assign notices, request documents, approve replies — with roles, deadlines and escalations built in. No more "I thought you were handling it."',
    facts: [
      'Six roles from owner to view-only, including a dedicated CA role',
      'Auto-assignment rules, approval chains and SLA-based escalation',
      'Threaded comments, @mentions and client document requests per notice',
    ],
    mock: TeamMock,
  },
  {
    id: 'analytics',
    icon: BarChart3,
    label: 'Analytics',
    outcome: 'Prove compliance is under control',
    body: 'Trends, exposure and response times per GSTIN and per entity — exportable for your CFO, your board or your auditors.',
    facts: [
      '30+ metrics: by status, priority, notice type, team member and GSTIN',
      'Export to CSV, Excel or PDF — or schedule recurring reports',
      'Complete compliance history, searchable years later',
    ],
    mock: AnalyticsMock,
  },
  {
    id: 'mobile',
    icon: Smartphone,
    label: 'Mobile',
    outcome: 'The whole platform in your pocket',
    body: 'Review notices, chase deadlines and approve draft replies from anywhere — the factory floor included. Available now on Google Play and the App Store.',
    facts: [
      'Scan paper notices with your camera — straight into AI analysis',
      'Push notifications for deadlines, assignments and high-risk alerts',
      'Secure sign-in with two-factor and biometric unlock',
    ],
    mock: MobileMock,
  },
]

export function ProductTour() {
  const [active, setActive] = useState(tabs[0])

  return (
    <section id="tour" className="lp-section bg-paper pt-16 md:pt-24">
      <div className="lp-container">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink md:text-[1.75rem]">
            See it at work
          </h3>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-muted [text-wrap:balance] sm:text-right">
            One platform for the entire life of a notice. Pick a capability to see it.
          </p>
        </div>

        <div className="mt-8">
          {/* Capability list: plain toggle buttons; a full ARIA tab pattern
              (panels, roving focus) is overkill here and half-doing it hurts SRs */}
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
            aria-label="Product capabilities"
          >
            {tabs.map((tab) => {
              const on = active.id === tab.id
              return (
                <button
                  key={tab.id}
                  aria-pressed={on}
                  onClick={() => setActive(tab)}
                  className={cn(
                    'inline-flex h-10 flex-shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                    on
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink-muted hover:border-ink/25 hover:text-ink'
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Active panel, keyed so each switch replays the entrance */}
          <div
            key={active.id}
            className="animate-fade-in mt-6 grid items-center gap-10 rounded-3xl border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:p-12"
          >
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure-50 text-primary-700 ring-1 ring-inset ring-azure-100">
                <active.icon className="h-5 w-5" aria-hidden />
              </span>
              <h4 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2rem]">
                {active.outcome}
              </h4>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">{active.body}</p>
              <ul className="mt-6 space-y-3.5 border-t border-line pt-6">
                {active.facts.map((fact) => (
                  <li key={fact} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                    <Check className="mt-1 h-4 w-4 flex-shrink-0 text-mint-600" aria-hidden />
                    {fact}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="lp-link group mt-7">
                Try it free for 14 days
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
            <div className="rounded-2xl bg-paper p-4 sm:p-6">
              <active.mock />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
