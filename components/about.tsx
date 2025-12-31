export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-4xl font-medium mb-6">About Me</h2>
            <div className="h-1 w-12 bg-primary mb-8"></div>
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              My journey into design and development started with a simple fascination: how do digital products make us
              feel? That curiosity led me down a path where I discovered that the best experiences happen when beautiful
              design meets solid code. Based in Mumbai—a city that never sleeps and always hustles—I draw inspiration
              from its diversity, energy, and rapidly growing tech scene.
            </p>

            <p>
              Over the past 1.5+ years, I've had the privilege of working on 10+ projects spanning startups, agencies,
              and independent ventures. What sets me apart is my ability to bridge the gap between design and
              development—I speak both languages fluently, which means I can collaborate seamlessly with designers,
              developers, and stakeholders alike while building products that truly matter.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
