import { MapPin, Mail, Phone, ArrowDown } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"

const skills = ["Embedded Systems", "IoT", "NodeMCU / ESP32", "Arduino", "Sensor Interfacing", "PCB Design"]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* colorful glow accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-coral/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Available for internships &amp; entry-level roles
        </div>

        <h1 className="mt-6 text-pretty text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          Hi, I&apos;m Goutam Kumar —{" "}
          <span className="bg-gradient-to-r from-primary via-teal to-accent bg-clip-text text-transparent">
            Electronics &amp; Communication Engineer
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          A motivated EC engineering student passionate about building IoT and embedded systems. I love working
          hands-on with microcontrollers, sensors, and firmware to turn ideas into real, working hardware.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View Projects
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Get in touch
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            Vadodara, Gujarat, India
          </span>
          <a href="mailto:suthargautam7777@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground">
            <Mail className="h-4 w-4 text-teal" />
            suthargautam7777@gmail.com
          </a>
          <a href="tel:+919352968115" className="inline-flex items-center gap-2 hover:text-foreground">
            <Phone className="h-4 w-4 text-coral" />
            +91 93529 68115
          </a>
          <a
            href="https://github.com/suthargoutam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <GithubIcon className="h-4 w-4 text-foreground" />
            github.com/suthargoutam
          </a>
        </div>
      </div>
    </section>
  )
}
