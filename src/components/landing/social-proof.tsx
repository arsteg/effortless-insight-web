import Link from 'next/link'
import { SectionHeader } from './section-header'
import { ArrowRight, FileSearch, IndianRupee, ShieldCheck, Ban } from 'lucide-react'

/**
 * Proof, the honest way. We have no customer logos or testimonials yet and
 * refuse to invent any — so this section offers proof a visitor can verify
 * in the next ten minutes, and says out loud that we don't fake numbers.
 *
 * TODO(marketing): when real customer quotes exist (with permission), add
 * them here — name, role, company. Until then, nothing invented.
 */

const proofs = [
  {
    icon: FileSearch,
    title: 'Test it on your own notice',
    body: 'Connect a GSTIN free and watch a real notice from your own portal get explained. No demo data, no scripted video — your case.',
  },
  {
    icon: IndianRupee,
    title: 'Pricing with nothing hidden',
    body: 'Every plan, every limit and every feature is public. No "book a call to see pricing", no surprise charges after the trial.',
  },
  {
    icon: ShieldCheck,
    title: 'Security you can interrogate',
    body: 'OTP-only access, no password storage, data in India, full audit trail — each claim is spelled out above and in the FAQ, in plain words.',
  },
  {
    icon: Ban,
    title: 'No invented numbers',
    body: 'You won’t find "trusted by 10,000 businesses" here, because we’re onboarding our first customers now. When real reviews exist, they’ll appear — unedited.',
  },
]

export function SocialProof() {
  return (
    <section className="lp-section bg-paper pb-0 md:pb-0">
      <div className="lp-container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Why trust us"
              title="We&apos;re new. Here&apos;s proof that doesn&apos;t need our word for it."
              lead="The most convincing demo is your own GSTIN. Everything else you can check before signing up."
            />
            <p className="mt-8 text-[15px] leading-relaxed text-ink-muted">
              Being an early customer has one real perk: your feedback shapes the roadmap.
            </p>
            <Link href="/register" className="lp-link group mt-4">
              Judge us on your own notice
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <dl className="border-b border-line">
            {proofs.map((proof, i) => (
              <div key={proof.title} className="flex gap-6 border-t border-line py-7">
                <span className="font-mono text-xs leading-7 text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <dt className="flex items-center gap-2.5 text-lg font-semibold text-ink">
                    <proof.icon className="h-[18px] w-[18px] text-primary-600" aria-hidden />
                    {proof.title}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-muted">{proof.body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
