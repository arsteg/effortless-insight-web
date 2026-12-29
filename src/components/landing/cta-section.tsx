import Link from 'next/link'
import { ArrowRight, Play, Smartphone } from 'lucide-react'

export function CTASection() {
  return (
    <section className="bg-white pb-20 md:pb-28">
      <div className="lp-container">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center sm:px-12 md:py-24">
          {/* One restrained glow and a faded dot grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-60%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-azure-500/30 blur-[130px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
          />

          <div className="relative mx-auto max-w-3xl">
            <p className="lp-eyebrow lp-eyebrow-dark">Get started</p>
            <h2 className="mt-5 font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              The next notice doesn&apos;t have to be scary.
            </h2>
            <p className="lp-lead mx-auto mt-6 max-w-xl text-slate-300">
              Connect a GSTIN in two minutes. If a notice is already waiting on the portal, you&apos;ll
              understand it before your trial is an hour old.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register" className="lp-btn lp-btn-light group w-full sm:w-auto">
                Start free 14-day trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link href="/contact" className="lp-btn lp-btn-outline-dark w-full sm:w-auto">
                Talk to sales
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              No credit card · Paid plans from ₹25/week · No password storage · Data hosted in India
            </p>

            {/* Mobile apps */}
            <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-center">
              <p className="text-sm text-slate-300">Also on your phone</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.arsteg.effortlessinsightapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download EffortlessInsight for Android on Google Play (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-white transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-300"
                >
                  <Play className="h-5 w-5" fill="currentColor" aria-hidden />
                  <span className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
                    <span className="block text-sm font-semibold leading-tight">Google Play</span>
                  </span>
                </a>
                <a
                  href="https://apps.apple.com/in/app/effortlessinsight/id6819149534"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download EffortlessInsight for iPhone on the App Store (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-white transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-300"
                >
                  <Smartphone className="h-5 w-5" aria-hidden />
                  <span className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-300">Download on the</span>
                    <span className="block text-sm font-semibold leading-tight">App Store</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
