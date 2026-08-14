import { stats } from "@/lib/content"

export function Stats() {
  return (
    <section className="border-y border-white/5 bg-gold-400/[0.03]">
      <div className="container-x grid grid-cols-2 gap-y-10 py-16 sm:py-20 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="reveal px-2 text-center lg:px-4"
            data-delay={i * 90}
          >
            <div className="font-display text-4xl font-semibold gold-text sm:text-5xl">
              {s.value}
            </div>
            <p className="mx-auto mt-3 max-w-[14rem] text-xs leading-relaxed text-foreground/60">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
