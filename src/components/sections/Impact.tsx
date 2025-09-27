"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useInView } from "react-intersection-observer"
import { TrendingUp, Users, Globe, Award, MapPin, Calendar } from "lucide-react"
import Card from "../ui/Card"
import { cn } from "../../lib/utils"

interface CounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

const AnimatedCounter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (!inView) return

    let startTime: number
    const startCount = 0

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * (end - startCount) + startCount))

      if (progress < 1) {
        requestAnimationFrame(updateCount)
      }
    }

    requestAnimationFrame(updateCount)
  }, [inView, end, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

const Impact: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const impactStats = [
    {
      icon: Users,
      value: 2847,
      suffix: "+",
      label: "Youth Empowered",
      description: "Across 15 African countries",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      value: 89,
      suffix: "%",
      label: "Employment Rate",
      description: "Within 6 months of graduation",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Globe,
      value: 15,
      suffix: "",
      label: "Countries Reached",
      description: "From Nigeria to South Africa",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: Award,
      value: 156,
      suffix: "+",
      label: "Startups Launched",
      description: "Creating jobs and solving problems",
      color: "from-orange-500 to-red-500",
    },
  ]

  const successStories = [
    {
      name: "Aisha Kone",
      country: "Mali",
      achievement: "Founded AgriTech startup serving 10,000+ farmers",
      image: "/african-woman-entrepreneur.jpg",
      program: "Tech Entrepreneurship",
    },
    {
      name: "David Ochieng",
      country: "Kenya",
      achievement: "Lead Developer at major fintech company",
      image: "/african-male-developer.jpg",
      program: "Coding Bootcamp",
    },
    {
      name: "Fatima Al-Rashid",
      country: "Morocco",
      achievement: "Digital transformation consultant for NGOs",
      image: "/african-woman-consultant.jpg",
      program: "Digital Leadership",
    },
  ]

  const milestones = [
    { year: "2019", event: "TWAP Founded", description: "Started with 25 students in Lagos" },
    { year: "2020", event: "First 100 Graduates", description: "Expanded to 3 countries during pandemic" },
    { year: "2021", event: "Partnership Program", description: "Collaborated with 10 major tech companies" },
    { year: "2022", event: "1000+ Alumni", description: "Reached milestone of 1000 program graduates" },
    { year: "2023", event: "Pan-African Reach", description: "Active in 15 African countries" },
    { year: "2024", event: "Future Vision", description: "Targeting 10,000 youth by 2025" },
  ]

  return (
    <section id="impact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className={cn("text-center mb-16", inView && "animate-fade-in")}>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Our <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real numbers, real stories, real change. See how we're transforming lives and communities across Africa
            through technology education.
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card
                key={index}
                variant="default"
                className="text-center group hover:shadow-2xl transition-all duration-300"
              >
                <div
                  className={cn(
                    "w-16 h-16 rounded-2xl bg-gradient-to-br mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300",
                    stat.color,
                  )}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Success Stories */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-foreground mb-4">Success Stories</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet some of our incredible alumni who are making waves in Africa's tech ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} variant="default" className="group hover:shadow-2xl transition-all duration-300">
                <div className="relative mb-6">
                  <img
                    src={story.image || "/placeholder.svg"}
                    alt={story.name}
                    className="w-full h-48 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-secondary px-3 py-1 rounded-full text-xs font-medium">
                    {story.program}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">{story.name}</h4>
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{story.country}</span>
                </div>
                <p className="text-foreground text-sm leading-relaxed">{story.achievement}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-foreground mb-4">Our Journey</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to continental impact - the TWAP story
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-accent"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={cn("flex items-center", index % 2 === 0 ? "flex-row" : "flex-row-reverse")}>
                  <div className={cn("w-1/2", index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left")}>
                    <Card variant="glass" className="inline-block">
                      <div className="flex items-center space-x-3 mb-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                      </div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">{milestone.event}</h4>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </Card>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg animate-pulse-glow"></div>
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Impact
