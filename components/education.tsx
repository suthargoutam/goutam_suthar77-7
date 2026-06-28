import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Engineering (BE)",
    field: "Electronics & Communication Engineering",
    school: "Sardar Vallabhbhai Patel Institute of Technology, Vasad",
    period: "2022 – Present",
    score: "CGPA: 7.21",
    accent: "bg-primary/10 text-primary",
  },
  {
    degree: "Senior Secondary (XII)",
    field: "Higher Secondary Education",
    school: "Mahatma Gandhi Govt. School, Siyana (Jalore)",
    period: "2022",
    score: "80.80%",
    accent: "bg-teal/15 text-teal",
  },
  {
    degree: "Secondary (X)",
    field: "Secondary Education",
    school: "Mahatma Gandhi Govt. School, Siyana (Jalore)",
    period: "2020",
    score: "84.33%",
    accent: "bg-coral/15 text-coral",
  },
]

export function Education() {
  return (
    <section id="certifications" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber">Education</p>
          <h2 className="mt-2 text-pretty text-3xl font-bold tracking-tight md:text-4xl">
            Academic background
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {education.map((item) => (
            <div
              key={item.degree}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.accent}`}>
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {item.period}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.field}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.school}</p>
              <span className="mt-4 inline-block w-fit rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                {item.score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
