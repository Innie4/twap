"use client"

import type React from "react"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { Building2, Handshake, Download, Mail, ArrowRight } from "lucide-react"
import Card from "../ui/Card"
import Button from "../ui/Button"
import { cn } from "../../lib/utils"

const Partnerships: React.FC = () => {
  const [activeTab, setActiveTab] = useState("corporate")
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const corporatePartners = [
    { name: "Google", logo: "/google-logo.svg", description: "Cloud credits and mentorship" },
    { name: "Microsoft", logo: "/microsoft-logo.svg", description: "Azure resources and training" },
    { name: "Meta", logo: "/meta-logo.svg", description: "Developer tools and internships" },
    { name: "Stripe", logo: "/stripe-logo.svg", description: "Payment infrastructure support" },
    { name: "Flutterwave", logo: "/flutterwave-logo.svg", description: "Fintech education programs" },
    { name: "Andela", logo: "/andela-logo.svg", description: "Talent pipeline and mentorship" },
  ]

  const educationalPartners = [
    { name: "University of Lagos", logo: "/unilag-logo.svg", description: "Research collaboration" },
    { name: "Makerere University", logo: "/makerere-logo.svg", description: "Student exchange programs" },
    { name: "University of Cape Town", logo: "/uct-logo.svg", description: "Joint curriculum development" },
    { name: "AIMS", logo: "/aims-logo.svg", description: "Mathematical sciences integration" },
  ]

  const governmentPartners = [
    { name: "Nigeria Tech Hub", logo: "/nigeria-tech-logo.svg", description: "Policy development support" },
    { name: "Kenya ICT Authority", logo: "/kenya-ict-logo.svg", description: "Digital skills initiatives" },
    { name: "Ghana Tech Ministry", logo: "/ghana-tech-logo.svg", description: "National digitization programs" },
    { name: "Rwanda ICT Chamber", logo: "/rwanda-ict-logo.svg", description: "Innovation ecosystem building" },
  ]

  const partnershipBenefits = [
    {
      icon: Building2,
      title: "Corporate Social Responsibility",
      description: "Align your brand with meaningful impact while developing Africa's tech talent pipeline.",
      benefits: [
        "Brand visibility across 15 countries",
        "Access to top-tier African talent",
        "CSR impact reporting",
        "Tax benefits and incentives",
      ],
    },
    {
      icon: Handshake,
      title: "Talent Pipeline Access",
      description: "Get first access to our highly skilled graduates for internships and full-time positions.",
      benefits: [
        "Pre-screened candidates",
        "Reduced hiring costs",
        "Cultural fit assessment",
        "Ongoing support and mentorship",
      ],
    },
  ]

  const tabs = [
    { id: "corporate", label: "Corporate Partners", partners: corporatePartners },
    { id: "educational", label: "Educational Partners", partners: educationalPartners },
    { id: "government", label: "Government Partners", partners: governmentPartners },
  ]

  return (
    <section id="partnerships" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className={cn("text-center mb-16", inView && "animate-fade-in")}>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Our <span className="gradient-text">Partners</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Building Africa's tech future through strategic partnerships with leading organizations, educational
            institutions, and government bodies.
          </p>
        </div>

        {/* Partnership Benefits */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {partnershipBenefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} variant="default" className="group hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground mb-4 text-pretty">{benefit.description}</p>
                    <ul className="space-y-2">
                      {benefit.benefits.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Partner Showcase */}
        <div className="mb-16">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="glass rounded-2xl p-2 flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-6 py-3 rounded-xl transition-all duration-300 whitespace-nowrap",
                    activeTab === tab.id ? "bg-primary text-secondary shadow-lg" : "text-foreground hover:bg-muted",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Partner Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {tabs
              .find((tab) => tab.id === activeTab)
              ?.partners.map((partner, index) => (
                <Card
                  key={index}
                  variant="default"
                  className="group hover:shadow-xl transition-all duration-300 text-center"
                >
                  <div className="p-4">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="w-16 h-16 mx-auto mb-3 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <h4 className="font-semibold text-foreground mb-2">{partner.name}</h4>
                    <p className="text-xs text-muted-foreground">{partner.description}</p>
                  </div>
                </Card>
              ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <Card variant="gradient" className="text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-secondary mb-4">Ready to Partner With Us?</h3>
            <p className="text-lg text-secondary/90 mb-8 text-pretty">
              Join leading organizations in shaping Africa's tech future. Download our partnership deck or get in touch
              to explore collaboration opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="group">
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Download Partnership Deck
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="group bg-transparent border-secondary text-secondary hover:bg-secondary hover:text-primary"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Partnership Team
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

export default Partnerships
