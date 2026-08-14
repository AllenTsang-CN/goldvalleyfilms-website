import { ArrowUpRight } from "lucide-react"
import { news } from "@/lib/content"

export function News() {
  return (
    <section id="news" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-6 reveal sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Newsroom</span>
            <h2 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
              Latest from the studio
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
          >
            Press inquiries
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {news.map((n, i) => (
            <a
              key={n.title}
              href="#news"
              className="reveal group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all hover:-translate-y-1 hover:border-gold-400/40"
              data-delay={(i % 3) * 90}
            >
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-gold-300/90">
                <span>{n.category}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-foreground/50">{n.date}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-gold-200">
                {n.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/60">{n.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300">
                Read more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
