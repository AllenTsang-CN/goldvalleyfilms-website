import { Logo } from "@/components/Logo"
import { navLinks, services, site } from "@/lib/content"
import { Instagram, Linkedin, Video, ArrowUp } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0907]">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-foreground/60">
              {site.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Instagram, href: site.social.instagram, label: "Instagram" },
                { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
                { icon: Video, href: site.social.vimeo, label: "Vimeo" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-foreground/70 transition-colors hover:border-gold-400/40 hover:text-gold-300"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-foreground/65 transition-colors hover:text-gold-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-sm text-foreground/65 transition-colors hover:text-gold-200"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground/65">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold-200">
                  {site.email}
                </a>
              </li>
              <li>{site.studio}</li>
              <li className="text-foreground/45">{site.futureHub}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-7 sm:flex-row">
          <p className="text-xs text-foreground/45">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs text-foreground/55 transition-colors hover:text-gold-300"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
