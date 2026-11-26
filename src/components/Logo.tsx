import { cn } from "@/lib/utils"

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <a
      href="#top"
      className={cn("group inline-flex items-center", className)}
      aria-label="Gold Valley Films International — home"
    >
      <picture>
        <source srcSet="/gvf-logo.webp" type="image/webp" />
        <img
          src="/gvf-logo.png"
          alt="Gold Valley Films"
          width={600}
          height={286}
          className={cn("w-auto select-none", compact ? "h-10" : "h-12 sm:h-14")}
        />
      </picture>
    </a>
  )
}
