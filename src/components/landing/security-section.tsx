import {
  ShieldCheck,
  Fingerprint,
  KeyRound,
  MapPin,
  Lock,
  ScrollText,
  Building2,
  MonitorSmartphone,
  Landmark,
  ArrowRight,
  Mail,
  Bot,
} from 'lucide-react'
import Link from 'next/link'
import { SectionHeader } from './section-header'

/**
 * The single security section on the page: how access works (the flow),
 * the six facts that matter, and the compliance posture — once, strongly.
 *
 * TODO(marketing): add ISO 27001 / SOC 2 badges here ONLY once certification
 * is actually complete — do not claim them before.
 * TODO(marketing): if/when the licensed-GSP integration goes live, this is
 * where to say "Licensed GSP connection" — it is deliberately NOT claimed now
 * because the GSP pathway is not the active sync mechanism.
 */

const flow = [
  {
    icon: Building2,
    title: 'You authorize',
    sub: 'OTP sent to your registered GST mobile — takes 2 minutes',
  },
  {
    icon: MonitorSmartphone,
    title: 'EffortlessInsight',
    sub: 'Holds only an encrypted session token — never your password',
  },
  {
    icon: ShieldCheck,
    title: 'Secure gateway',
    sub: 'Encrypted, authorized access — no credentials shared',
  },
  {
    icon: Landmark,
    title: 'GST Portal',
    sub: 'gst.gov.in — the official source of every notice',
  },
]

const facts = [
  {
    icon: ShieldCheck,
    title: 'Access you control',
    body: 'The connection to the GST portal is authorized by you and only reads your notices. Nothing is filed, changed or submitted without you.',
  },
  {
    icon: Fingerprint,
    title: 'You authorize with OTP',
    body: 'Access is granted by you, with the same OTP the portal sends you. Revoke it anytime — tokens are invalidated immediately.',
  },
  {
    icon: Mail,
    title: 'Email: read-only, GST only',
    body: 'Email sync only reads emails from verified GST authority addresses. Your personal emails are never accessed or stored.',
  },
  {
    icon: KeyRound,
    title: 'We never store your password',
    body: 'Your GST portal password is never asked for, never seen, never saved. Only encrypted session tokens are retained.',
  },
  {
    icon: MapPin,
    title: 'Your data is stored in India',
    body: 'All storage and backups live in Indian data centres (Mumbai region), in line with Indian data-protection requirements.',
  },
  {
    icon: Lock,
    title: 'Encrypted in transit and at rest',
    body: 'TLS on every connection; sensitive fields like session tokens and GSTINs protected with AES-256 encryption.',
  },
  {
    icon: ScrollText,
    title: 'Every action logged',
    body: 'A full audit trail of every sync, retrieval and access event, with timestamps — exportable for your auditors.',
  },
  {
    icon: Bot,
    title: 'AI that can’t act alone',
    body: 'The AI assistant reads your data; it never changes it. Anything it proposes to do becomes a confirmation card — nothing runs until you approve it.',
  },
]

const compliance = [
  'DPDP Act 2023 aligned',
  '8-year record retention',
  'Role-based access with 2FA',
  'Account lockout & session controls',
]

export function SecuritySection() {
  return (
    <section id="security" className="lp-section bg-white">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Security"
          title="Your tax data. Treated like tax data."
          lead="How access works, and the facts worth knowing before you connect anything to your GSTIN."
        />

        {/* Access flow */}
        <ol className="mt-12 grid overflow-hidden rounded-3xl border border-line bg-paper md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {flow.map((node, i) => (
            <li
              key={node.title}
              className="relative border-b border-line p-7 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 md:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary-700 ring-1 ring-inset ring-line">
                  <node.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-5 font-semibold text-ink">{node.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{node.sub}</p>
              {i < flow.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink-faint lg:flex"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* The facts */}
        <dl className="mt-14 grid gap-x-12 md:grid-cols-2 lg:gap-x-20">
          {facts.map((fact) => (
            <div key={fact.title} className="flex gap-5 border-t border-line py-6">
              <fact.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" aria-hidden />
              <div>
                <dt className="font-semibold text-ink">{fact.title}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{fact.body}</dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Compliance posture */}
        <div className="flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2">
            {compliance.map((item) => (
              <li
                key={item}
                className="rounded-full bg-paper px-3.5 py-1.5 font-mono text-xs text-ink-soft ring-1 ring-inset ring-line"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-ink-muted">
            More questions about access, encryption or disconnecting? The{' '}
            <Link href="#faq" className="font-semibold text-primary-700 underline-offset-4 hover:underline">
              security FAQ
            </Link>{' '}
            covers the details.
          </p>
        </div>
      </div>
    </section>
  )
}
