import { Briefcase } from "lucide-react"

const experience = [
  {
    period: "Jan 2026 – Mar 2026",
    role: "Embedded Systems Intern",
    company: "Adspark Systems",
    location: "Vadodara, Gujarat",
    description:
      "Worked on IoT and embedded projects involving microcontrollers, sensor interfacing, hardware integration, circuit testing, troubleshooting and firmware development. Gained hands-on experience with NodeMCU/ESP32, Arduino IDE, VS Code and Proteus.",
    tags: ["NodeMCU / ESP32", "Firmware", "Sensor Interfacing", "Proteus"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-coral">Experience</p>
          <h2 className="mt-2 text-pretty text-3xl font-bold tracking-tight md:text-4xl">
            Where I&apos;ve worked
          </h2>
        </div>

        <ol className="relative border-l-2 border-border pl-8">
          {experience.map((item) => (
            <li key={item.role} className="relative pb-2">
              <span className="absolute -left-[2.4rem] flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                <Briefcase className="h-4 w-4" />
              </span>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.role}</h3>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {item.company} · {item.location}
                </p>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
