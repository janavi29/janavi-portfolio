import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground tracking-wide">Hi, I'm a designer & developer</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-balance">
              Crafting digital experiences that blend beauty with function
            </h1>
          </div>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
            I design and build digital experiences that are beautiful, functional, and user-focused. Based in Mumbai,
            bringing 1.5+ years of hands-on experience to every project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button asChild size="lg" className="group">
              <Link href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Let's Collaborate</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
