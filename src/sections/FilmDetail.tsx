import { ArrowLeft, Play, Mail, Clapperboard, Globe2, Check, Clock, Lock } from "lucide-react"
import { type Film, site } from "@/lib/content"
import { filmHref } from "@/hooks/useHashRoute"

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/5 py-3 last:border-0">
      <dt className="shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-gold-300/80">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground/90">{value}</dd>
    </div>
  )
}

function TerritoryGroup({
  icon: Icon,
  title,
  items,
  tint,
  except,
}: {
  icon: typeof Check
  title: string
  items: string[]
  tint: { chip: string; text: string; border: string }
  except?: string[]
}) {
  if (!items.length && !except?.length) return null
  return (
    <div>
      <div className={`flex items-center gap-2 text-sm font-semibold ${tint.text}`}>
        <Icon className="h-4 w-4" />
        {title}
        {except && except.length > 0 && <span className="font-normal opacity-80">· except</span>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((t) => (
          <span
            key={t}
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${tint.chip} ${tint.border}`}
          >
            {t}
          </span>
        ))}
      </div>
      {except && except.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {except.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-200/90 line-through decoration-red-300/50"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export function FilmDetail({ film }: { film: Film }) {
  const action = film.trailer
    ? { href: film.trailer, label: "Watch trailer", icon: Play, external: true }
    : { href: `mailto:${site.email}?subject=${encodeURIComponent(`Footage request — ${film.title}`)}`, label: "Request footage", icon: Mail, external: false }

  const ActionIcon = action.icon

  return (
    <article className="relative min-h-screen pb-24 pt-28">
      {/* Back link */}
      <div className="container-x">
        <a
          href="#films"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground/65 transition-colors hover:text-gold-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to lineup
        </a>
      </div>

      <div className="container-x mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-14">
        {/* Poster */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#15130d] shadow-gold">
            <img
              src={film.poster}
              alt={film.title}
              className="aspect-[2/3] w-full object-cover"
            />
            <span
              className={
                "absolute left-4 top-4 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur " +
                (film.availability === "Available now"
                  ? "border-emerald-400/30 bg-emerald-400/15 text-emerald-200"
                  : "border-gold-400/40 bg-gold-400/20 text-gold-100")
              }
            >
              {film.availability}
            </span>
          </div>
        </div>

        {/* Main content */}
        <div>
          <span className="eyebrow">
            <Clapperboard className="h-4 w-4" />
            {film.genre}
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
            {film.title}
          </h1>

          {/* Quick facts */}
          <dl className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-2">
            {film.year && <InfoRow label="Year" value={film.year} />}
            {film.status && <InfoRow label="Status" value={film.status} />}
            {film.runtime && <InfoRow label="Runtime" value={film.runtime} />}
            {film.director && (
              <InfoRow
                label={Array.isArray(film.director) ? "Directors" : "Director"}
                value={Array.isArray(film.director) ? film.director.join(" · ") : film.director}
              />
            )}
            {film.language && <InfoRow label="Language" value={film.language} />}
          </dl>

          {/* Logline */}
          <p className="mt-8 border-l-2 border-gold-400/50 pl-5 font-display text-xl italic leading-relaxed text-foreground/90 sm:text-2xl">
            {film.logline}
          </p>

          {/* Synopsis */}
          {film.synopsis && (
            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
                Synopsis
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground/75">
                {film.synopsis}
              </p>
            </div>
          )}

          {/* Highlights */}
          {film.highlights && film.highlights.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
                Highlights
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {film.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Available territory */}
          <div className="mt-10">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              <Globe2 className="h-4 w-4" />
              Available Territory
            </h2>
            <div className="mt-4 grid gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-3">
              <TerritoryGroup
                icon={Check}
                title="Available"
                items={film.territories?.excluded?.length ? [] : (film.territories?.available ?? [])}
                except={film.territories?.excluded}
                tint={{ chip: "bg-emerald-400/15 text-emerald-200", text: "text-emerald-200", border: "border-emerald-400/30" }}
              />
              <TerritoryGroup
                icon={Clock}
                title="In Discussion"
                items={film.territories?.discussion ?? []}
                tint={{ chip: "bg-gold-400/20 text-gold-100", text: "text-gold-100", border: "border-gold-400/40" }}
              />
              <TerritoryGroup
                icon={Lock}
                title="Sold / Licensed"
                items={film.territories?.sold ?? []}
                tint={{ chip: "bg-white/10 text-white/60", text: "text-white/60", border: "border-white/20" }}
              />
            </div>
            <p className="mt-3 text-xs text-foreground/45">
              Territory availability is indicative and updates frequently. Contact us for the live rights overview.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-[#1a1408] transition-transform hover:-translate-y-0.5"
            >
              <ActionIcon className="h-4 w-4" />
              {action.label}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`Sales enquiry — ${film.title}`)}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-gold-400/50 hover:text-gold-200"
            >
              <Mail className="h-4 w-4" />
              Sales enquiry
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export { filmHref }
