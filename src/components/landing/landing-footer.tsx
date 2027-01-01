import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin, Phone, Linkedin, Twitter, Instagram, Facebook, Youtube } from 'lucide-react'
import { COMPANY } from '@/lib/company'
import { StoreBadges } from './store-badges'

// Social accounts (real, created 2026-09-08). Entries with an empty URL in
// COMPANY.socials (e.g. YouTube until the channel exists) are skipped.
const socialLinks = [
  { label: 'LinkedIn', href: COMPANY.socials.linkedin, icon: Linkedin },
  { label: 'X (Twitter)', href: COMPANY.socials.twitter, icon: Twitter },
  { label: 'Instagram', href: COMPANY.socials.instagram, icon: Instagram },
  { label: 'Facebook', href: COMPANY.socials.facebook, icon: Facebook },
  { label: 'YouTube', href: COMPANY.socials.youtube, icon: Youtube },
].filter((s) => s.href)

const footerLinks = {
  product: {
    title: 'Product',
    links: [
      { label: 'Product', href: '/#product' },
      { label: 'AI assistant', href: '/#ai-assistants' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Security', href: '/#security' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  audiences: {
    title: 'Solutions',
    links: [
      { label: 'For business owners', href: '/business' },
      { label: 'For Chartered Accountants', href: '/chartered-accountants' },
      { label: 'For finance teams', href: '/finance-teams' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      // TODO(marketing): add an About page (real founder/company story) and
      // link it here — a fabricated one is worse than none.
      { label: 'Contact', href: '/contact' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
      { label: 'Refund policy', href: '/refund' },
    ],
  },
}

export function LandingFooter() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="lp-container py-16 md:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          {/* Logo & one-liner */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-300">
              <Image
                src="/logo.svg"
                alt="EffortlessInsight logo - Return to homepage"
                width={200}
                height={40}
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              India&apos;s AI-powered GST Notice Operating System. Notices found, explained, and answered on
              time.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Mail className="h-4 w-4" aria-hidden />
                {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phoneHref}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Phone className="h-4 w-4" aria-hidden />
                {COMPANY.phone}
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{COMPANY.addressInline}</span>
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`EffortlessInsight on ${social.label}`}
                  className="rounded-full border border-white/10 p-2.5 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-300"
                >
                  <social.icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
            <div className="mt-8">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                Get the app
              </h4>
              <StoreBadges variant="dark" className="mt-4" />
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                {section.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm">
              &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              CIN {COMPANY.cin} · GSTIN {COMPANY.gstin}
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Made in India · OTP-verified access · No password storage · Data hosted in India
          </p>
        </div>
      </div>
    </footer>
  )
}
