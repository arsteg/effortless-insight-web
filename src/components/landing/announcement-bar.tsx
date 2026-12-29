import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Thin full-width bar that points to the AI assistant section of the homepage.
 * Used at the top of the landing header and of pages that have their own header.
 */
export function AnnouncementBar({ className }: { className?: string }) {
  return (
    <Link
      href="/#ai-assistants"
      className={cn(
        'group flex items-center justify-center gap-2 bg-ink px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-azure-400',
        className
      )}
    >
      <span className="rounded-full bg-azure-500 px-2 py-0.5 text-xs font-semibold text-white">New</span>
      <span className="sm:hidden">Ask your AI assistant about your notices</span>
      <span className="hidden sm:inline">
        Ask your own AI assistant about your GST notices. No more re-uploading PDFs
      </span>
      <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  )
}
