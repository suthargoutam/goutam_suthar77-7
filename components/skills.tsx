import { Code2, Cpu, Wrench, GitBranch, CircuitBoard, Languages } from "lucide-react"

const categories = [
  {
    label: "Programming",
    icon: Code2,
    accent: "bg-primary/10 text-primary",
    items: ["C", "C++", "Python (Basic)"],
  },
  {
    label: "Hardware & Boards",
    icon: Cpu,
    accent: "bg-teal/15 text-teal",
    items: ["Arduino", "NodeMCU", "ESP32"],
  },
  {
    label: "Tools & Software",
    icon: Wrench,
    accent: "bg-coral/15 text-coral",
    items: ["Proteus", "Arduino IDE", "VS Code"],
  },
  {
    label: "Version Control",
    icon: GitBranch,
    accent: "bg-amber/20 text-amber",
    items: ["Git", "GitHub (Basic)"],
  },
  {
    label: "PCB & Sensors",
    icon: CircuitBoard,
    accent: "bg-primary/10 text-primary",
    items: ["PCB Design (Eagle)", "DHT11", "Flame Sensor", "IR Sensor", "Inductive Sensor", "LDR", "PIR Sensor"],
  },
  {
    label: "Languages",
    icon: Languages,
    accent: "bg-teal/15 text-teal",
    items: ["English (Basic)", "Hindi (Native)"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">Skills</p>
          <h2 className="mt-2 text-pretty text-3xl font-bold tracking-tight md:text-4xl">
            Tools &amp; technologies
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            The languages, hardware and tools I use to design and build embedded and IoT systems.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <div
                key={cat.label}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${cat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-foreground">{cat.label}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                    >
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
