import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Layers, Code2, Smartphone, RefreshCw, Zap, PenTool } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: PenTool,
      title: "UI/UX Design",
      description:
        "Creating intuitive, user-centered designs that look beautiful and solve real problems. From wireframes to high-fidelity mockups.",
    },
    {
      icon: Code2,
      title: "Frontend Development",
      description:
        "Building responsive, performant web interfaces with modern frameworks like React and Next.js. Clean code that scales.",
    },
    {
      icon: Layers,
      title: "Full-Stack Product Design & Dev",
      description:
        "End-to-end product development—from concept to deployment. I can handle both the design and development of your product.",
    },
    {
      icon: RefreshCw,
      title: "Website Redesign",
      description:
        "Breathing new life into existing websites with modern design, improved UX, and better performance. Data-driven redesigns that work.",
    },
    {
      icon: Zap,
      title: "Prototyping & MVP Building",
      description:
        "Rapid prototyping to validate ideas quickly. Building MVPs that help you test the market and gather user feedback early.",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description:
        "Ensuring your product works flawlessly across all devices and screen sizes. Mobile-first approach for modern users.",
    },
  ]

  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">Services I Offer</h2>
          <p className="text-muted-foreground text-lg">How I can help bring your ideas to life</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card key={service.title} className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-3">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
