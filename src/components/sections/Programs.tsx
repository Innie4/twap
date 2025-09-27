"use client"

import type React from "react"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { Code, Users, Lightbulb, Briefcase, ChevronRight, Clock, MapPin } from "lucide-react"
import Card from "../ui/Card"
import Button from "../ui/Button"
import { cn } from "../../lib/utils"

const Programs: React.FC = () => {
  const [activeProgram, setActiveProgram] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const programs = [
    {
      id: "coding-bootcamp",
      title: "Coding Bootcamp",
      icon: Code,
      duration: "12 weeks",
      location: "Online & In-person",
      description:
        "Intensive full-stack development program covering modern web technologies, mobile development, and software engineering best practices.",
      features: [
        "React, Node.js, Python, and mobile development",
        "Real-world project portfolio development",
        "Industry mentorship and career guidance",
        "Job placement assistance and networking",
      ],
      stats: { graduates: "200+", placement: "85%", satisfaction: "4.9/5" },
      color: "from-blue-500 to-purple-600",
    },
    {
      id: "entrepreneurship",
      title: "Tech Entrepreneurship",
      icon: Lightbulb,
      duration: "8 weeks",
      location: "Hybrid",
      description:
        "Comprehensive program for aspiring tech entrepreneurs to build, launch, and scale innovative solutions addressing African challenges.",
      features: [
        "Business model development and validation",
        "Pitch deck creation and investor readiness",
        "Legal and financial fundamentals",
        "Access to seed funding opportunities",
      ],
      stats: { startups: "50+", funding: "$2M+", jobs: "300+" },
      color: "from-green-500 to-teal-600",
    },
    {
      id: "leadership",
      title: "Digital Leadership",
      icon: Users,
      duration: "6 weeks",
      location: "Online",
      description:
        "Leadership development program focusing on digital transformation, team management, and strategic thinking in the tech industry.",
      features: [
        "Digital transformation strategies",
        "Remote team management skills",
        "Strategic planning and execution",
        "Personal branding and networking",
      ],
      stats: { leaders: "150+", promotions: "60%", network: "500+" },
      color: "from-orange-500 to-red-600",
    },
    {
      id: "internship",
      title: "Tech Internship",
      icon: Briefcase,
      duration: "3-6 months",
      location: "Remote",
      description:
        "Hands-on internship program connecting students with leading African and international tech companies for real-world experience.",
      features: [
        "Placement with top tech companies",
        "Mentorship from industry professionals",
        "Skill development and certification",
        "Potential for full-time employment",
      ],
      stats: { interns: "300+", companies: "25+", conversion: "70%" },
      color: "from-purple-500 to-pink-600",
    },
  ]

  const currentProgram = programs[activeProgram]
  const Icon = currentProgram.icon

  return (
    <section id="programs" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className={cn("text-center mb-16", inView && "animate-fade-in")}>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Our <span className="gradient-text">Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive pathways designed to transform passionate individuals into tech leaders who drive meaningful
            change across Africa.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Program Navigation */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {programs.map((program, index) => {
                const ProgramIcon = program.icon
                return (
                  <button
                    key={program.id}
                    onClick={() => setActiveProgram(index)}
                    className={cn(
                      "w-full text-left p-6 rounded-2xl transition-all duration-300 group",
                      activeProgram === index
                        ? "bg-primary text-secondary shadow-xl scale-105"
                        : "bg-card hover:bg-muted border border-border hover:shadow-lg",
                    )}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={cn(
                          "p-3 rounded-xl transition-colors duration-300",
                          activeProgram === index ? "bg-secondary/20" : "bg-primary/10",
                        )}
                      >
                        <ProgramIcon
                          className={cn("w-6 h-6", activeProgram === index ? "text-secondary" : "text-primary")}
                        />
                      </div>
                      <div className="flex-1">
                        <h3
                          className={cn(
                            "font-bold text-lg mb-1",
                            activeProgram === index ? "text-secondary" : "text-foreground",
                          )}
                        >
                          {program.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm">
                          <span
                            className={cn(
                              "flex items-center space-x-1",
                              activeProgram === index ? "text-secondary/80" : "text-muted-foreground",
                            )}
                          >
                            <Clock className="w-4 h-4" />
                            <span>{program.duration}</span>
                          </span>
                          <span
                            className={cn(
                              "flex items-center space-x-1",
                              activeProgram === index ? "text-secondary/80" : "text-muted-foreground",
                            )}
                          >
                            <MapPin className="w-4 h-4" />
                            <span>{program.location}</span>
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          "w-5 h-5 transition-transform duration-300",
                          activeProgram === index
                            ? "text-secondary rotate-90"
                            : "text-muted-foreground group-hover:translate-x-1",
                        )}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Program Details */}
          <div className="lg:col-span-2">
            <Card variant="default" className="h-full">
              <div className="space-y-8">
                {/* Program Header */}
                <div className="flex items-start space-x-6">
                  <div className={cn("p-4 rounded-2xl bg-gradient-to-br", currentProgram.color)}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-foreground mb-2">{currentProgram.title}</h3>
                    <p className="text-lg text-muted-foreground text-pretty">{currentProgram.description}</p>
                  </div>
                </div>

                {/* Program Features */}
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-4">What You'll Learn</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {currentProgram.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Program Stats */}
                <div className="grid grid-cols-3 gap-6">
                  {Object.entries(currentProgram.stats).map(([key, value]) => (
                    <div key={key} className="text-center p-4 bg-muted/50 rounded-xl">
                      <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                      <div className="text-sm text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="primary" size="lg" className="flex-1">
                    Apply Now
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Programs
