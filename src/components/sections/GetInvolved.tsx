"use client"

import type React from "react"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { UserPlus, Heart, Briefcase, GraduationCap, Star, ChevronRight } from "lucide-react"
import Card from "../ui/Card"
import Button from "../ui/Button"
import { cn } from "../../lib/utils"

const GetInvolved: React.FC = () => {
  const [activeForm, setActiveForm] = useState("volunteer")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    skills: "",
    motivation: "",
    availability: "",
  })
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const involvementOptions = [
    {
      id: "volunteer",
      title: "Become a Volunteer",
      icon: Heart,
      description: "Share your skills and passion to mentor the next generation of African tech leaders.",
      benefits: [
        "Flexible remote opportunities",
        "Skill-based volunteering",
        "Global community access",
        "Impact tracking",
      ],
      color: "from-pink-500 to-rose-500",
    },
    {
      id: "mentor",
      title: "Join as Mentor",
      icon: GraduationCap,
      description: "Guide aspiring developers and entrepreneurs through their learning journey.",
      benefits: [
        "1-on-1 mentorship programs",
        "Group coaching sessions",
        "Career guidance workshops",
        "Alumni network",
      ],
      color: "from-blue-500 to-indigo-500",
    },
    {
      id: "partner",
      title: "Corporate Partnership",
      icon: Briefcase,
      description: "Partner with us to create sustainable impact while building your talent pipeline.",
      benefits: ["Talent recruitment access", "CSR impact reporting", "Brand visibility", "Tax incentives"],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "alumni",
      title: "Alumni Network",
      icon: UserPlus,
      description: "Join our growing community of successful graduates making waves across Africa.",
      benefits: [
        "Exclusive networking events",
        "Job referral program",
        "Continued learning resources",
        "Leadership opportunities",
      ],
      color: "from-purple-500 to-violet-500",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Okonkwo",
      role: "Volunteer Mentor",
      image: "/mentor-testimonial-1.jpg",
      quote:
        "Mentoring with TWAP has been incredibly rewarding. Seeing young minds transform into tech leaders is priceless.",
      rating: 5,
    },
    {
      name: "Michael Asante",
      role: "Corporate Partner",
      image: "/partner-testimonial-1.jpg",
      quote: "Our partnership with TWAP has given us access to exceptional talent while making real social impact.",
      rating: 5,
    },
    {
      name: "Fatou Diallo",
      role: "Alumni Member",
      image: "/alumni-testimonial-1.jpg",
      quote: "The TWAP alumni network opened doors I never imagined. The support system is incredible.",
      rating: 5,
    },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const currentOption = involvementOptions.find((option) => option.id === activeForm)
  const Icon = currentOption?.icon || Heart

  return (
    <section id="get-involved" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className={cn("text-center mb-16", inView && "animate-fade-in")}>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Get <span className="gradient-text">Involved</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Join our mission to transform Africa's tech landscape. Whether you're a professional, student, or
            organization, there's a place for you in the TWAP community.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Involvement Options */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {involvementOptions.map((option) => {
                const OptionIcon = option.icon
                return (
                  <button
                    key={option.id}
                    onClick={() => setActiveForm(option.id)}
                    className={cn(
                      "w-full text-left p-6 rounded-2xl transition-all duration-300 group",
                      activeForm === option.id
                        ? "bg-primary text-secondary shadow-xl scale-105"
                        : "bg-card hover:bg-muted border border-border hover:shadow-lg",
                    )}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={cn(
                          "p-3 rounded-xl transition-colors duration-300",
                          activeForm === option.id ? "bg-secondary/20" : "bg-primary/10",
                        )}
                      >
                        <OptionIcon
                          className={cn("w-6 h-6", activeForm === option.id ? "text-secondary" : "text-primary")}
                        />
                      </div>
                      <div className="flex-1">
                        <h3
                          className={cn(
                            "font-bold text-lg mb-1",
                            activeForm === option.id ? "text-secondary" : "text-foreground",
                          )}
                        >
                          {option.title}
                        </h3>
                        <p
                          className={cn(
                            "text-sm",
                            activeForm === option.id ? "text-secondary/80" : "text-muted-foreground",
                          )}
                        >
                          {option.description.slice(0, 50)}...
                        </p>
                      </div>
                      <ChevronRight
                        className={cn(
                          "w-5 h-5 transition-transform duration-300",
                          activeForm === option.id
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

          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card variant="default" className="h-full">
              <div className="space-y-6">
                {/* Form Header */}
                <div className="flex items-start space-x-6">
                  <div className={cn("p-4 rounded-2xl bg-gradient-to-br", currentOption?.color)}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-foreground mb-2">{currentOption?.title}</h3>
                    <p className="text-lg text-muted-foreground text-pretty">{currentOption?.description}</p>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-4">What You'll Get</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {currentOption?.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Country</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                      >
                        <option value="">Select your country</option>
                        <option value="nigeria">Nigeria</option>
                        <option value="kenya">Kenya</option>
                        <option value="ghana">Ghana</option>
                        <option value="south-africa">South Africa</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Skills & Expertise</label>
                    <input
                      type="text"
                      name="skills"
                      value={formData.skills}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., JavaScript, Python, UI/UX Design, Project Management"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Why do you want to join?</label>
                    <textarea
                      name="motivation"
                      value={formData.motivation}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="Tell us about your motivation and how you'd like to contribute..."
                      required
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Submit Application
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-foreground mb-4">What Our Community Says</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from volunteers, partners, and alumni about their TWAP experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                variant="default"
                className="text-center group hover:shadow-2xl transition-all duration-300"
              >
                <div className="mb-6">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="flex justify-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-foreground mb-4 italic text-pretty">"{testimonial.quote}"</p>
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default GetInvolved
