import { ArrowUpRight, Play, Mail, Clapperboard } from "lucide-react"
import { films, site, type Film } from "@/lib/content"
import { cn } from "@/lib/utils"

const availabilityStyles: Record<string, string> = {
  "Available now": "bg-emerald-400/15 text-emerald-200 border-emerald-400/30",
  "Footage on request": "bg-gold-400/20 text-gold-100 border-gold-400/40",
}

function FilmCard({ film, index }: { film: Film; index: number }) {
  const action = film.trailer
    ? { href: film.trailer, label: "Watch trailer", icon: Play, external: true }
    : { href: `mailto:${site.email}`, label: "Request footage", icon: Mail, external: false }

  const ActionIcon = action.icon

  return (
    <article className="reveal group relative overflow-hidden rounded-2xl border border-white/10" data-delay={(index % 3) * 90}>
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#15130d]">
        <img
          src={film.poster}
          alt={film.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-black/30" />

        <span
          className={cn(
            "absolute left-4 top-4 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur",
            availabilityStyles[film.availability] ?? "bg-white/10 text-white/80 border-white/20"
          )}
        >
          {film.availability}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/70">
            <span>{film.genre}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
            {film.title}
          </h3>

          <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="pt-3 text-sm leading-relaxed text-white/80">{film.logline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/65">
                {film.director && <span>Dir. {film.director}</span>}
                {film.runtime && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-white/40" />
                    <span>{film.runtime}</span>
                  </>
                )}
              </div>
              <a
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-2 text-xs font-semibold text-[#1a1408] transition-transform hover:-translate-y-0.5"
              >
                <ActionIcon className="h-3.5 w-3.5" />
                {action.label}
                {action.external && <ArrowUpRight className="h-3.5 w-3.5" />}
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function FeaturedFilms() {
  return (
    <section id="films" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-6 reveal sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <Clapperboard className="h-4 w-4" />
              2026 Lineup
            </span>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold text-balance sm:text-5xl">
              Eight animated features, ready for the world
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/60">
            Our active sales lineup — available now for international distribution, co-production
            and licensing. Hover any title for the logline and trailer.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {films.map((film, i) => (
            <FilmCard key={film.title} film={film} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
