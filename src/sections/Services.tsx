import { Film, Users, Globe2, Sparkles, Check } from "lucide-react"
import { services } from "@/lib/content"
import type { Service } from "@/lib/content"

const icons = [Film, Users, Globe2, Sparkles]

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">What we do</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
            From first sketch to worldwide release
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-foreground/65">
            One studio across the full lifecycle of an animated feature — so your story stays
            coherent from development through delivery.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((s: Service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={s.title}
                className="reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all hover:border-gold-400/40 hover:bg-gold-400/[0.04]"
                data-delay={(i % 2) * 100}
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-200 transition-transform group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/65">{s.desc}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/75">
                      <Check className="h-4 w-4 shrink-0 text-gold-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
