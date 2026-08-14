import { ArrowRight, ArrowUpRight, Play } from "lucide-react"
import { hero } from "@/lib/content"

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden grain">
      {/* Cinematic golden-valley backdrop (pure SVG, no external assets) */}
      <div className="absolute inset-0 -z-10">
        <svg
          className="h-full w-full animate-slow-zoom"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a0a12" />
              <stop offset="0.55" stopColor="#161325" />
              <stop offset="0.8" stopColor="#3a2a1c" />
              <stop offset="1" stopColor="#7a4f1f" />
            </linearGradient>
            <radialGradient id="sun" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#ffe9b0" />
              <stop offset="0.35" stopColor="#f4c860" />
              <stop offset="0.7" stopColor="#c98a2e" stopOpacity="0.5" />
              <stop offset="1" stopColor="#c98a2e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#241a2e" />
              <stop offset="1" stopColor="#140e1c" />
            </linearGradient>
            <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a1322" />
              <stop offset="1" stopColor="#0d0913" />
            </linearGradient>
            <linearGradient id="m3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0f0a16" />
              <stop offset="1" stopColor="#07050c" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#sky)" />
          <circle cx="720" cy="560" r="320" fill="url(#sun)" />
          <circle cx="720" cy="540" r="78" fill="#ffe9b0" opacity="0.9" />

          {/* far range */}
          <path d="M0 560 L180 470 L340 540 L520 430 L700 520 L900 420 L1120 520 L1320 450 L1440 520 L1440 900 L0 900 Z" fill="url(#m1)" opacity="0.92" />
          {/* mid range with gold rim */}
          <path d="M0 650 L220 560 L420 640 L640 540 L860 630 L1080 545 L1300 640 L1440 590 L1440 900 L0 900 Z" fill="url(#m2)" />
          <path d="M0 650 L220 560 L420 640 L640 540 L860 630 L1080 545 L1300 640 L1440 590" fill="none" stroke="#d4af37" strokeOpacity="0.35" strokeWidth="2" />
          {/* near range */}
          <path d="M0 760 L260 690 L520 760 L760 680 L1000 770 L1260 690 L1440 750 L1440 900 L0 900 Z" fill="url(#m3)" />
          <path d="M0 760 L260 690 L520 760 L760 680 L1000 770 L1260 690 L1440 750" fill="none" stroke="#d4af37" strokeOpacity="0.18" strokeWidth="1.5" />
        </svg>
        {/* legibility overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(212,175,55,0.10),transparent_60%)]" />
      </div>

      <div className="container-x relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          <span className="eyebrow reveal">
            <span className="h-px w-8 bg-gold-400/60" />
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-balance reveal sm:text-6xl md:text-7xl">
            {hero.titleLines[0]}
            <br />
            <span className="gold-text">{hero.titleLines[1]}</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground/75 reveal sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 reveal">
            <a
              href={hero.ctaPrimary.href}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-[#1a1408] shadow-gold transition-transform hover:-translate-y-0.5"
            >
              {hero.ctaPrimary.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-gold-400/50 hover:text-gold-200"
            >
              <Play className="h-4 w-4 fill-current" />
              {hero.ctaSecondary.label}
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-foreground/55 reveal">
            <span className="inline-flex h-2 w-2 rounded-full bg-gold-400 shadow-[0_0_12px_2px_rgba(212,175,55,0.6)]" />
            {hero.note}
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#films"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-foreground/40 transition-colors hover:text-gold-300 sm:flex"
        aria-label="Scroll to films"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowUpRight className="h-4 w-4 rotate-90" />
      </a>
    </section>
  )
}
