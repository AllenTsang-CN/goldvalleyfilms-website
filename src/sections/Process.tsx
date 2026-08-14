import { process } from "@/lib/content"

export function Process() {
  return (
    <section id="process" className="section border-t border-white/5">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
            A clear path from idea to audience
          </h2>
        </div>

        <div className="relative mt-16">
          {/* connector line (desktop) */}
          <div className="absolute left-0 right-0 top-[2.4rem] hidden h-px bg-gradient-to-r from-gold-400/0 via-gold-400/40 to-gold-400/0 lg:block" />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <div key={p.step} className="reveal relative" data-delay={i * 100}>
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 bg-[#0e0d0a] font-display text-lg font-semibold text-gold-300">
                    {p.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* awards */}
        <div className="reveal mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="eyebrow">Recognition</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                Selected festival &amp; industry honors
              </h3>
            </div>
            <ul className="grid gap-2 md:max-w-md">
              {[
                "Official Selection — Annecy International Animation Film Festival",
                "Best Feature — Asia Pacific Animation Awards",
                "Audience Award — Busan Content Market",
                "Nominee — International Emmy Kids: Animation",
              ].map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-foreground/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
