import { about } from "@/lib/content"

export function About() {
  return (
    <section id="studio" className="section border-t border-white/5">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="reveal lg:col-span-6">
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
            {about.title}
          </h2>
          <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-foreground/70">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="reveal lg:col-span-6 lg:pl-6" data-delay="120">
          <div className="grid gap-4">
            {about.values.map((v, i) => (
              <div
                key={v.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-gold-400/40 hover:bg-gold-400/[0.04]"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 font-display text-2xl font-semibold text-gold-300">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
