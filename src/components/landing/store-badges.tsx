import { Play } from 'lucide-react'
import { COMPANY } from '@/lib/company'
import { cn } from '@/lib/utils'

/**
 * Google Play + App Store download badges. One component so every placement
 * (hero, closing CTA, footer) points at the same listings — the URLs live in
 * COMPANY.apps.
 *
 * `variant` is the surface the badges sit on: `light` renders solid dark
 * badges for white/paper sections, `dark` renders outlined badges for ink
 * sections.
 */

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  )
}

const badgeBase =
  'inline-flex items-center gap-2.5 rounded-xl px-4 py-2 text-white transition-colors focus-visible:outline-none focus-visible:ring-2'

const badgeVariant = {
  light: 'bg-ink shadow-soft hover:bg-ink/85 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
  dark: 'border border-white/15 bg-white/5 hover:border-white/35 hover:bg-white/10 focus-visible:ring-azure-300',
}

export function StoreBadges({
  variant = 'dark',
  className,
}: {
  variant?: 'light' | 'dark'
  className?: string
}) {
  const badge = cn(badgeBase, badgeVariant[variant])

  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <a
        href={COMPANY.apps.android}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download EffortlessInsight for Android on Google Play (opens in a new tab)"
        className={badge}
      >
        <Play className="h-5 w-5" fill="currentColor" aria-hidden />
        <span className="text-left">
          <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
          <span className="block text-sm font-semibold leading-tight">Google Play</span>
        </span>
      </a>
      <a
        href={COMPANY.apps.ios}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download EffortlessInsight for iPhone on the App Store (opens in a new tab)"
        className={badge}
      >
        <AppleGlyph className="h-5 w-5" />
        <span className="text-left">
          <span className="block text-[10px] uppercase tracking-wider text-slate-300">Download on the</span>
          <span className="block text-sm font-semibold leading-tight">App Store</span>
        </span>
      </a>
    </div>
  )
}
