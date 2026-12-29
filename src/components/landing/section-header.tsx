import { cn } from '@/lib/utils'

/**
 * The one section heading used across the landing page: mono eyebrow, display
 * headline, optional lead. Left-aligned by default so sections read like a
 * document; `center` is for the few moments that stand alone.
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  dark = false,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}>
      <p className={cn('lp-eyebrow', dark && 'lp-eyebrow-dark')}>{eyebrow}</p>
      <h2 className={cn('lp-h2 mt-5', dark && 'text-white')}>{title}</h2>
      {lead ? (
        <p className={cn('lp-lead mt-5', align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl', dark && 'text-slate-300')}>
          {lead}
        </p>
      ) : null}
    </div>
  )
}
