import { useState } from "react"
import { ArrowUpRight, Mail, Phone, MapPin, Instagram, Linkedin, Video } from "lucide-react"
import { contact, site } from "@/lib/content"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="section border-t border-white/5">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
            {contact.title}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-foreground/65">
            {contact.subtitle}
          </p>

          <div className="mt-10 space-y-5">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-foreground/80 transition-colors hover:text-gold-300"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                <Mail className="h-5 w-5 text-gold-300" />
              </span>
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-4 text-foreground/80 transition-colors hover:text-gold-300"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                <Phone className="h-5 w-5 text-gold-300" />
              </span>
              {contact.phone}
            </a>
            <div className="flex items-center gap-4 text-foreground/80">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                <MapPin className="h-5 w-5 text-gold-300" />
              </span>
              <span>
                {contact.studio}
                <span className="block text-sm text-foreground/50">{site.futureHub}</span>
              </span>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3">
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-foreground/75 transition-colors hover:border-gold-400/40 hover:text-gold-300"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="reveal lg:col-span-7" data-delay="120">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-9">
            {submitted ? (
              <div className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  Thanks — we'll be in touch.
                </h3>
                <p className="mt-2 max-w-sm text-sm text-foreground/65">
                  Your message reached the Gold Valley team. We typically reply within two business
                  days.
                </p>
              </div>
            ) : (
              <form
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
              >
                <Field label="Full name" name="name" placeholder="Jane Doe" required />
                <Field label="Email" name="email" type="email" placeholder="jane@studio.com" required />
                <div className="sm:col-span-2">
                  <Field label="Company / Studio" name="company" placeholder="Optional" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-foreground/80">
                    Tell us about your project
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="What are you building, and how can we help?"
                    className="w-full rounded-xl border border-white/10 bg-[#0e0d0a] px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition-colors focus:border-gold-400/50"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-[#1a1408] shadow-gold transition-transform hover:-translate-y-0.5 sm:col-span-2"
                >
                  Send message
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-foreground/80">
        {label}
        {required && <span className="text-gold-400"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-[#0e0d0a] px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 outline-none transition-colors focus:border-gold-400/50"
      />
    </div>
  )
}
