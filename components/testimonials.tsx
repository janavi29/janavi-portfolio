import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "CEO at FinTech Startup",
      avatar: "/professional-woman-avatar.png",
      content:
        "Working with them was a game-changer for our product. They understood our vision immediately and delivered designs that exceeded expectations. Their ability to blend aesthetics with functionality is remarkable. The onboarding flow they designed increased our conversion by 50%!",
    },
    {
      name: "Arjun Mehta",
      role: "Product Manager at Digital Agency",
      avatar: "/professional-man-avatar.png",
      content:
        "An absolute professional who brings both design thinking and technical expertise to the table. Their code is clean, their designs are thoughtful, and their communication is crystal clear. They delivered every project on time and were always open to feedback and iteration.",
    },
    {
      name: "Sneha Kapoor",
      role: "Founder of EduLearn Platform",
      avatar: "/professional-woman-avatar-indian.jpg",
      content:
        "I was impressed by their collaborative approach and attention to detail. They didn't just build what we asked for—they asked questions, suggested improvements, and genuinely cared about making our platform successful. Our students love the interface they designed!",
    },
  ]

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">What People Say</h2>
          <p className="text-muted-foreground text-lg">Testimonials from clients and colleagues</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{testimonial.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
