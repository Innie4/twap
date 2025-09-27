"use client"

import type React from "react"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { Target, Eye, Heart } from "lucide-react"
import Card from "../ui/Card"
import { cn } from "../../lib/utils"

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState("mission")
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const tabs = [
    { id: "mission", label: "Mission", icon: Target },
    { id: "vision", label: "Vision", icon: Eye },
    { id: "values", label: "Values", icon: Heart },
  ]

  const content = {
    mission: {
      title: "Our Mission",
      description:
        "To empower African youth with cutting-edge technology skills, entrepreneurial mindset, and purposeful leadership to drive sustainable innovation across the continent.",
      highlights: [
        "Bridging the digital divide in African communities",
        "Creating pathways to tech careers for underserved youth",
        "Building a network of purpose-driven tech leaders",
        "Fostering innovation that solves real African challenges",
      ],
    },
    vision: {
      title: "Our Vision",
      description:
        "A thriving Africa where every young person has access to world-class technology education and the opportunity to become a catalyst for positive change in their communities.",
      highlights: [
        "Africa as a global tech innovation hub by 2030",
        "1 million youth equipped with digital skills",
        "Self-sustaining tech ecosystems in every African country",
        "Technology solutions addressing Africa's unique challenges",
      ],
    },
    values: {
      title: "Our Values",
      description:
        "We believe in the transformative power of purpose-driven technology education that honors African heritage while embracing global innovation.",
      highlights: [
        "Excellence in everything we do",
        "Inclusivity and equal opportunity for all",
        "Innovation rooted in African solutions",
        "Community-first approach to development",
      ],
    },
  }

  const teamMembers = [
    {
      name: "Kwame Asante",
      role: "Founder & CEO",
      image: "/african-tech-leader-portrait.jpg",
      bio: "Former Google engineer passionate about African tech education",
    },
    {
      name: "Amara Okafor",
      role: "Head of Programs",
      image: "/african-woman-tech-educator.jpg",
      bio: "EdTech specialist with 10+ years in youth development",
    },
    {
      name: "Kofi Mensah",
      role: "Technical Director",
      image: "/african-software-engineer.jpg",
      bio: "Full-stack developer and coding bootcamp instructor",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className={cn("text-center mb-16", inView && "animate-fade-in")}>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            About <span className="gradient-text">TWAP</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We're not just another tech organization. We're a movement of young Africans determined to rewrite the
            narrative of our continent's technological future.
          </p>
        </div>

        {/* Mission, Vision, Values Tabs */}
        <div className="mb-20">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="glass rounded-2xl p-2 flex space-x-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300",
                      activeTab === tab.id ? "bg-primary text-secondary shadow-lg" : "text-foreground hover:bg-muted",
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            <Card variant="glass" className="text-center">
              <h3 className="text-3xl font-bold text-foreground mb-4">{content[activeTab].title}</h3>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">{content[activeTab].description}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {content[activeTab].highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3 text-left">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-foreground mb-4">Meet Our Team</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate leaders driving change across Africa's tech landscape
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} variant="default" className="group hover:shadow-2xl transition-all duration-300">
              <div className="text-center">
                <div className="relative mb-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">{member.name}</h4>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
