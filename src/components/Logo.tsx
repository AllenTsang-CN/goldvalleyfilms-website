import { cn } from "@/lib/utils"

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <a href="#top" className={cn("group flex items-center gap-2.5", className)} aria-label="Gold Valley Films International — home">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gold-400/40 bg-gold-400/10">
        <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 46 L26 20 L34 36 L41 25 L52 46 Z" fill="url(#lg)" />
          <circle cx="45" cy="18" r="4" fill="#E9D49B" />
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E9D49B" />
              <stop offset="1" stopColor="#C99A2E" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-wide text-foreground whitespace-nowrap">
            Gold Valley Films
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-300/80 whitespace-nowrap">
            International
          </span>
        </span>
      )}
    </a>
  )
}
