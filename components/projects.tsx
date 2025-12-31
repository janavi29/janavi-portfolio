import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "ShopEase",
      category: "E-commerce Platform",
      description:
        "A modern e-commerce platform with seamless checkout experience. Focused on reducing cart abandonment through intuitive UX and fast performance.",
      role: "Design & Development",
      technologies: ["ReactJS", "Next.js", "Tailwind CSS", "Stripe"],
      outcome: "Increased conversion rate by 35% and reduced page load time by 60%",
      image: "/modern-ecommerce-interface.png",
      link: "#",
    },
    {
      title: "TaskFlow Pro",
      category: "SaaS Dashboard",
      description:
        "A comprehensive project management dashboard for remote teams. Built with real-time collaboration features and an intuitive drag-and-drop interface.",
      role: "UI/UX Design & Frontend Development",
      technologies: ["ReactJS", "TypeScript", "Figma", "Firebase"],
      outcome: "Used by 500+ teams, 4.8/5 rating on product review platforms",
      image: "/saas-dashboard-project-management.jpg",
      link: "#",
    },
    {
      title: "WellnessHub",
      category: "Healthcare Mobile App",
      description:
        "A health tracking and wellness app connecting users with fitness coaches and nutritionists. Designed with accessibility and ease of use as top priorities.",
      role: "UI/UX Design & Prototyping",
      technologies: ["Figma", "Adobe XD", "React Native", "Node.js"],
      outcome: "10K+ downloads in first month, featured on app store",
      image: "/health-wellness-mobile-app-ui.jpg",
      link: "#",
    },
    {
      title: "FinTech Onboarding",
      category: "Financial Services",
      description:
        "Redesigned the user onboarding flow for a fintech startup, reducing drop-off rates and improving KYC completion times.",
      role: "UX Research & Design",
      technologies: ["Figma", "User Testing", "Prototyping", "ReactJS"],
      outcome: "Reduced onboarding time by 45%, increased completion rate by 50%",
      image: "/fintech-app-onboarding-interface.jpg",
      link: "#",
    },
    {
      title: "CreativeStudio Portfolio",
      category: "Agency Website",
      description:
        "A stunning portfolio website for a creative agency showcasing their work with immersive animations and smooth transitions.",
      role: "Full-Stack Development",
      technologies: ["Next.js", "Framer Motion", "Sanity CMS", "Vercel"],
      outcome: "3x increase in client inquiries, award-winning design",
      image: "/creative-agency-portfolio.png",
      link: "#",
    },
    {
      title: "EduLearn Platform",
      category: "EdTech",
      description:
        "An online learning platform with interactive courses, quizzes, and progress tracking. Focused on creating an engaging learning experience.",
      role: "Design & Frontend Development",
      technologies: ["ReactJS", "Node.js", "MongoDB", "Tailwind CSS"],
      outcome: "2000+ enrolled students, 92% course completion rate",
      image: "/online-learning-platform.png",
      link: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">A selection of work I'm proud of</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="relative h-48 bg-muted overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <Badge variant="secondary" className="mb-2">
                      {project.category}
                    </Badge>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </div>
                </div>
                <CardDescription className="leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Role</p>
                  <p className="text-sm text-muted-foreground">{project.role}</p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Outcome</p>
                  <p className="text-sm text-muted-foreground">{project.outcome}</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="group/btn" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
