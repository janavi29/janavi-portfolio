export function Experience() {
  const timeline = [
    {
      period: "Jun 2024 - Present",
      title: "Product Designer & Frontend Developer",
      company: "TechStartup India",
      type: "Full-time",
      description:
        "Leading design and development for multiple SaaS products. Collaborating with cross-functional teams to ship features used by 10,000+ users.",
      highlights: [
        "Redesigned core product interface, improving user satisfaction by 40%",
        "Built component library reducing development time by 50%",
        "Mentored 2 junior designers",
      ],
    },
    {
      period: "Jan 2024 - May 2024",
      title: "UI/UX Designer",
      company: "Digital Creative Agency",
      type: "Contract",
      description:
        "Designed websites and mobile apps for diverse clients in fintech, healthcare, and e-commerce sectors.",
      highlights: [
        "Delivered 5 client projects on time and under budget",
        "Created design systems for 3 different brands",
        "Improved client conversion rates by average of 25%",
      ],
    },
    {
      period: "Jul 2023 - Dec 2023",
      title: "Web Developer & Designer",
      company: "Freelance",
      type: "Freelance",
      description: "Built websites and web applications for small businesses and startups across Mumbai and remotely.",
      highlights: [
        "Completed 8 projects ranging from landing pages to full web apps",
        "Maintained 5-star rating on freelance platforms",
        "Gained experience in client communication and project management",
      ],
    },
  ]

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">Experience & Journey</h2>
          <p className="text-muted-foreground text-lg">1.5 years of building, learning, and growing</p>
        </div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="relative pl-8 pb-8 border-l-2 border-border last:pb-0">
              <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <p className="text-sm text-muted-foreground">{item.period}</p>
                  <span className="hidden sm:inline text-muted-foreground">•</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary w-fit">{item.type}</span>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.company}</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">{item.description}</p>

                <ul className="space-y-2 pt-2">
                  {item.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1.5">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-lg bg-card border border-border">
          <h3 className="font-medium mb-3">Key Learnings</h3>
          <p className="text-muted-foreground leading-relaxed">
            My journey has taught me that great products are built through iteration, empathy, and collaboration. I've
            learned to embrace feedback, stay curious about new technologies, and always put the user first. Working
            across different industries—from startups to agencies—has given me a versatile skill set and the ability to
            adapt quickly to new challenges.
          </p>
        </div>
      </div>
    </section>
  )
}
