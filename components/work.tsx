"use client"

import { useState } from "react"
import { Cpu, ShieldCheck, Flame, Recycle, X, CircuitBoard } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"


type ProjectImage = { src: string; label: string }

const projects = [
  {
    title: "Smart Incubator System",
    image: "/projects/incubator.jpeg",
    video: "/projects/incubator.mp4",
    icon: Cpu,
    accent: "primary",
    repo: "https://github.com/suthargoutam",
    period: "Feb 2026",
    org: "Academic Project",
    description: "An IoT-based incubation control system designed to monitor and automate temperature and humidity parameters for optimal hatching conditions using microcontrollers.",
    gallery: [
      { src: "/projects/incubator-circuit.png", label: "Circuit Diagram" },
      { src: "/projects/incubator-2.jpeg", label: "Front View" },
      { src: "/projects/incubator-3.jpeg", label: "Inside View" }
    ],
    tags: ["Arduino", "DHT11 Sensor", "IoT", "Relay Control"],
  },
  {
    title: "Smart Night Security System",
    image: "/projects/security.jpeg",
    icon: ShieldCheck,
    accent: "teal",
    repo: "https://github.com/suthargoutam",
    period: "Mar 2026",
    org: "Academic Project",
    description: "A security system configured with PIR motion detection and light sensors (LDR) to safeguard premises by triggering automated alerts and lighting under low-light conditions.",
    gallery: [
      { src: "/projects/security-circuit.png", label: "Circuit Diagram" }
    ],
    tags: ["NodeMCU", "PIR Sensor", "LDR Sensor", "Home Security"],
  },
  {
    title: "Smart Fire Safety System for Cattle",
    image: "/projects/fire-safety.jpeg",
    video: "/projects/fire-safety.mp4",
    icon: Flame,
    accent: "coral",
    repo: "https://github.com/suthargoutam",
    period: "Jan 2026",
    org: "Adspark Systems",
    description: "A specialized safety system developed to monitor temperature and smoke levels in barns, providing instant alerts and activating emergency water sprinklers to protect cattle from fires.",
    gallery: [
      { src: "/projects/fire-safety-circuit.png", label: "Circuit Diagram" }
    ],
    tags: ["ESP32", "Flame Sensor", "Smoke Sensor", "Automated Sprinklers"],
  },
  {
    title: "Wet, Dry & Metal Waste Segregation",
    image: "/projects/Metal_detection.jpeg",
    icon: Recycle,
    accent: "amber",
    repo: "https://github.com/suthargoutam",
    period: "Dec 2025",
    org: "Academic Project",
    description: "An automated sorting system designed to identify and segregate different types of household waste into wet, dry, and metallic categories using inductive and moisture sensors.",
    gallery: [],
    tags: ["Arduino Mega", "Inductive Proximity Sensor", "Moisture Sensor", "Servo Motors"],
  },
];
const accentMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  teal: "bg-teal/15 text-teal",
  coral: "bg-coral/15 text-coral",
  amber: "bg-amber/20 text-amber",
}

export function Work() {
  const [lightbox, setLightbox] = useState<ProjectImage | null>(null)

  return (
    <section id="work" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Projects</p>
          <h2 className="mt-2 text-pretty text-3xl font-bold tracking-tight md:text-4xl">Things I&apos;ve built</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Hands-on IoT and embedded systems projects combining microcontrollers, sensors and cloud connectivity.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon
            const hasMedia = project.video || project.image
            return (
              <article
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                {hasMedia && (
                  <div className="relative aspect-video w-full overflow-hidden bg-secondary">
                    {project.video ? (
                      <div
                        className="h-full w-full cursor-pointer"
                        onDoubleClick={() =>
                          project.image &&
                          setLightbox({
                            src: project.image,
                            label: project.title,
                          })
                        }
                      >
                        <video
                          className="h-full w-full object-cover"
                          src={project.video}
                          poster={project.image ?? undefined}
                          controls
                          muted
                          loop
                          playsInline
                          preload="metadata"
                        />
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.image as string}
                        alt={`${project.title} hardware setup`}
                        className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
                        onClick={() =>
                          setLightbox({
                            src: project.image as string,
                            label: project.title,
                          })
                        }
                      />
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentMap[project.accent]}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GithubIcon className="h-5 w-5" />
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{project.period}</span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span>{project.org}</span>
                  </div>

                  <h3 className="mt-1 text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {project.gallery.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.gallery.map((item) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setLightbox(item)}
                          className="group/thumb relative h-16 w-24 overflow-hidden rounded-lg border border-border bg-secondary transition-colors hover:border-primary"
                          aria-label={`View ${item.label} for ${project.title}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.src || "/placeholder.svg"}
                            alt={`${item.label} for ${project.title}`}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                          />
                          <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-foreground/70 px-1.5 py-0.5 text-[10px] font-medium text-background">
                            {item.label === "Circuit Diagram" && <CircuitBoard className="h-3 w-3" />}
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-secondary"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" />
          </button>
          <figure className="flex max-h-full max-w-4xl flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src || "/placeholder.svg"}
              alt={lightbox.label}
              className="max-h-[80vh] w-auto rounded-lg object-contain"
            />
            <figcaption className="rounded-full bg-background px-4 py-1.5 text-sm font-medium text-foreground">
              {lightbox.label}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
