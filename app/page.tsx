import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Work } from "@/components/work"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Goutam Kumar. All rights reserved.</span>
          <span>Electronics &amp; Communication Engineer</span>
        </div>
      </footer>
    </div>
  )
}
