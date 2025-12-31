import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Code, Wrench } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Design",
      icon: Palette,
      skills: [
        "UI/UX Design",
        "Wireframing & Prototyping",
        "Design Systems",
        "Responsive Design",
        "Figma",
        "Adobe XD",
        "User Research",
        "Information Architecture",
      ],
    },
    {
      title: "Development",
      icon: Code,
      skills: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "ReactJS",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Git & GitHub",
        "Performance Optimization",
      ],
    },
    {
      title: "Tools & Methods",
      icon: Wrench,
      skills: [
        "Figma",
        "VS Code",
        "GitHub",
        "Adobe Creative Suite",
        "Agile Workflow",
        "Responsive Design",
        "Cross-browser Testing",
        "API Integration",
      ],
    },
  ]

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground text-lg">The tools and technologies I work with</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category) => (
            <Card key={category.title} className="border-border">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
