import { Mail, Phone, MapPin, Download } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"

const channels = [
  {
    label: "Email",
    value: "suthargautam7777@gmail.com",
    href: "mailto:suthargautam7777@gmail.com",
    icon: Mail,
    accent: "bg-primary/10 text-primary",
  },
  {
    label: "Phone",
    value: "+91 93529 68115",
    href: "tel:+919352968115",
    icon: Phone,
    accent: "bg-teal/15 text-teal",
  },
  {
    label: "GitHub",
    value: "github.com/suthargoutam",
    href: "https://github.com/suthargoutam",
    icon: GithubIcon,
    accent: "bg-coral/15 text-coral",
  },
  {
    label: "Location",
    value: "Vadodara, Gujarat, India",
    href: null,
    icon: MapPin,
    accent: "bg-amber/20 text-amber",
  },
]

export function Contact() {
  return (
    <section id="contact" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-1">
        <div className="overflow-hidden rounded-3xl border border-border bg-card p-2 md:p-8">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</p>
              <h2 className="mt-2 text-pretty text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                Let&apos;s build something together
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                I&apos;m open to internships and entry-level opportunities in embedded systems and IoT. Feel free to
                reach out — I&apos;d love to connect.
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                <a
                  href="mailto:suthargautam7777@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  Say hello
                </a>
                <a
                  href="/goutam-kumar-resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {channels.map((c) => {
                const Icon = c.icon
                const inner = (
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/40">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${c.accent}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{c.label}</p>
                      <p
                        className="break-all text-sm font-medium text-foreground overflow-hidden hover:overflow-visible hover:whitespace-normal whitespace-nowrap transition-all duration-200 ease-in-out"
                        title={c.value}
                      >
                        {c.value}
                      </p>
                    </div>
                  </div>
                )
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block h-full"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
